import { sound } from './player.js';
import { $, $$, esc, md, toast } from './util.js';
import { S, save, addCard, track } from './store.js';
import { TAGS } from './quiz.js';
import { lines, lineTimes } from './tests.js';
import { speak, hush } from './speech.js';
import { diagnose, HOW, WHY } from './coach.js';
import { addToNote } from './auto.js';
import * as ai from './ai.js';

/* small chat under a mistake, an essay or a test; ctx tells the tutor what is on the screen */
export function aiBox(host, { ctx, quick = [], title = 'AI-dan soruş', keep }) {
  const hist = [];
  host.insertAdjacentHTML('beforeend', `<div class="askbox"><b>${title}</b><div class="tags">${quick.map(q => `<button data-ask>${esc(q)}</button>`).join('')}</div><form class="row"><input type="text" placeholder="Sualını yaz" aria-label="AI-a sual"><button class="small">Soruş</button></form><div class="aa" aria-live="polite"></div></div>`);
  const box = host.lastElementChild, out = $('.aa', box);
  const send = async q => {
    out.insertAdjacentHTML('beforeend', `<p class="mute"><b>${esc(q)}</b></p><div class="wait mute">Düşünür</div>`);
    const w = out.lastElementChild;
    try {
      const a = await ai.tutor(q, hist.slice(-8), typeof ctx === 'function' ? ctx() : ctx);
      hist.push({ role: 'user', parts: [{ text: q }] }, { role: 'model', parts: [{ text: a }] });
      w.className = 'answer';
      w.innerHTML = `${md(a)}<button class="link">Dəftərə yaz</button>`;
      $('button', w).onclick = e => { addToNote(keep?.key || `ai:${location.hash}`, keep?.title || document.title.split(' | ')[0], `AI: ${q}\n${a.replace(/\*\*/g, '')}`); e.target.replaceWith('Dəftərə yazıldı'); };
      track('tutor');
    } catch (x) { w.className = 'bad'; w.innerHTML = `${esc(x.message)}${ai.ready() ? '' : ' <a href="#/settings">Ayarlar</a>'}`; }
  };
  $$('[data-ask]', box).forEach(b => (b.onclick = () => send(b.textContent)));
  $('form', box).onsubmit = e => { e.preventDefault(); const i = $('input', box), v = i.value.trim(); if (v) { i.value = ''; send(v); } };
  return send;
}

