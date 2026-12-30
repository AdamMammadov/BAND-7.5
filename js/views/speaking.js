import { $, $$, esc, mmss, toast, ask, uid, day, icon, shuffle } from '../util.js';
import { S, save, track, result, files, mark, overall } from '../store.js';
import { part1, cards, phrases, sounds, stress } from '../../data/speaking.js';
import topics from '../../data/topics.js';
import { speak, hush, record, wav, base64, dictate } from '../speech.js';
import { gradeHtml, learn } from '../check.js';
import * as ai from '../ai.js';

export default function (el, [a, b]) {
  if (a === 'p1') return run(el, part1[+b] && { title: `Part 1: ${part1[+b][0]}`, steps: part1[+b][1].map(q => ({ q, max: 40, part: 1 })) });
  if (a === 'card') { const c = cards.find(x => x.id === b); return run(el, c && { title: 'Part 2 və Part 3', card: c, steps: [{ q: c.t, card: c, max: 120, prep: 60, part: 2 }, ...c.f.map(q => ({ q, max: 75, part: 3 }))] }); }
  if (a === 'exam') return exam(el, b);
  if (a === 'talk') return talk(el, b);
  if (a === 'sounds') return pairs(el);
  if (a === 'shadow') return shadow(el);
  const done = k => S.talks.find(t => t.key === k);
  el.innerHTML = `<header class="top"><h1>Speaking</h1><p>Sual səslənir, sən cavabını yazdırırsan, sonra özünü dinləyirsən. AI tələffüz, axıcılıq, söz və qrammatikanı ayrıca qiymətləndirir.</p><p class="row"><a class="btn" href="#/speaking/exam">Tam imtahan, 11-14 dəq</a><a class="btn ghost" href="#/speaking/shadow">Təkrarlama məşqi</a><a class="btn ghost" href="#/speaking/sounds">Səs cütləri</a></p></header>
  <div class="grid2"><section class="blk"><h2>Part 2: cue card</h2><ul class="list">${cards.map(c => { const t = done(`card/${c.id}`); return `<li class="${t ? 'done' : ''}"><a class="item" href="#/speaking/card/${c.id}"><span class="check"></span><span class="t"><b class="en">${esc(c.t)}</b><small>${c.model ? 'Nümunə cavab var' : `${c.f.length} Part 3 sualı`}</small></span>${t?.grade ? `<span class="score">${Number(t.grade.overall).toFixed(1)}</span>` : ''}</a></li>`; }).join('')}</ul></section>
  <div><section class="blk"><h2>Part 1: qısa suallar</h2><ul class="list">${part1.map(([t], i) => `<li class="${done(`p1/${i}`) ? 'done' : ''}"><a class="item" href="#/speaking/p1/${i}"><span class="check"></span><span class="t"><b class="en">${esc(t)}</b></span></a></li>`).join('')}</ul></section>
  <section class="blk"><h2>Danışıq ifadələri</h2>${phrases.map(([t, l]) => `<details><summary>${esc(t)}</summary><ul class="en">${l.map(x => `<li>${esc(x)} <button class="link" data-say="${esc(x)}" aria-label="Səsləndir">${icon('sound')}</button></li>`).join('')}</ul></details>`).join('')}</section>
  ${S.talks.length ? `<section class="blk"><h2>Yazıların</h2><ul class="list">${S.talks.slice(0, 25).map(t => `<li><a class="item" href="#/speaking/talk/${t.id}"><span class="t"><b>${esc(t.title)}</b><small>${t.date}</small></span><span class="score">${t.grade ? Number(t.grade.overall).toFixed(1) : ''}</span></a></li>`).join('')}</ul></section>` : ''}</div></div>`;
  $$('[data-say]', el).forEach(x => (x.onclick = () => { hush(); speak(x.dataset.say.replace(/\.\.\./g, '')); }));
}

