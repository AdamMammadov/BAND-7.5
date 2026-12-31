import { $, $$, esc, md, mmss, toast, uid, day, icon, shuffle } from '../util.js';
import { S, save, track, result, files, overall } from '../store.js';
import { part1 as base1, cards as cards1, phrases } from '../../data/speaking.js';
import { part1 as more1, cards as cards2 } from '../../data/speaking2.js';
import { part1 as last1, cards as cards3, discuss } from '../../data/speaking3.js';
import { speak, hush, record, wav, base64, dictate } from '../speech.js';
import { gradeHtml, learn } from '../check.js';
import { coachText } from '../coach.js';
import { aiBox } from '../review.js';
import * as ai from '../ai.js';

const part1 = [...base1, ...more1, ...last1], cards = [...cards1, ...cards2, ...cards3];
const TABS = { '': 'Part 2 və 3: cue card', p1s: 'Part 1: qısa suallar', live: 'Canlı söhbət', phrases: 'Danışıq ifadələri', mine: 'Yazıların' };

export default function (el, [a = '', b]) {
  if (a === 'p1') return run(el, part1[+b] && { title: `Part 1: ${part1[+b][0]}`, steps: part1[+b][1].map(q => ({ q, max: 40, part: 1 })) });
  if (a === 'card') { const c = cards.find(x => x.id === b); return run(el, c && { title: 'Part 2 və Part 3', card: c, steps: [{ q: c.t, card: c, max: 120, prep: 60, part: 2 }, ...c.f.map(q => ({ q, max: 75, part: 3 }))] }); }
  if (a === 'exam') return exam(el, b);
  if (a === 'talk') return talk(el, b);
  if (a === 'live' && b) return live(el, b);
  if (!(a in TABS)) a = '';
  const done = k => S.talks.find(t => t.key === k), row = (h, t, s) => { const d = done(h); return `<li class="${d ? 'done' : ''}"><a class="item" href="#/speaking/${h}"><span class="check"></span><span class="t"><b class="en">${esc(t)}</b>${s ? `<small>${s}</small>` : ''}</span>${d?.grade ? `<span class="score">${Number(d.grade.overall).toFixed(1)}</span>` : ''}</a></li>`; };
  el.innerHTML = `<header class="top"><h1>Speaking</h1><p>${cards.length} cue card, ${part1.length} Part 1 mövzusu. Sual səslənir, sən cavabını yazdırırsan, AI dörd meyar üzrə qiymətləndirir, sonra köməkçi ilə səhvləri düzəldirsən.</p><p class="row"><a class="btn" href="#/speaking/exam">Tam imtahan, 11-14 dəq</a><a class="btn ghost" href="#/pron">Tələffüz bölməsi</a></p></header>
  <div class="tags">${Object.entries(TABS).map(([k, t]) => `<a class="btn small ${k === a ? '' : 'ghost'}" href="#/speaking${k && `/${k}`}">${t}</a>`).join('')}</div><div id="v"></div>`;
  const v = $('#v'), W = 'style="max-width:860px"';
  if (a === '') {
    v.innerHTML = `<div class="row filters"><label><input type="checkbox" id="un"> Yalnız danışmadıqların</label><label class="grow"><input type="search" id="q" placeholder="Mövzu axtar: person, place, journey" aria-label="Mövzu axtar"></label><button class="ghost small" id="rnd">Təsadüfi kart</button></div><ul class="list" ${W}></ul>`;
    const pick = () => { const q = $('#q').value.toLowerCase().trim(); return cards.filter(c => (!$('#un').checked || !done(`card/${c.id}`)) && (!q || `${c.t} ${c.p.join(' ')}`.toLowerCase().includes(q))); };
    const draw = () => { $('.list', v).innerHTML = pick().map(c => row(`card/${c.id}`, c.t, c.model ? 'Nümunə cavab var' : `${c.f.length} Part 3 sualı`)).join('') || '<li class="mute" style="padding:12px 0">Uyğun kart yoxdur.</li>'; };
    $('#un').onchange = $('#q').oninput = draw;
    $('#rnd').onclick = () => { const l = pick(); if (l.length) location.hash = `#/speaking/card/${shuffle(l)[0].id}`; };
    draw();
  }
  if (a === 'p1s') v.innerHTML = `<ul class="list" ${W}>${part1.map(([t, q], i) => row(`p1/${i}`, t, `${q.length} sual`)).join('')}</ul>`;
  if (a === 'live') v.innerHTML = `<p style="max-width:70ch">Examiner səninlə danışır: cavabını dinləyir, ona uyğun növbəti sualı verir. Sən susanda özü başa düşür. Hər cavabdan sonra bir düzəliş görürsən, sonda ümumi bal alırsan. İnternet və Gemini açarı lazımdır.</p><div class="grid2"><section class="blk"><h2>Part 1 üslubu: şəxsi suallar</h2><div class="tags">${part1.map(([t], i) => `<a class="btn ghost small en" href="#/speaking/live/1-${i}">${esc(t)}</a>`).join('')}</div></section><section class="blk"><h2>Part 3 üslubu: müzakirə</h2><div class="tags">${DISCUSS.map(([t], i) => `<a class="btn ghost small en" href="#/speaking/live/3-${i}">${esc(t)}</a>`).join('')}</div></section></div>`;
  if (a === 'phrases') v.innerHTML = `<div ${W}>${phrases.map(([t, l]) => `<details open><summary>${esc(t)}</summary><ul class="en">${l.map(x => `<li>${esc(x)} <button class="link" data-say="${esc(x)}" aria-label="Səsləndir">${icon('sound')}</button></li>`).join('')}</ul></details>`).join('')}<p><a class="btn ghost" href="#/phrases">İdiom və söz birləşmələri</a></p></div>`;
  if (a === 'mine') v.innerHTML = S.talks.length ? `<ul class="list" ${W}>${S.talks.map(t => `<li><a class="item" href="#/speaking/talk/${t.id}"><span class="t"><b class="en">${esc(t.title)}</b><small>${t.date}</small></span><span class="score">${t.grade ? Number(t.grade.overall).toFixed(1) : ''}</span></a></li>`).join('')}</ul>` : '<p>Hələ yazı yoxdur. Bir cue card seç və danış.</p>';
  $$('[data-say]', el).forEach(x => (x.onclick = () => { hush(); speak(x.dataset.say.replace(/\.\.\./g, '')); }));
  return hush;
}
const DISCUSS = [['Education', 'How has education in your country changed since your parents were at school?'], ['Technology', 'Do you think people depend too much on technology these days?'], ['Work', 'What makes people satisfied with their jobs?'], ['Cities', 'Why do so many people move from villages to big cities?'], ['Environment', 'Who should do more to protect the environment, individuals or governments?'], ['Culture', 'Is it important for countries to keep their traditions?'], ['Travel', 'How does travelling change the way people think?'], ['Health', 'Why do people find it difficult to live a healthy life?'], ['Media', 'Can we trust the news that we read online?'], ['Family', 'How are families today different from families in the past?'], ['Money', 'Should children learn how to manage money at school?'], ['Success', 'How do people in your country usually define success?'], ...discuss];

