import { $, $$, esc, words, toast, ask, uid, day } from './util.js';
import { S, save, track, addError, mark } from './store.js';
import { check, fixes } from './check.js';
import { speak, hush, record, wav, base64, dictate } from './speech.js';
import { addToNote } from './auto.js';
import * as ai from './ai.js';

const num = x => (Number(x) ? Number(x).toFixed(1) : '');
const join = l => { let p = '', o = ''; for (const x of l) { o += (o && (x.p === p ? ' ' : '\n\n')) + x.t; p = x.p; } return o; };
const apply = (t, l) => l.reduce((s, f) => (f.wrong && f.right && s.includes(f.wrong) ? s.replace(f.wrong, f.right) : s), t);

/* answer without a key: the built-in rules read the sentence */
async function offline(t, step) {
  const r = await check(t), n = words(t), say = [];
  if (n < 8) say.push('Cümlə çox qısadır. "Because", "which" və ya "although" ilə bir hissə də əlavə et.');
  if (n > 38) say.push('Cümlə çox uzundur, ikiyə böl.');
  if (/\b\w+(n't|'re|'ve|'ll)\b/.test(t) && !step.voice) say.push('Akademik yazıda qısaltma olmur: do not, cannot, it is.');
  if (/\b(very|really|good|bad|big|nice|a lot of|things?)\b/i.test(t)) say.push('Sadə sözü daha dəqiq sözlə əvəz et: significant, harmful, beneficial, numerous.');
  return { ok: !r.list.length && !say.length, say: say.join(' ') || (r.list.length ? 'Aşağıdakı yerləri düzəlt.' : 'Açıq səhv tapılmadı.'), fixes: r.list, local: true };
}