const cue = c => `<div class="cue en"><h3>${esc(c.t)}</h3><p>You should say:</p><ul>${c.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;

function exam(el, mock) {
  const p1 = shuffle(part1).slice(0, 3), c = shuffle(cards)[0];
  return run(el, { title: 'Speaking: tam imtahan', full: true, mock, steps: [...p1.flatMap(([, q]) => q.slice(0, 3)).map(q => ({ q, max: 40, part: 1 })), { q: c.t, card: c, max: 120, prep: 60, part: 2 }, ...c.f.map(q => ({ q, max: 75, part: 3 }))] });
}

function run(el, cfg) {
  if (!cfg) throw new Error('Belə mövzu yoxdur.');
  const key = location.hash.replace('#/speaking/', ''), takes = [];
  let i = 0, rec = null, tick = 0, dead = false;
  el.innerHTML = `<header class="top"><h1>${esc(cfg.title)}</h1><p id="st"></p></header><div class="prog"><i></i></div><div id="q"></div><div class="row" id="ctl"></div><div id="after"></div>`;
  const clear = () => { clearInterval(tick); tick = 0; };
  const count = (n, id, f) => { let k = n; const p = () => { const x = $(id, el); if (x) x.textContent = mmss(k); }; p(); clear(); tick = setInterval(() => { k--; p(); if (k <= 0) { clear(); f(); } }, 1000); };
  async function begin() {
    if (rec || dead) return;
    clear();
    hush();
    try { rec = await record(); } catch { $('#ctl').innerHTML = '<p class="bad">Mikrofona icazə yoxdur. Brauzerin ünvan sətrindən icazə ver və yenidən yoxla.</p><button id="re">Yenidən yoxla</button>'; $('#re').onclick = begin; return; }
    if (dead) { rec.stop(); return; }
    const t0 = Date.now();
    $('#ctl').innerHTML = `<button class="rec" id="stop">Cavabı bitir</button><span class="timer" id="rt"></span><span class="mute">yazılır</span>`;
    const stop = async () => { if (!rec) return; clear(); const r = rec; rec = null; const blob = await r.stop(); takes.push({ q: cfg.steps[i].q, part: cfg.steps[i].part, blob, s: Math.round((Date.now() - t0) / 1000) }); ++i < cfg.steps.length ? step() : end(); };
    $('#stop').onclick = stop;
    count(cfg.steps[i].max, '#rt', stop);
  }
  async function step() {
    if (dead) return;
    const s = cfg.steps[i];
    $('.prog i', el).style.width = `${i / cfg.steps.length * 100}%`;
    $('#st').textContent = `Part ${s.part}, sual ${i + 1} / ${cfg.steps.length}`;
    $('#q').innerHTML = s.card ? cue(s.card) : `<div class="flash"><div class="w en" style="font-size:25px">${esc(s.q)}</div></div>`;
    $('#ctl').innerHTML = `<button id="go">${s.prep ? 'Hazırlığa başla' : 'Cavab ver'}</button><button class="ghost" id="say">Sualı oxut</button>${cfg.full ? '' : '<button class="link" id="skip">Keç</button>'}`;
    $('#say').onclick = () => { hush(); speak(s.q); };
    $('#skip')?.addEventListener('click', () => { hush(); ++i < cfg.steps.length ? step() : takes.length ? end() : (location.hash = '#/speaking'); });
    $('#go').onclick = s.prep ? () => {
      hush();
      $('#ctl').innerHTML = `<span class="timer" id="rt"></span><span>Qeyd götür: hər bənd üçün 2-3 söz.</span><button id="now">Hazıram, danışıram</button><textarea id="pn" rows="4" aria-label="Hazırlıq qeydi"></textarea>`;
      $('#now').onclick = begin;
      count(s.prep, '#rt', begin);
    } : begin;
    if (i || cfg.full) await speak(s.card ? `Now, I'm going to give you a topic. ${s.q}. You have one minute to prepare.` : s.q);
    if (cfg.full && !s.prep && !dead && cfg.steps[i] === s) begin();
  }
  async function end() {
    const t = { id: uid(), key, title: cfg.card ? cfg.card.t : cfg.title, date: day(), full: !!cfg.full, takes: takes.map(x => ({ q: x.q, part: x.part, s: x.s })), card: cfg.steps.find(s => s.card)?.card.id };
    await Promise.all(takes.map((x, k) => files.put(`talk-${t.id}-${k}`, x.blob))).catch(() => toast('Səs yazısı cihazda saxlanmadı, yer azdır.'));
    S.talks.unshift(t);
    for (const old of S.talks.splice(25)) old.takes.forEach((_, k) => files.del(`talk-${old.id}-${k}`));
    track('speaking');
    if (cfg.mock && S.mock) S.mock.talk = t.id;
    save();
    if (!dead) location.hash = `#/speaking/talk/${t.id}`;
  }
  step();
  return () => { dead = true; clear(); hush(); rec?.stop(); rec = null; };
}