/* live conversation: record, stop on silence, let the model answer, speak, repeat */
async function live(el, id) {
  const [part, k] = id.split('-').map(Number), T = part === 3 ? DISCUSS[k] : part1[k] && [part1[k][0], part1[k][1][0]], N = 6;
  if (!T) throw new Error('Belə mövzu yoxdur.');
  const takes = [], hist = [];
  let q = T[1], rec = null, dead = false, timer = 0, busy = false;
  el.innerHTML = `<header class="top"><p><a href="#/speaking/live">Mövzular</a></p><h1 class="en">${esc(T[0])}</h1><p id="st"></p></header><div class="talkbox" id="log" aria-live="polite"></div><div id="ctl" class="row"></div>`;
  const log = $('#log'), st = t => { $('#st').textContent = t; };
  const bubble = (who, html) => { log.insertAdjacentHTML('beforeend', `<div class="m ${who}">${html}</div>`); log.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return log.lastElementChild; };
  if (!ai.ready()) { $('#ctl').innerHTML = '<p class="trap">Canlı söhbət üçün <a href="#/settings">Ayarlarda</a> pulsuz Gemini açarını əlavə et. Açar olmadan cue card və Part 1 məşqi işləyir.</p>'; return; }
  const listen = async () => {
    if (dead || rec) return;
    let heard = 0, quiet = 0, floor = 0.02, bar;
    const t0 = Date.now();
    try { rec = await record({ onLevel: x => {
      floor = Math.min(floor * 1.02 + 1e-5, Math.max(0.002, x));
      const on = x > Math.max(0.012, floor * 3);
      if (on) { heard++; quiet = 0; } else quiet++;
      if (bar) bar.style.width = `${Math.min(100, x * 700)}%`;
      if (heard > 8 && quiet > 28) stop();
    } }); } catch { $('#ctl').innerHTML = '<p class="bad">Mikrofona icazə yoxdur.</p><button id="re">Yenidən yoxla</button>'; $('#re').onclick = listen; return; }
    if (dead) { rec.stop(); return; }
    st(`Cavab ${takes.length + 1} / ${N}. Danış, susanda özü dayanacaq.`);
    $('#ctl').innerHTML = '<button class="rec" id="stop">Bitirdim</button><span class="level"><i></i></span><button class="link" id="fin">Söhbəti bitir</button>';
    bar = $('.level i', el);
    $('#stop').onclick = () => stop();
    $('#fin').onclick = () => { const r = rec; rec = null; clearTimeout(timer); r?.stop(); end(); };
    timer = setTimeout(() => stop(), 75000);
    async function stop() {
      if (!rec) return;
      clearTimeout(timer);
      const r = rec;
      rec = null;
      const blob = await r.stop();
      if (!dead) answer(blob, Math.round((Date.now() - t0) / 1000));
    }
  };
  const answer = async (blob, s) => {
    if (busy) return;
    busy = true;
    st('Examiner düşünür');
    $('#ctl').innerHTML = '';
    const me = bubble('me', 'Səsin göndərilir');
    try {
      const data = await base64(await wav(blob, 16000)), j = await ai.converse([{ text: `Examiner asked: "${q}"` }, { inlineData: { mimeType: 'audio/wav', data } }], hist, { topic: T[0], part, left: N - takes.length });
      if (dead) return;
      if (!j?.say) throw new SyntaxError('say');
      if (j.heard) {
        me.innerHTML = `<p class="en">${esc(j.heard)}</p>${j.wrong && j.right ? `<p class="fixline"><del class="en">${esc(j.wrong)}</del> <ins class="en">${esc(j.right)}</ins><br><small>${esc(j.why || '')}</small></p>` : ''}${j.better ? `<p class="fixline"><small>Daha təbii: <b class="en">${esc(j.better)}</b></small></p>` : ''}`;
        takes.push({ q, part, blob, s });
        hist.push({ role: 'user', parts: [{ text: `Question: ${q}\nStudent: ${j.heard}` }] }, { role: 'model', parts: [{ text: JSON.stringify({ heard: j.heard, say: j.say }) }] });
      } else me.innerHTML = '<span class="mute">Səs aydın eşidilmədi</span>';
      busy = false;
      q = j.say;
      await ask(q);
      if (dead) return;
      takes.length >= N ? end() : listen();
    } catch (x) {
      busy = false;
      me.innerHTML = `<span class="bad">${esc(x instanceof SyntaxError ? 'Cavab natamam gəldi.' : x.message)}</span>`;
      $('#ctl').innerHTML = `<button id="re">Bu cavabı yenidən göndər</button>${takes.length ? '<button class="ghost" id="fin">Söhbəti bitir</button>' : ''}`;
      $('#re').onclick = () => { me.remove(); answer(blob, s); };
      $('#fin')?.addEventListener('click', end);
    }
  };
  const ask = async t => { st('Examiner danışır'); bubble('bot', `<p class="en">${esc(t)}</p>`); await speak(t); };
  const end = () => { if (dead) return; if (!takes.length) { location.hash = '#/speaking/live'; return; } dead = true; keepTalk({ key: `live/${id}`, title: `Live: ${T[0]}` }, takes); };
  $('#ctl').innerHTML = '<button id="go">Söhbətə başla</button>';
  st(`${N} cavablıq söhbət, 4-5 dəqiqə. Qulaqcıq taxsan, səs daha təmiz olur.`);
  $('#go').onclick = async () => { $('#ctl').innerHTML = ''; await ask(q); listen(); };
  return () => { dead = true; clearTimeout(timer); hush(); rec?.stop(); rec = null; };
}
async function keepTalk(info, takes) {
  const t = { id: uid(), date: day(), ...info, takes: takes.map(x => ({ q: x.q, part: x.part, s: x.s })) };
  await Promise.all(takes.map((x, k) => files.put(`talk-${t.id}-${k}`, x.blob))).catch(() => toast('Səs yazısı cihazda saxlanmadı, yer azdır.'));
  S.talks.unshift(t);
  for (const old of S.talks.splice(25)) old.takes.forEach((_, k) => files.del(`talk-${old.id}-${k}`));
  track('speaking');
  save();
  location.hash = `#/speaking/talk/${t.id}`;
  return t;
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
    try { rec = await record({ onLevel: x => { const b = $('.level i', el); if (b) b.style.width = `${Math.min(100, x * 700)}%`; } }); } catch { $('#ctl').innerHTML = '<p class="bad">Mikrofona icazə yoxdur. Brauzerin ünvan sətrindən icazə ver və yenidən yoxla.</p><button id="re">Yenidən yoxla</button>'; $('#re').onclick = begin; return; }
    if (dead) { rec.stop(); return; }
    const t0 = Date.now();
    $('#ctl').innerHTML = `<button class="rec" id="stop">Cavabı bitir</button><span class="timer" id="rt"></span><span class="level"><i></i></span><span class="mute">yazılır</span>`;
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
    if (!dead) location.hash = cfg.mock && S.mock ? '#/mock' : `#/speaking/talk/${t.id}`;
  }
  step();
  return () => { dead = true; clear(); hush(); rec?.stop(); rec = null; };
}