/* one sentence at a time: the tutor explains the step, reads the sentence, says how to lift it, then moves on */
export function together(el, cfg) {
  const d = (S.draft[cfg.key] ||= { s: [], k: 0 }), voice = cfg.input === 'voice';
  let dead = false, rec = null, cur = null, idea = d.next || '', best = 0, tries = 0;
  const step = () => (d.more ? { ...cfg.steps[Math.max(0, d.k - 1)], g: 'Bu hissəyə bir cümlə də əlavə et.', h: 'Eyni fikri davam etdir: səbəb, nəticə və ya nümunə.', f: ['In other words, ...', 'As a result, ...', 'This also means that ...'] } : cfg.steps[d.k]);
  el.innerHTML = `<header class="top"><p><a href="${cfg.back}">Geri</a></p><h1>${esc(cfg.title)}</h1><p>${esc(cfg.lead)}</p></header>
  <div class="work with"><div>${cfg.left}<h3>${voice ? 'Cavabın' : 'Yazın'} <small class="mute" id="wc"></small></h3><div class="essay en sofar" id="sofar"></div></div><div><div class="prog"><i></i></div><div id="step"></div><div id="fb" aria-live="polite"></div></div></div>`;
  const sofar = () => {
    $('#wc').textContent = `${words(join(d.s))} söz`;
    let p = '';
    $('#sofar').innerHTML = d.s.length ? d.s.map((x, i) => { const br = x.p !== p; p = x.p; return `${br ? `${i ? '</p>' : ''}<p>` : ' '}<span role="button" tabindex="0" data-i="${i}" title="Dəyişmək üçün toxun">${esc(x.t)}</span>`; }).join('') + '</p>' : '<p class="mute">Birinci cümləni yazanda burada görünəcək.</p>';
    $$('[data-i]', $('#sofar')).forEach(s => (s.onclick = s.onkeydown = e => { if (e.type === 'keydown' && e.key !== 'Enter') return; edit(+s.dataset.i); }));
  };
  const edit = i => {
    $('#fb').innerHTML = `<div class="card"><b>Cümləni dəyiş</b><textarea rows="3" class="en" id="ed">${esc(d.s[i].t)}</textarea><p class="row"><button class="small" id="es">Saxla</button><button class="ghost small" id="ex">Sil</button></p></div>`;
    $('#es').onclick = () => { const v = $('#ed').value.trim(); if (v) d.s[i].t = v; save(); $('#fb').innerHTML = ''; sofar(); };
    $('#ex').onclick = () => { d.s.splice(i, 1); save(); $('#fb').innerHTML = ''; sofar(); };
    $('#ed').focus();
  };
  function draw() {
    if (dead) return;
    sofar();
    cur = null; best = 0; tries = 0;
    $('.prog i', el).style.width = `${d.k / cfg.steps.length * 100}%`;
    $('#fb').innerHTML = '';
    const s = step();
    if (!s) return end();
    $('#step').innerHTML = `<small class="mute">${esc(s.p)}, addım ${Math.min(d.k + 1, cfg.steps.length)} / ${cfg.steps.length}</small><h2>${esc(s.g)}</h2>${s.q ? `<p class="en big-q">${esc(s.q)}</p>` : ''}<p>${esc(s.h)}</p>${idea ? `<div class="trap" style="background:var(--blue-soft)"><b>AI-ın fikri.</b> ${esc(idea)}</div>` : ''}
      ${s.f?.length ? `<div class="tags en" id="op">${s.f.map(x => `<button>${esc(x)}</button>`).join('')}</div>` : ''}
      ${voice ? '<p class="row"><button id="mic">Danış</button><span class="level" hidden><i></i></span></p>' : ''}
      <textarea id="one" class="en" rows="${voice ? 2 : 3}" placeholder="${voice ? 'Mikrofon yoxdursa, cavabını bura yaz' : 'Bir cümlə yaz'}" aria-label="Cümlən" spellcheck="false"></textarea>
      <p class="row"><button id="go">${voice ? 'Yazını göndər' : 'AI oxusun'}</button><button class="ghost small" id="hint">Fikir ver</button>${!voice && (window.SpeechRecognition || window.webkitSpeechRecognition) ? '<button class="ghost small" id="dic">Səslə yaz</button>' : ''}<button class="link" id="skip">Bu addımı keç</button></p>`;
    const ta = $('#one');
    if (!voice) ta.focus({ preventScroll: true });
    $$('#op button').forEach(b => (b.onclick = () => { ta.value = b.textContent.replace(/\s*\.\.\.\s*/g, ' ').trimStart(); ta.focus(); }));
    ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
    $('#go').onclick = send;
    $('#skip').onclick = () => next('');
    $('#hint').onclick = async e => {
      if (!ai.ready()) { $('#fb').innerHTML = nokey(); return; }
      e.target.disabled = true;
      $('#fb').innerHTML = '<p class="mute">Fikir axtarılır</p>';
      try { const j = await ai.idea(cfg.about, s, join(d.s), voice); if (!dead) $('#fb').innerHTML = `<div class="card"><p>${esc(j.hint)}</p>${j.ideas?.length ? `<ul>${j.ideas.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${j.phrases?.length ? `<p class="en"><b>${j.phrases.map(esc).join('<br>')}</b></p>` : ''}</div>`; } catch (x) { $('#fb').innerHTML = bad(x); }
      e.target.disabled = false;
    };
    $('#dic')?.addEventListener('click', e => { const b = e.target; if (rec) { rec.stop(); return; } b.textContent = 'Dayandır'; rec = dictate(t => { ta.value = t; }, () => { rec = null; if (b.isConnected) b.textContent = 'Səslə yaz'; }); });
    $('#mic')?.addEventListener('click', talk);
  }
  const nokey = () => '<p class="trap">Bunun üçün <a href="#/settings">Ayarlarda</a> pulsuz Gemini açarını əlavə et. Açar olmadan cümlələrini daxili qaydalar yoxlayır.</p>';
  const bad = x => `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən göndər.' : x.message)}</p>`;
  async function talk() {
    const b = $('#mic'), m = $('.level', el);
    if (rec) { const r = rec; rec = null; b.disabled = true; b.textContent = 'AI dinləyir'; m.hidden = true; const blob = await r.stop(); return judge(null, blob); }
    hush();
    try { rec = await record({ onLevel: x => { const i = $('i', m); if (i) i.style.width = `${Math.min(100, x * 700)}%`; } }); } catch { toast('Mikrofona icazə yoxdur. Cavabını yaz.'); return; }
    if (dead) return rec.stop();
    b.textContent = 'Bitirdim'; b.className = 'rec'; m.hidden = false;
  }
  function send() { const v = $('#one').value.trim(); if (words(v) < 3) return toast(voice ? 'Əvvəl cavabını de və ya yaz.' : 'Əvvəl cümləni yaz.'); judge(v); }
  async function judge(text, blob) {
    const fb = $('#fb'), s = step(), wait = ['#go', '#mic', '#hint'].map(q => $(q)).filter(Boolean);
    wait.forEach(b => (b.disabled = true));
    fb.innerHTML = `<p class="mute">${blob ? 'Dinlənilir' : 'Oxunur'}</p>`;
    tries++;
    try {
      let j;
      if (blob || ai.ready()) {
        if (blob) {
          text = await ai.transcribe(await base64(await wav(blob, 16000)));
          if (dead) return;
          if (!text) { fb.innerHTML = '<p class="bad">Səs aydın eşidilmədi. Mikrofona yaxın danış və yenidən yoxla.</p>'; return; }
          $('#one').value = text;
          fb.innerHTML = `<p class="en">"${esc(text)}"</p><p class="mute">Oxunur</p>`;
        }
        try { j = await ai.coach(cfg.about, s, join(d.s), text, { voice, next: cfg.steps[d.more ? d.k : d.k + 1], tries }); } catch (x) { j = { ...await offline(text, { voice }), note: x.message }; }
      } else j = await offline(text, { voice });
      if (dead) return;
      const t = text.trim();
      if (blob) j.heard = t;
      $('#one').value = t;
      cur = { t, j };
      show();
      track('tutor');
    } catch (x) { if (!dead) fb.innerHTML = bad(x) + (ai.ready() ? '' : nokey()); } finally {
      wait.forEach(b => { if (b.isConnected) b.disabled = false; });
      const b = $('#mic');
      if (b && !rec) { b.textContent = 'Yenidən danış'; b.className = 'ghost'; }
    }
  }
  function show() {
    const { t, j } = cur, l = (j.fixes || []).filter(f => f.wrong && f.wrong !== f.right), up = best && j.band > best ? ` <span class="yes">Əvvəlki variant ${num(best)} idi.</span>` : '';
    l.filter(f => f.right).forEach(f => { addError({ src: `${cfg.key}:${d.k}`, kind: voice ? 'speaking' : 'writing', tag: f.tag, q: f.wrong, your: f.wrong, right: f.right, ex: f.why, fix: true }); if (f.tag) mark(`error:${f.tag}`, 0); });
    if (l.length) addToNote(cfg.key, cfg.note, l.filter(f => f.right).map(f => `• ${f.wrong}\nDüzgün: ${f.right}\nNiyə: ${f.why}`).join('\n\n'));
    best = Math.max(best, Number(j.band) || 0);
    $('#fb').innerHTML = `<div class="card verdict">${j.band ? `<p class="band-now"><b>${num(j.band)}</b> bu ${voice ? 'cavabın' : 'cümlənin'} səviyyəsi.${up}</p>` : ''}${voice && j.heard ? `<p class="en">"${esc(j.heard)}"</p>` : ''}<p>${esc(j.say || '')}</p>${fixes(l)}
      ${j.words?.length ? `<h4>Daha güclü sözlər</h4><ul class="plain">${j.words.map(w => `<li><span class="en">${esc(w.from)} &rarr; <b>${esc(w.to)}</b></span> <small class="mute">${esc(w.az || '')}</small></li>`).join('')}</ul>` : ''}
      ${j.better ? `<details ${j.ok || tries > 1 ? 'open' : ''}><summary>7.5+ variantı</summary><p class="en"><b>${esc(j.better)}</b> <button class="link" id="hear">Dinlə</button></p><p class="mute">${esc(j.why || '')}</p></details>` : ''}${j.note ? `<p class="mute">AI cavab vermədi (${esc(j.note)}), cümləni daxili qaydalar yoxladı.</p>` : j.local ? '<p class="mute">Bunu daxili qaydalar yoxladı. Fikir, məntiq və bal üçün <a href="#/settings">AI açarı</a> lazımdır.</p>' : ''}</div>
      <p class="row">${j.ok ? '<button id="k1">Saxla, növbəti cümlə</button><button class="ghost" id="k2">Bir də yaxşılaşdırım</button>' : `<button id="k2">Özüm düzəldəcəyəm</button>${l.some(f => f.right) ? '<button class="ghost" id="k3">Düzəlişlə saxla</button>' : ''}<button class="ghost" id="k1">Olduğu kimi saxla</button>`}${j.better ? '<button class="link" id="k4">7.5+ variantını götür</button>' : ''}</p>`;
    $('#hear')?.addEventListener('click', () => { hush(); speak(j.better); });
    $('#k1').onclick = () => next(t);
    $('#k2').onclick = () => { if (voice) { $('#mic')?.scrollIntoView({ block: 'center' }); toast('İndi düzəldilmiş variantı de.'); } else { $('#one').focus(); $('#one').scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
    $('#k3')?.addEventListener('click', () => next(apply(t, l)));
    $('#k4')?.addEventListener('click', () => next(j.better));
    $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function next(t) {
    hush();
    if (t) d.s.push({ t, p: step().p, b: cur?.j.band || 0 });
    idea = d.next = t ? cur?.j.next || '' : '';
    if (d.more) d.more = false; else d.k++;
    save();
    draw();
    $('#step').scrollIntoView({ block: 'nearest' });
    if (t && d.k > 0 && d.k < cfg.steps.length) {
      $('#step .row:last-child')?.insertAdjacentHTML('beforeend', '<button class="link" id="mr">Əvvəlki hissəyə bir cümlə də</button>');
      $('#mr')?.addEventListener('click', () => { d.more = true; save(); draw(); });
    }
  }
  function end() {
    const text = join(d.s), b = d.s.map(x => Number(x.b)).filter(Boolean);
    $('.prog i', el).style.width = '100%';
    $('#step').innerHTML = `<h2>${voice ? 'Cavab hazırdır' : 'Yazı hazırdır'}</h2><p>${d.s.length} cümlə, ${words(text)} söz${b.length ? `, cümlələrin orta səviyyəsi ${num(b.reduce((x, y) => x + y, 0) / b.length)}` : ''}.${cfg.min && words(text) < cfg.min ? ` Minimum ${cfg.min} sözdür: soldakı cümlələrə toxunub uzat və ya bir cümlə də əlavə et.` : ''}</p>
      <p class="row">${cfg.finish.map((f, i) => `<button class="${i ? 'ghost' : ''}" data-f="${i}">${f[0]}</button>`).join('')}<button class="ghost" id="mo">Bir cümlə də əlavə et</button><button class="link" id="rs">Sıfırdan başla</button></p>`;
    $$('[data-f]', el).forEach(x => (x.onclick = () => cfg.finish[x.dataset.f][1](text, d)));
    $('#mo').onclick = () => { d.more = true; save(); draw(); };
    $('#rs').onclick = async () => { if (await ask('Bu yazı silinsin və yenidən başlansın?', 'Sil')) { d.s = []; d.k = 0; d.next = idea = ''; save(); draw(); } };
  }
  draw();
  return () => { dead = true; hush(); rec?.stop?.(); };
}

export const steps = l => l.map(([p, g, h, f]) => ({ p, g, h, f }));
/* the finished text becomes a normal essay, so the examiner and the helper can work with it */
export function keepEssay(t, text, key) {
  const e = { id: uid(), task: t.id, n: t.n, q: t.q, text, date: day(), used: 0, with: true };
  S.essays.unshift(e);
  S.essays = S.essays.slice(0, 150);
  delete S.draft[key];
  track('writing');
  save();
  location.hash = `#/writing/essay/${e.id}`;
}