const LET = 'ABCDEFGHIJ';
/* after a test: every question with its place, the reason and the tutor */
export function review(host, { T, idx, res, id, key, title, jump, coach }) {
  const read = T.skill === 'reading', nums = Object.keys(res).map(Number).sort((a, b) => a - b), bad = nums.filter(n => !res[n].ok);
  const partOf = n => idx.find(i => T.parts[i].groups.some(g => (g.t === 'gap' ? n in g.a : g.t === 'multi' ? g.n.includes(n) : g.items.some(q => q.n === n))));
  const at = n => {
    const r = res[n], p = partOf(n), P = T.parts[p];
    if (read) return { p, i: r.loc ? P.paras.findIndex(x => x.toLowerCase().includes(r.loc.toLowerCase())) : -1, f: r.loc };
    const ls = lines(P), f = r.loc || (r.o ? '' : String(r.right));
    return { p, ls, i: f ? ls.findIndex(l => l.t.toLowerCase().includes(f.toLowerCase())) : -1, f };
  };
  let all = !bad.length, audio = null, stopAt = 0;
  const hushAll = () => { audio?.pause(); hush(); };
  const play = async (p, a, b, v = 1) => {
    hushAll();
    const P = T.parts[p], ls = lines(P), t = T.ai ? null : await lineTimes(`${T.id}-${p + 1}`).catch(() => null);
    if (!t) { for (let i = a; i <= b; i++) await speak(ls[i].t, { sex: P.voices?.[ls[i].who], rate: v }); return; }
    const src = `audio/${T.id}-${p + 1}.mp3`;
    if (!audio || !audio.src.endsWith(src)) { audio = sound(src); audio.ontimeupdate = () => { if (stopAt && audio.currentTime >= stopAt) audio.pause(); }; audio.onerror = () => toast('Səs yüklənmədi. İnterneti yoxla.'); }
    audio.playbackRate = v;
    audio.currentTime = Math.max(0, t[a][0] - 0.15);
    stopAt = t[b][1] + 0.25;
    audio.play().catch(() => toast('Səs yüklənmədi. İnterneti yoxla.'));
  };
  const words = n => { const r = res[n], w = at(n), P = T.parts[w.p]; return `Question ${n} (${TAGS[r.tag] || r.tag}): ${r.q}\n${r.o ? `Options: ${r.o.map(o => o.join(' ')).join('; ')}\n` : ''}Student's answer: ${r.your || 'blank'}\nCorrect answer (this key is verified, never dispute it): ${r.right}\nEvidence: ${read ? (w.i >= 0 ? P.paras[w.i] : r.ex) : w.i >= 0 ? w.ls.slice(Math.max(0, w.i - 2), w.i + 3).map(l => l.t).join('\n') : r.ex}`; };

  host.innerHTML = `<section class="aiw"><div class="row between"><h2>AI ilə səhvlərini işlə</h2><span class="mute">${bad.length ? `${bad.length} səhv, ${nums.length - bad.length} düz` : 'Hamısı düzdür'}</span></div>
    <p>${read ? 'Hər sualda cavabın mətndəki yerini, səbəbini və eyni mənalı sözləri görürsən.' : 'Hər sualda cavabın səsdə deyildiyi yeri dinləyir, mətnini və səbəbini görürsən.'} Aydın olmayanı dərhal AI-dan soruş.</p>
    <p class="row">${bad.length ? '<button id="r-c">Səhvləri addım-addım düzəlt</button>' : ''}<button class="${bad.length ? 'ghost' : ''}" id="r-a">AI ümumi təhlil etsin</button></p><div id="r-an"></div>
    <div class="tags" role="group" aria-label="Hansı suallar"><button data-f="0">Səhvlər (${bad.length})</button><button data-f="1">Bütün suallar (${nums.length})</button></div><ol class="rv"></ol><p class="mute">Səhvlərin izahı ilə birlikdə <a href="#/notes">qeyd dəftərinə</a> özü yazıldı.</p></section>`;
  const list = $('.rv', host);
  const draw = () => {
    $$('[data-f]', host).forEach(b => b.setAttribute('aria-pressed', !!+b.dataset.f === all));
    list.innerHTML = (all ? nums : bad).map(n => { const r = res[n]; return `<li data-n="${n}"><button class="rq" aria-expanded="false"><b class="no ${r.ok ? 'ok' : 'no'}">${n}</b><span class="t"><span class="en">${esc(r.q)}</span><small>${r.ok ? `<span class="en">${esc(r.right)}</span>` : `Sən: ${r.your ? `<span class="en bad">${esc(r.your)}</span>` : 'boş'}. Düzgün: <b class="en">${esc(r.right)}</b>`}</small></span><span class="mute">Harada, niyə</span></button><div class="rb" hidden></div></li>`; }).join('');
    $$('.rq', list).forEach(b => (b.onclick = () => toggle(b.parentElement)));
  };
  const toggle = li => {
    const n = +li.dataset.n, box = $('.rb', li), b = $('.rq', li);
    box.hidden = !box.hidden;
    b.setAttribute('aria-expanded', !box.hidden);
    if (box.hidden) { hushAll(); return; }
    if (box.innerHTML) return;
    const r = res[n], w = at(n), P = T.parts[w.p], tip = r.ok ? '' : diagnose(r, read ? P.paras.join('\n') : P.script, read ? 'mətndə' : 'səsdə')[1];
    const mark = (t, f) => { const k = f ? t.toLowerCase().indexOf(f.toLowerCase()) : -1; return k < 0 ? esc(t) : `${esc(t.slice(0, k))}<mark>${esc(t.slice(k, k + f.length))}</mark>${esc(t.slice(k + f.length))}`; };
    const place = w.i < 0 ? '' : read ? `<h4>Mətndə harada: Part ${w.p + 1}, ${LET[w.i]} abzası (${w.i + 1}-ci)</h4><blockquote class="en">${mark(P.paras[w.i], w.f)}</blockquote><p class="row"><button class="ghost small" data-j>Mətndə aç</button></p>`
      : `<h4>Səsdə harada: Part ${w.p + 1}</h4><p class="row"><button class="small" data-p="1">Bu yeri dinlə</button><button class="ghost small" data-p="0.75">Yavaş</button></p><div class="script">${[w.i - 1, w.i, w.i + 1].filter(i => w.ls[i]).map(i => `<p class="${i === w.i ? 'key' : ''}"><b>${esc(P.names?.[w.ls[i].who] || w.ls[i].who)}</b> <span class="en">${i === w.i ? mark(w.ls[i].t, w.f) : esc(w.ls[i].t)}</span></p>`).join('')}</div>`;
    box.innerHTML = `${place}<h4>Niyə</h4><p>${esc(r.ex || '')}</p>${tip ? `<p><b>Sənin cavabın niyə olmur.</b> ${esc(tip)}</p>` : ''}${r.pp?.length ? `<h4>Eyni məna, başqa söz</h4><table class="two pp"><tr><th>Sualda</th><th>${read ? 'Mətndə' : 'Səsdə'}</th></tr>${r.pp.map(([a, c]) => `<tr><td class="en">${esc(a)}</td><td class="en">${esc(c)}</td></tr>`).join('')}</table><p><button class="link" data-c>Kartlara at</button></p>` : ''}<h4>Növbəti dəfə necə tapmalı</h4><p>${esc(HOW[r.tag] || HOW.gap)}</p>`;
    $$('[data-p]', box).forEach(x => (x.onclick = () => play(w.p, Math.max(0, w.i - 1), Math.min(w.ls.length - 1, w.i + (r.o ? 1 : 0)), +x.dataset.p)));
    $('[data-j]', box)?.addEventListener('click', () => jump(n, r.loc));
    $('[data-c]', box)?.addEventListener('click', e => { r.pp.forEach(([a, c]) => addCard(c.slice(0, 60), `sinonimi: ${a}`, w.f || '', 'təhlil')); e.target.replaceWith('Kartlara əlavə olundu'); });
    aiBox(box, { ctx: () => `The student reviews a question of IELTS ${T.skill}.\n${words(n)}`, quick: r.ok ? ['Cümləni tərcümə et və izah et', 'Oxşar sual ver'] : ['Daha sadə izah et', 'Mənim cavabım niyə olmur?', 'Oxşar bir sual ver', 'Bu sual növündə tələ nədir?'], keep: { key: `t:${key}`, title } });
  };
  $$('[data-f]', host).forEach(b => (b.onclick = () => { all = !!+b.dataset.f; draw(); }));
  $('#r-c', host)?.addEventListener('click', () => { hushAll(); coach(); });
  const D = S.done[key], show = t => { $('#r-an', host).innerHTML = `<div class="answer">${md(t)}</div>`; };
  if (D?.ai) show(D.ai);
  $('#r-a', host).onclick = async e => {
    e.target.disabled = true;
    $('#r-an', host).innerHTML = '<p class="mute">AI cavablarını təhlil edir</p>';
    try {
      const by = {};
      nums.forEach(n => { const x = (by[res[n].tag] ||= [0, 0]); x[1]++; if (res[n].ok) x[0]++; });
      const t = await ai.analyse(T.skill, `${T.title}. ${nums.length - bad.length} of ${nums.length} correct.\nBy type: ${Object.entries(by).map(([k, [a, b]]) => `${TAGS[k] || k} ${a}/${b}`).join('; ')}\n\nMistakes:\n${bad.slice(0, 14).map(words).join('\n\n') || 'none'}`);
      if (D) D.ai = t;
      addToNote(`t:${key}`, title, `AI təhlili\n${t.replace(/\*\*/g, '')}`);
      show(t);
      e.target.remove();
    } catch (x) { $('#r-an', host).innerHTML = `<p class="bad">${esc(x.message)}${ai.ready() ? '' : ' <a href="#/settings">Ayarlar</a>'}</p><p class="mute">AI olmadan da aşağıda hər sualın yeri və izahı var.</p>`; e.target.disabled = false; }
  };
  draw();
  if (bad.length) toggle($('li', list));
  return hushAll;
}
export { WHY };