export async function scoreTalk(t) {
  const blobs = await Promise.all(t.takes.map((_, k) => files.get(`talk-${t.id}-${k}`))), secs = t.takes.reduce((s, x) => s + x.s, 0), parts = [];
  const rate = Math.max(8000, Math.min(16000, Math.floor(6.5e6 / Math.max(1, secs))));
  for (let k = 0; k < t.takes.length; k++) if (blobs[k]) parts.push({ text: `Part ${t.takes[k].part}. Question: ${t.takes[k].q}` }, { inlineData: { mimeType: 'audio/wav', data: await base64(await wav(blobs[k], rate)) } });
  if (!parts.length) throw new Error('Səs yazısı bu cihazda yoxdur.');
  const j = await ai.gradeTalk(parts), v = Object.values(j?.bands || {}).map(Number);
  if (v.length !== 4 || v.some(isNaN)) throw new SyntaxError('grade');
  j.overall = overall(v);
  t.grade = j;
  result('speaking', Number(j.overall), { id: t.key, full: t.full });
  learn(j, 'speaking', `s:${t.key}`);
}

async function talk(el, id) {
  const t = S.talks.find(x => x.id === id);
  if (!t) throw new Error('Bu yazı tapılmadı.');
  const blobs = await Promise.all(t.takes.map((_, k) => files.get(`talk-${id}-${k}`))), urls = blobs.map(b => b && URL.createObjectURL(b));
  const c = cards.find(x => x.id === t.card), secs = t.takes.reduce((s, x) => s + x.s, 0);
  el.innerHTML = `<header class="top"><h1 class="en">${esc(t.title)}</h1><p>${t.date}, cəmi ${mmss(secs)} danışmısan</p></header><div class="work"><div><ul class="list">${t.takes.map((x, k) => `<li style="padding:12px 4px"><b class="en">${esc(x.q)}</b><br><small class="mute">${mmss(x.s)}${x.part === 2 && x.s < 90 ? ', Part 2-də ən azı 1:30 danışmağa çalış' : x.part === 1 && x.s < 12 ? ', cavab qısadır: səbəb və nümunə əlavə et' : ''}</small>${urls[k] ? `<audio controls src="${urls[k]}" style="width:100%;margin-top:6px"></audio>` : '<p class="mute">Səs bu cihazda yoxdur</p>'}</li>`).join('')}</ul>
  ${c?.model ? `<details><summary>Band 8 nümunə: ${esc(c.t)}</summary><p class="essay en">${esc(c.model)}</p><button class="ghost small" id="mod">Nümunəni oxut</button></details>` : c ? '<p><button class="ghost small" id="smp">Band 8 nümunə yaz (AI)</button></p><div id="sm"></div>' : ''}
  <p class="row" style="margin-top:18px">${S.mock?.talk === id ? '<a class="btn" href="#/mock">Tam imtahana qayıt</a>' : ''}<a class="btn ghost" href="#/speaking/${esc(t.key)}">Yenidən danış</a></p></div>
  <div><div id="hp"></div><div id="g"></div></div></div>`;
  const show = () => {
    const n = t.grade?.errors?.length || 0;
    $('#hp').innerHTML = t.grade ? `<div class="helper"><div><b>${n ? `${n} səhvi birlikdə düzəldək` : 'Cavabını gücləndirək'}</b><p>Köməkçi öz cümləni göstərir, əvvəl özün düzəldirsən, sonra düzgün variantı dinləyib təkrarlayırsan.</p></div><button id="help">Köməkçi ilə başla</button></div>` : '';
    $('#g').innerHTML = t.grade ? `<h2>AI ilə işlə</h2>${gradeHtml(t.grade)}` : `<h2>Qiymətləndirmə</h2><p>AI yazıları dinləyir və hər meyar üzrə bal verir. İnternet yoxdursa, yazı burada qalır, sonra qiymətləndirə bilərsən.</p><button id="ai">AI ilə qiymətləndir</button><div id="msg"></div><h3 style="margin:26px 0 8px">Özünü yoxla</h3><ul><li>Sualı dəqiq cavablandırdım?</li><li>Hər fikrə səbəb və ya nümunə verdim?</li><li>Keçmiş, indiki və şərt cümlələri işlətdim?</li><li>Eyni sözü 3 dəfədən çox demədim?</li><li>Uzun fasilələr harada oldu və niyə?</li></ul>`;
    if (t.grade) aiBox($('#g'), { title: 'Bu cavab haqqında soruş', keep: { key: `s:${t.id}`, title: `Speaking: ${t.title}` }, quick: ['Cavabımı necə uzadım?', 'Daha təbii necə deyərdim?', 'Tələffüzdə nəyə baxım?', '7.5 üçün nə çatmır?'], ctx: () => `IELTS Speaking: ${t.title}. QUESTIONS: ${t.takes.map(x => x.q).join(' | ')}\nTRANSCRIPT: ${t.grade.transcript || ''}\nGRADE: ${JSON.stringify(t.grade.bands)}. ${t.grade.summary}` });
    $('#help')?.addEventListener('click', () => { $('#hp').innerHTML = ''; coachText($('#g'), { errors: t.grade.errors, upgrade: t.grade.upgrade, text: t.grade.transcript || '', close: show, say: x => { hush(); speak(x); } }); });
    $('#ai')?.addEventListener('click', score);
  };
  $('#mod')?.addEventListener('click', () => { hush(); c.model.split('\n').filter(Boolean).forEach(p => speak(p)); });
  $('#smp')?.addEventListener('click', async e => {
    e.target.disabled = true;
    $('#sm').innerHTML = '<p class="mute">Yazılır</p>';
    try { $('#sm').innerHTML = `<div class="essay en">${md(await ai.sample('', c))}</div>`; } catch (x) { $('#sm').innerHTML = `<p class="bad">${esc(x.message)}</p>`; e.target.disabled = false; }
  });
  const score = async e => {
    e.target.disabled = true;
    $('#msg').innerHTML = '<p class="mute">Examiner dinləyir. Bir dəqiqəyə qədər çəkə bilər.</p>';
    try {
      await scoreTalk(t);
      if (el.isConnected) show();
    } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən yoxla.' : x.message)}</p>`; e.target.disabled = false; }
  };
  show();
  return () => { hush(); urls.forEach(u => u && URL.revokeObjectURL(u)); };
}