async function talk(el, id) {
  const t = S.talks.find(x => x.id === id);
  if (!t) throw new Error('Bu yazı tapılmadı.');
  const blobs = await Promise.all(t.takes.map((_, k) => files.get(`talk-${id}-${k}`))), urls = blobs.map(b => b && URL.createObjectURL(b));
  const c = cards.find(x => x.id === t.card), secs = t.takes.reduce((s, x) => s + x.s, 0);
  el.innerHTML = `<header class="top"><h1 class="en">${esc(t.title)}</h1><p>${t.date}, cəmi ${mmss(secs)} danışmısan</p></header><div class="work"><div><ul class="list">${t.takes.map((x, k) => `<li style="padding:12px 4px"><b class="en">${esc(x.q)}</b><br><small class="mute">${mmss(x.s)}${x.part === 2 && x.s < 90 ? ', Part 2-də ən azı 1:30 danışmağa çalış' : x.part === 1 && x.s < 12 ? ', cavab qısadır: səbəb və nümunə əlavə et' : ''}</small>${urls[k] ? `<audio controls src="${urls[k]}" style="width:100%;margin-top:6px"></audio>` : '<p class="mute">Səs bu cihazda yoxdur</p>'}</li>`).join('')}</ul>
  ${c?.model ? `<details><summary>Band 8 nümunə: ${esc(c.t)}</summary><p class="essay en">${esc(c.model)}</p><button class="ghost small" id="mod">Nümunəni oxut</button></details>` : ''}
  <p class="row" style="margin-top:18px">${S.mock?.talk === id ? '<a class="btn" href="#/mock">Tam imtahana qayıt</a>' : ''}<a class="btn ghost" href="#/speaking/${esc(t.key)}">Yenidən danış</a></p></div>
  <div id="g">${t.grade ? gradeHtml(t.grade) : `<h2>Qiymətləndirmə</h2><p>AI yazıları dinləyir və hər meyar üzrə bal verir. İnternet yoxdursa, yazı burada qalır, sonra qiymətləndirə bilərsən.</p><button id="ai">AI ilə qiymətləndir</button><div id="msg"></div><h3 style="margin:26px 0 8px">Özünü yoxla</h3><ul><li>Sualı dəqiq cavablandırdım?</li><li>Hər fikrə səbəb və ya nümunə verdim?</li><li>Keçmiş, indiki və şərt cümlələri işlətdim?</li><li>Eyni sözü 3 dəfədən çox demədim?</li><li>Uzun fasilələr harada oldu və niyə?</li></ul>`}</div></div>`;
  $('#mod')?.addEventListener('click', () => { hush(); c.model.split('\n').filter(Boolean).forEach(p => speak(p)); });
  $('#ai')?.addEventListener('click', async e => {
    e.target.disabled = true;
    $('#msg').innerHTML = '<p class="mute">Examiner dinləyir. Bir dəqiqəyə qədər çəkə bilər.</p>';
    try {
      const rate = Math.max(8000, Math.min(16000, Math.floor(6.5e6 / Math.max(1, secs))));
      const parts = [];
      for (let k = 0; k < t.takes.length; k++) if (blobs[k]) parts.push({ text: `Part ${t.takes[k].part}. Question: ${t.takes[k].q}` }, { inlineData: { mimeType: 'audio/wav', data: await base64(await wav(blobs[k], rate)) } });
      if (!parts.length) throw new Error('Səs yazısı bu cihazda yoxdur.');
      const j = await ai.gradeTalk(parts);
      const v = Object.values(j?.bands || {}).map(Number);
      if (v.length !== 4 || v.some(isNaN)) throw new SyntaxError('grade');
      j.overall = overall(v);
      t.grade = j;
      result('speaking', Number(j.overall), { id: t.key, full: t.full });
      learn(j, 'speaking', `s:${t.key}`);
      $('#g').innerHTML = gradeHtml(j);
    } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən yoxla.' : x.message)}</p>`; e.target.disabled = false; }
  });
  return () => { hush(); urls.forEach(u => u && URL.revokeObjectURL(u)); };
}

function pairs(el) {
  let k = 0, w, pair, right = 0, n = 0;
  const say = () => { hush(); speak(w, { rate: 0.85 }); };
  el.innerHTML = `<header class="top"><h1>Səs cütləri</h1><p>Azərbaycanca danışanların ən çox qarışdırdığı səslər. Eşitdiyin sözü seç, sonra özün təkrarla.</p></header><div class="tags">${sounds.map((s, i) => `<button data-i="${i}">${esc(s[0])}</button>`).join('')}</div><p class="trap" id="tip-s"></p><p class="row"><button id="play">Sözü oxut</button><span id="sc" class="mute"></span></p><div class="choices" id="ch"></div>
  <section class="blk" style="margin-top:40px"><h2>Vurğu</h2><p>Böyük hərflə yazılan heca güclü deyilir. Toxun və təkrarla.</p><div class="tags en">${stress.map(x => `<button data-w="${x}">${x}</button>`).join('')}</div></section>`;
  const next = auto => {
    pair = shuffle(sounds[k][2])[0];
    w = pair[Math.random() < 0.5 ? 0 : 1];
    $('#ch').innerHTML = pair.map(x => `<button class="en" data-x="${esc(x)}">${esc(x)}</button>`).join('');
    $$('#ch button').forEach(b => (b.onclick = () => { const ok = b.dataset.x === w; n++; if (ok) right++; mark('speaking:sounds', ok ? 1 : 0); $$('#ch button').forEach(z => { z.disabled = true; if (z.dataset.x === w) z.classList.add('ok'); else if (z === b) z.classList.add('no'); }); $('#sc').textContent = `${right} / ${n} düz`; setTimeout(() => el.isConnected && next(true), 1300); }));
    if (auto) say();
  };
  const set = i => { k = i; $$('[data-i]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); $('#tip-s').textContent = sounds[i][1]; next(); };
  $$('[data-i]', el).forEach(b => (b.onclick = () => set(+b.dataset.i)));
  $$('[data-w]', el).forEach(b => (b.onclick = () => { hush(); speak(b.dataset.w.toLowerCase(), { rate: 0.8 }); }));
  $('#play').onclick = say;
  set(0);
  return hush;
}

function shadow(el) {
  const list = shuffle(topics.flatMap(t => t.words.map(w => w.ex)));
  let i = 0, r = null, rec = null, url;
  const can = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  el.innerHTML = `<header class="top"><h1>Təkrarlama məşqi</h1><p>Cümləni dinlə, eyni ritm və vurğu ilə təkrarla. ${can ? 'Brauzer dediyini yazıya çevirir və cümlə ilə müqayisə edir (internet lazımdır).' : 'Bu brauzerdə nitqin tanınması yoxdur, ona görə özünü yazdırıb müqayisə edirsən.'}</p></header><div class="flash"><div class="w en" style="font-size:25px" id="s"></div></div><p class="row"><button id="hear">Dinlə</button><button id="slow" class="ghost">Yavaş</button><button id="me" class="rec">Təkrarla</button><button id="nx" class="ghost">Növbəti</button></p><div id="o" aria-live="polite"></div>`;
  const show = () => { hush(); $('#s').textContent = list[i]; $('#o').innerHTML = ''; };
  $('#hear').onclick = () => { hush(); speak(list[i]); };
  $('#slow').onclick = () => { hush(); speak(list[i], { rate: 0.7 }); };
  $('#nx').onclick = () => { i = (i + 1) % list.length; show(); speak(list[i]); };
  const norm = t => (t.toLowerCase().replace(/[^a-z' ]/g, ' ').match(/[a-z']+/g) || []);
  $('#me').onclick = async () => {
    hush();
    const b = $('#me');
    if (can) {
      if (r) { r.stop(); return; }
      b.textContent = 'Bitdi';
      $('#o').innerHTML = '<p class="mute">Dinləyir</p>';
      r = dictate(() => {}, (txt, err) => {
        r = null;
        if (!el.isConnected) return;
        b.textContent = 'Təkrarla';
        if (!txt) { $('#o').innerHTML = `<p class="bad">${err === 'not-allowed' ? 'Mikrofona icazə yoxdur.' : err === 'network' ? 'Nitqin tanınması üçün internet lazımdır.' : 'Heç nə eşidilmədi. Yenidən yoxla.'}</p>`; return; }
        const said = norm(txt), left = [...said], html = list[i].split(' ').map(w => { const k = left.indexOf(norm(w)[0]); if (k < 0) return `<mark>${esc(w)}</mark>`; left.splice(k, 1); return esc(w); }), miss = html.filter(x => x.startsWith('<mark')).length;
        $('#o').innerHTML = `<p class="en" style="font-size:20px">${html.join(' ')}</p><p>Eşidilən: <span class="en">${esc(txt)}</span></p><p class="mute">${miss ? 'İşarələnən sözlər aydın eşidilmədi. Onları ayrıca təkrarla.' : 'Bütün sözlər aydındır.'}</p>`;
        mark('speaking:shadow', miss / html.length < 0.15 ? 1 : 0);
        track('speaking', 0.1);
      });
    } else if (rec) {
      const blob = await rec.stop();
      rec = null;
      b.textContent = 'Təkrarla';
      URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      $('#o').innerHTML = `<audio controls autoplay src="${url}"></audio>`;
      track('speaking', 0.1);
    } else {
      try { rec = await record(); b.textContent = 'Bitdi'; } catch { $('#o').innerHTML = '<p class="bad">Mikrofona icazə yoxdur.</p>'; }
    }
  };
  show();
  return () => { hush(); r?.abort?.(); rec?.stop(); URL.revokeObjectURL(url); };
}
