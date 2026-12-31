import { $, $$, esc, md, mmss, toast, uid, day, icon, shuffle } from '../util.js';
import { S, save, track, result, files, overall } from '../store.js';
import { part1 as base1, cards as cards1, phrases } from '../../data/speaking.js';
import { part1 as more1, cards as cards2 } from '../../data/speaking2.js';
import { part1 as last1, cards as cards3, discuss } from '../../data/speaking3.js';
import models from '../../data/speaking-models.js';
import short from '../../data/speaking-part1.js';
import talks from '../../data/speaking-discuss.js';
import { modelTalk, modelShort } from './speaking-model.js';
import { more3 } from '../../data/speaking-part3.js';
import { speak, hush, record, wav, base64, dictate } from '../speech.js';
import { gradeHtml, learn } from '../check.js';
import { coachText } from '../coach.js';
import { aiBox } from '../review.js';
import { together, steps } from '../with.js';
import { addToNote } from '../auto.js';
import * as ai from '../ai.js';

const part1 = [...base1, ...more1, ...last1], cards = [...cards1, ...cards2, ...cards3].map(c => (models[c.id] ? { ...c, model: models[c.id] } : c));
/* Part 1 always opens with home, work or studies; two more topics follow, four questions each */
const SHORT = part1.map(([t, q]) => [t, q, short[t].split('\n')]), DEEP = Object.entries(talks).map(([t, x]) => { const l = x.split('\n'); return [t, l.filter((_, i) => i % 2 === 0), l.filter((_, i) => i % 2)]; });
const FRAME = ['Home', 'Studies and work', 'Hometown', 'Work', 'Your neighbourhood'].map(n => part1.findIndex(x => x[0] === n)).filter(i => i >= 0);
const trio = i => { const a = FRAME[i % FRAME.length] === i ? FRAME[(i + 1) % FRAME.length] : FRAME[i % FRAME.length], out = [a, i]; for (let k = i * 7 + 11; out.length < 3; k++) { const x = k % part1.length; if (!out.includes(x) && !FRAME.includes(x)) out.push(x); } return out; };
const first = l => l.flatMap(i => part1[i][1].map((q, k) => ({ q, max: 35, part: 1, topic: part1[i][0], lead: k ? '' : `Let's talk about ${/^(Your|The) /.test(part1[i][0]) ? part1[i][0].replace(/^Your/, 'your').replace(/^The/, 'the') : { Home: 'your home', Hometown: 'your hometown', Work: 'your work', 'Studies and work': 'what you do' }[part1[i][0]] || part1[i][0].toLowerCase()}.` })));
const ROUND = ['Have you talked about this with anyone before?', 'Do you often think about this?', 'Was it easy to choose something to talk about?'];
const long = (c, n) => [{ q: c.t, card: c, max: 120, prep: 60, part: 2 }, { q: ROUND[(parseInt(c.id.replace(/\D/g, ''), 10) || 0) % 3], max: 20, part: 2 }, ...[...c.f, ...more3(c)].slice(0, n).map((q, k) => ({ q, max: 60, part: 3, lead: k ? '' : "We've been talking about this topic, and I'd like to discuss some more general questions with you." }))];
const TABS = { '': 'Part 2 və 3: cue card', p1s: 'Part 1: 12 sual', with: 'AI ilə birlikdə', model: 'Nümunə cavablar', live: 'Canlı söhbət', phrases: 'Danışıq ifadələri', mine: 'Yazıların' };

export default function (el, [a = '', b]) {
  if (a === 'p1') return run(el, part1[+b] && { title: `Part 1: ${trio(+b).map(i => part1[i][0]).join(', ')}`, steps: first(trio(+b)) });
  if (a === 'card') { const c = cards.find(x => x.id === b); return run(el, c && { title: 'Part 2 və Part 3', card: c, steps: long(c, 10) }); }
  if (a === 'with' && b) return pair(el, b);
  if (a === 'model' && b) return /^[pd]\d+$/.test(b) ? modelShort(el, b[0] === 'p' ? SHORT : DEEP, +b.slice(1), b[0] === 'p' ? 1 : 3) : modelTalk(el, cards, b, cue);
  if (a === 'exam') return exam(el, b);
  if (a === 'talk') return talk(el, b);
  if (a === 'live' && b) return live(el, b);
  if (!(a in TABS)) a = '';
  const done = k => S.talks.find(t => t.key === k), row = (h, t, s) => { const d = done(h); return `<li class="${d ? 'done' : ''}"><a class="item" href="#/speaking/${h}"><span class="check"></span><span class="t"><b class="en">${esc(t)}</b>${s ? `<small>${s}</small>` : ''}</span>${d?.grade ? `<span class="score">${Number(d.grade.overall).toFixed(1)}</span>` : ''}</a></li>`; };
  el.innerHTML = `<header class="top"><h1>Speaking</h1><p>${cards.length} cue card, ${part1.length} Part 1 mövzusu. Sual səslənir, sən cavabını yazdırırsan, AI dörd meyar üzrə qiymətləndirir, sonra köməkçi ilə səhvləri düzəldirsən.</p><p class="row"><a class="btn" href="#/speaking/exam">Tam imtahan: 3 hissə, 11-14 dəq</a><a class="btn ghost" href="#/pron">Tələffüz bölməsi</a></p></header>
  <div class="tags">${Object.entries(TABS).map(([k, t]) => `<a class="btn small ${k === a ? '' : 'ghost'}" href="#/speaking${k && `/${k}`}">${t}</a>`).join('')}</div><div id="v"></div>`;
  const v = $('#v'), W = 'style="max-width:860px"';
  if (a === '') {
    v.innerHTML = `<div class="row filters"><label><input type="checkbox" id="un"> Yalnız danışmadıqların</label><label class="grow"><input type="search" id="q" placeholder="Mövzu axtar: person, place, journey" aria-label="Mövzu axtar"></label><button class="ghost small" id="rnd">Təsadüfi kart</button></div><ul class="list" ${W}></ul>`;
    const pick = () => { const q = $('#q').value.toLowerCase().trim(); return cards.filter(c => (!$('#un').checked || !done(`card/${c.id}`)) && (!q || `${c.t} ${c.p.join(' ')}`.toLowerCase().includes(q))); };
    const draw = () => { $('.list', v).innerHTML = pick().map(c => row(`card/${c.id}`, c.t, c.model ? '2 dəqiqə + 10 Part 3 sualı, nümunə cavab var' : `2 dəqiqə + 10 Part 3 sualı`)).join('') || '<li class="mute" style="padding:12px 0">Uyğun kart yoxdur.</li>'; };
    $('#un').onchange = $('#q').oninput = draw;
    $('#rnd').onclick = () => { const l = pick(); if (l.length) location.hash = `#/speaking/card/${shuffle(l)[0].id}`; };
    draw();
  }
  if (a === 'p1s') v.innerHTML = `<p style="max-width:70ch">İmtahandakı kimi: 3 mövzu, 12 sual, 4-5 dəqiqə. Hər suala 2-3 cümlə ilə cavab ver: cavab, səbəb, nümunə.</p><ul class="list" ${W}>${part1.map(([t], i) => row(`p1/${i}`, t, `12 sual: ${trio(i).map(x => part1[x][0]).join(', ')}`)).join('')}</ul>`;
  if (a === 'with') v.innerHTML = `<p style="max-width:70ch">Cavabı AI ilə addım-addım qurursan: bir fikir deyirsən, AI dinləyir, səhvini və balını deyir, 7.5+ variantını göstərir, sonra növbəti addıma keçirsiniz. Sonda hazır cavabı 2 dəqiqə ərzində özün danışırsan.</p><div class="grid2"><section class="blk"><h2>Cue card və Part 3</h2><ul class="list">${cards.map(c => `<li><a class="item" href="#/speaking/with/${c.id}"><span class="t"><b class="en">${esc(c.t)}</b></span></a></li>`).join('')}</ul></section><section class="blk"><h2>Part 1</h2><ul class="list">${part1.map(([t], i) => `<li><a class="item" href="#/speaking/with/p${i}"><span class="t"><b class="en">${esc(t)}</b></span></a></li>`).join('')}</ul></section></div>`;
  if (a === 'model') v.innerHTML = `<p style="max-width:70ch">Band 8 səviyyəsində cavablar. Əzbərləmə: examiner əzbər cavabı tanıyır və bal düşür. Quruluşa və işarələnmiş ifadələrə bax, sonra eyni sualı öz hekayənlə danış.</p><section class="blk"><h2>Part 1: qısa cavablar</h2><div class="tags">${part1.map(([t], i) => `<a class="btn ghost small en" href="#/speaking/model/p${i}">${esc(t)}</a>`).join('')}</div></section><section class="blk"><h2>Part 3: müzakirə</h2><div class="tags">${DEEP.map(([t], i) => `<a class="btn ghost small en" href="#/speaking/model/d${i}">${esc(t)}</a>`).join('')}</div></section><section class="blk"><h2>Part 2: 2 dəqiqəlik danışıq</h2><ul class="list" ${W}>${cards.filter(c => c.model).map(c => `<li><a class="item" href="#/speaking/model/${c.id}"><span class="t"><b class="en">${esc(c.t)}</b></span></a></li>`).join('')}</ul></section>`;
  if (a === 'live') v.innerHTML = `<p style="max-width:70ch">Examiner səninlə danışır: cavabını dinləyir, ona uyğun növbəti sualı verir. Sən susanda özü başa düşür. Hər cavabdan sonra bir düzəliş görürsən, sonda ümumi bal alırsan. İnternet və Gemini açarı lazımdır.</p><div class="grid2"><section class="blk"><h2>Part 1 üslubu: şəxsi suallar</h2><div class="tags">${part1.map(([t], i) => `<a class="btn ghost small en" href="#/speaking/live/1-${i}">${esc(t)}</a>`).join('')}</div></section><section class="blk"><h2>Part 3 üslubu: müzakirə</h2><div class="tags">${DISCUSS.map(([t], i) => `<a class="btn ghost small en" href="#/speaking/live/3-${i}">${esc(t)}</a>`).join('')}</div></section></div>`;
  if (a === 'phrases') v.innerHTML = `<div ${W}>${phrases.map(([t, l]) => `<details open><summary>${esc(t)}</summary><ul class="en">${l.map(x => `<li>${esc(x)} <button class="link" data-say="${esc(x)}" aria-label="Səsləndir">${icon('sound')}</button></li>`).join('')}</ul></details>`).join('')}<p><a class="btn ghost" href="#/phrases">İdiom və söz birləşmələri</a></p></div>`;
  if (a === 'mine') v.innerHTML = S.talks.length ? `<ul class="list" ${W}>${S.talks.map(t => `<li><a class="item" href="#/speaking/talk/${t.id}"><span class="t"><b class="en">${esc(t.title)}</b><small>${t.date}</small></span><span class="score">${t.grade ? Number(t.grade.overall).toFixed(1) : ''}</span></a></li>`).join('')}</ul>` : '<p>Hələ yazı yoxdur. Bir cue card seç və danış.</p>';
  $$('[data-say]', el).forEach(x => (x.onclick = () => { hush(); speak(x.dataset.say.replace(/\.\.\./g, '')); }));
  return hush;
}
const DISCUSS = [['Education', 'How has education in your country changed since your parents were at school?'], ['Technology', 'Do you think people depend too much on technology these days?'], ['Work', 'What makes people satisfied with their jobs?'], ['Cities', 'Why do so many people move from villages to big cities?'], ['Environment', 'Who should do more to protect the environment, individuals or governments?'], ['Culture', 'Is it important for countries to keep their traditions?'], ['Travel', 'How does travelling change the way people think?'], ['Health', 'Why do people find it difficult to live a healthy life?'], ['Media', 'Can we trust the news that we read online?'], ['Family', 'How are families today different from families in the past?'], ['Money', 'Should children learn how to manage money at school?'], ['Success', 'How do people in your country usually define success?'], ...discuss];

/* live conversation: record, stop on silence, let the model answer, speak, repeat */
async function live(el, id) {
  const [part, k] = id.split('-').map(Number), T = part === 3 ? DISCUSS[k] : part1[k] && [part1[k][0], part1[k][1][0]], N = part === 3 ? 8 : 12, sets = part === 1 && T ? [k, ...trio(k).filter(x => x !== k)].map(x => part1[x]) : null;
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
  const answer = async (blob, s, heard = '') => {
    if (busy) return;
    busy = true;
    st('Examiner düşünür');
    $('#ctl').innerHTML = '';
    const me = bubble('me', 'Səsin göndərilir');
    try {
      heard ||= await ai.transcribe(await base64(await wav(blob, 16000)));
      if (dead) return;
      if (!heard) {
        me.innerHTML = '<span class="mute">Səs aydın eşidilmədi</span>';
        busy = false;
        await ask(`Sorry, I didn't catch that. ${q}`);
        return dead ? undefined : listen();
      }
      me.innerHTML = `<p class="en">${esc(heard)}</p>`;
      const j = await ai.converse(q, heard, hist, { topic: sets ? sets[Math.floor(takes.length / 4)][0] : T[0], part, left: N - takes.length, change: sets && takes.length % 4 === 3 && sets[(takes.length + 1) / 4] });
      if (dead) return;
      if (!j?.say) throw new SyntaxError('say');
      me.innerHTML = `<p class="en">${esc(heard)}</p>${j.wrong && j.right ? `<p class="fixline"><del class="en">${esc(j.wrong)}</del> <ins class="en">${esc(j.right)}</ins><br><small>${esc(j.why || '')}</small></p>` : ''}${j.better ? `<p class="fixline"><small>Daha təbii: <b class="en">${esc(j.better)}</b></small></p>` : ''}`;
      takes.push({ q, part, blob, s });
      hist.push({ role: 'user', parts: [{ text: `Question: ${q}\nStudent: ${heard}` }] }, { role: 'model', parts: [{ text: JSON.stringify({ say: j.say }) }] });
      busy = false;
      q = j.say;
      await ask(q);
      if (dead) return;
      takes.length >= N ? end() : listen();
    } catch (x) {
      busy = false;
      me.innerHTML = `<span class="bad">${esc(x instanceof SyntaxError ? 'Cavab natamam gəldi.' : x.message)}</span>`;
      $('#ctl').innerHTML = `<button id="re">Bu cavabı yenidən göndər</button>${takes.length ? '<button class="ghost" id="fin">Söhbəti bitir</button>' : ''}`;
      $('#re').onclick = () => { me.remove(); answer(blob, s, heard); };
      $('#fin')?.addEventListener('click', end);
    }
  };
  const ask = async t => { st('Examiner danışır'); bubble('bot', `<p class="en">${esc(t)}</p>`); await speak(t); };
  const end = () => { if (dead) return; if (!takes.length) { location.hash = '#/speaking/live'; return; } dead = true; keepTalk({ key: `live/${id}`, title: `Live: ${T[0]}` }, takes); };
  $('#ctl').innerHTML = '<button id="go">Söhbətə başla</button>';
  st(`${N} cavablıq söhbət, ${sets ? `3 mövzu: ${sets.map(x => x[0]).join(', ')}` : 'dərin müzakirə'}, 5-6 dəqiqə. Qulaqcıq taxsan, səs daha təmiz olur.`);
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
  const a = shuffle(FRAME)[0], rest = shuffle(part1.map((_, i) => i).filter(i => !FRAME.includes(i))).slice(0, 2), c = shuffle(cards)[0], l = [...first([a, ...rest]), ...long(c, 8)];
  l[0].lead = `Good afternoon. My name is Helen Carter and I'm your examiner today. In this first part, I'd like to ask you some questions about yourself. ${l[0].lead}`;
  return run(el, { title: 'Speaking: tam imtahan', full: true, mock, steps: l });
}
/* a cue card or a Part 1 topic built with the tutor, one idea at a time */
function pair(el, id) {
  const k = /^p\d+$/.test(id) ? +id.slice(1) : -1, T = part1[k], c = cards.find(x => x.id === id);
  if (!T && !c) throw new Error('Belə mövzu yoxdur.');
  const key = `v:${id}`, title = T ? T[0] : c.t;
  const say = q => ['Part 3', 'Fikrini de, səbəbini və bir nümunə ver.', '3-4 cümlə: fikir, "because", "for example", müqayisə və ya gələcək. Ümumi danış, özündən yox.', ["I'd say that ...", 'It depends on ...', 'One reason might be that ...'], q];
  const list = T ? T[1].map((q, i) => [`Part 1, sual ${i + 1}`, 'Suala birbaşa cavab ver və bir səbəb əlavə et.', '2-3 cümlə. "Yes" ilə kifayətlənmə: cavab, səbəb, kiçik nümunə.', ['Yes, definitely, because ...', "Not really. I'd rather ...", 'It depends, but usually ...'], q])
    : [['Part 2, giriş', 'Nə haqqında danışacağını bir-iki cümlə ilə de.', 'Kartdakı cümləni təkrarlama. Maraqlı bir detal ilə başla.', ["I'd like to talk about ...", 'The first thing that comes to mind is ...']],
      ...c.p.map((x, i) => [`Part 2, bənd ${i + 1}`, 'Bu bənd üçün 3-4 cümlə de.', /^and|explain|why|how you fe/i.test(x) ? 'Ən uzun hissə budur: hissini, səbəbini və nəticəsini izah et.' : 'Detal ver: nə vaxt, harada, kiminlə, nə gördün, nə hiss etdin.', i === c.p.length - 1 ? ['The main reason is that ...', 'What I liked most was ...'] : ['If I remember correctly, ...', 'At that time, I was ...'], x]),
      ['Part 2, son', 'Bir cümlə ilə yekunlaşdır.', 'Bu gün üçün mənası nədir? Yenə edərdinmi?', ['Looking back, ...', "So that's why ..."]], ...c.f.map(say)];
  return together(el, {
    key, title: T ? `Birlikdə: ${title}` : 'Cavabı AI ilə birlikdə qur', lead: 'Mikrofonla bir fikir de. AI dinləyir, düzəldir, daha yüksək bal üçün nəyi dəyişməli olduğunu deyir, sonra növbəti addım.', back: '#/speaking/with', input: 'voice',
    note: `Speaking: birlikdə qurduğumuz, ${title}`, steps: steps(list), about: `IELTS Speaking. ${T ? `Part 1 topic: ${title}` : `Part 2 cue card: ${c.t}. Points: ${c.p.join('; ')}. Then Part 3 questions.`}`,
    left: T ? `<div class="prompt en">${T[1].map(esc).join('<br>')}</div>` : cue(c),
    finish: [[T ? 'İndi 12 sualla məşq et' : 'İndi özüm 2 dəqiqə danışım', () => { location.hash = T ? `#/speaking/p1/${k}` : `#/speaking/card/${id}`; }], ['Cavabı qeyd dəftərinə yaz', x => { addToNote(`${key}:t`, `Speaking cavabım: ${title}`, x); toast('Qeyd dəftərinə yazıldı'); }]]
  });
}

function run(el, cfg) {
  if (!cfg) throw new Error('Belə mövzu yoxdur.');
  const key = location.hash.replace('#/speaking/', ''), takes = [], LIMIT = { 1: 330, 3: 360 }, began = {}, total = p => cfg.steps.filter(x => x.part === p).length;
  let i = 0, rec = null, tick = 0, dead = false, told = false, notes = '';
  el.innerHTML = `<header class="top"><h1>${esc(cfg.title)}</h1><p id="st"></p></header><div class="prog"><i></i></div><div id="q"></div><div class="row" id="ctl"></div><div id="after"></div>`;
  const clear = () => { clearInterval(tick); tick = 0; };
  const count = (n, id, f) => { let k = n; const p = () => { const x = $(id, el); if (x) x.textContent = mmss(k); }; p(); clear(); tick = setInterval(() => { k--; p(); if (k <= 0) { clear(); f(); } }, 1000); };
  async function begin() {
    if (rec || dead) return;
    clear();
    hush();
    const s = cfg.steps[i], main = !!s.card;
    let heard = 0, quiet = 0, go = 0;
    /* in the full test the examiner goes on when the answer is over */
    const level = x => { const b = $('.level i', el); if (b) b.style.width = `${Math.min(100, x * 700)}%`; if (x > 0.015) { heard++; quiet = 0; } else quiet++; if (cfg.full && !main && heard > 15 && quiet > 45) stop(); };
    try { rec = await record({ onLevel: level }); } catch { $('#ctl').innerHTML = '<p class="bad">Mikrofona icazə yoxdur. Brauzerin ünvan sətrindən icazə ver və yenidən yoxla.</p><button id="re">Yenidən yoxla</button>'; $('#re').onclick = begin; return; }
    if (dead) { rec.stop(); return; }
    const t0 = Date.now();
    $('#ctl').innerHTML = `<button class="rec" id="stop">Cavabı bitir</button><span class="timer" id="rt"></span><span class="level"><i></i></span><span class="mute">yazılır</span>${main ? '<p id="nudge" class="full" aria-live="polite">Examiner səni 2 dəqiqədə dayandıracaq. O vaxta qədər danış.</p>' : ''}${main && notes ? `<p class="full mute" style="white-space:pre-wrap">${esc(notes)}</p>` : ''}`;
    async function stop() { if (!rec || go) return; go = 1; clear(); clearInterval(lead); const r = rec; rec = null; const blob = await r.stop(); takes.push({ q: s.q, part: s.part, blob, s: Math.round((Date.now() - t0) / 1000) }); ++i < cfg.steps.length ? step() : end(); }
    const pts = main ? $$('.cue li', el) : [];
    const lead = main ? setInterval(() => { const t = (Date.now() - t0) / 1000; if (!cfg.full) pts.forEach((p, k) => p.classList.toggle('now', k === Math.min(pts.length - 1, Math.floor(t / (110 / pts.length))))); if (t > 60 && t < 62) $('#nudge').textContent = 'Yarısı keçdi. Növbəti bəndə keç.'; }, 1000) : 0;
    $('#stop').onclick = () => {
      const left = 120 - Math.round((Date.now() - t0) / 1000);
      if (!main || left < 20 || told) return stop();
      told = true;
      $('#nudge').innerHTML = `<b>Hələ ${left} saniyə var, dayanma.</b> Bunlardan birini de: necə hiss etdin, niyə vacib idi, başqa nə baş verə bilərdi, indi nə düşünürsən. Bitirmək üçün düyməni bir də bas.`;
    };
    count(s.max, '#rt', stop);
  }
  async function step() {
    if (dead) return;
    /* the examiner moves on when the time of a part is over */
    while (cfg.full && cfg.steps[i] && began[cfg.steps[i].part] && LIMIT[cfg.steps[i].part] && Date.now() - began[cfg.steps[i].part] > LIMIT[cfg.steps[i].part] * 1000) i++;
    const s = cfg.steps[i];
    if (!s) return end();
    began[s.part] ||= Date.now();
    told = false; notes = '';
    $('.prog i', el).style.width = `${i / cfg.steps.length * 100}%`;
    $('#st').textContent = s.card ? 'Part 2: 1 dəqiqə hazırlıq, 2 dəqiqə danışıq' : `Part ${s.part}${s.topic ? `, ${s.topic}` : ''}: sual ${cfg.steps.slice(0, i + 1).filter(x => x.part === s.part).length} / ${total(s.part)}`;
    $('#q').innerHTML = s.card ? cue(s.card) : `<div class="flash"><div class="w en" style="font-size:25px">${esc(s.q)}</div></div>`;
    $('#ctl').innerHTML = `<button id="go">${s.prep ? 'Hazırlığa başla' : 'Cavab ver'}</button><button class="ghost" id="say">Sualı oxut</button>${cfg.full ? '' : `<button class="link" id="skip">Keç</button>${takes.length ? '<button class="link" id="fin">Burada bitir</button>' : ''}`}`;
    $('#say').onclick = () => { hush(); speak(s.q); };
    $('#fin')?.addEventListener('click', () => { hush(); end(); });
    $('#skip')?.addEventListener('click', () => { hush(); ++i < cfg.steps.length ? step() : takes.length ? end() : (location.hash = '#/speaking'); });
    $('#go').onclick = s.prep ? () => {
      hush();
      $('#ctl').innerHTML = `<span class="timer" id="rt"></span><span>Qeyd götür: hər bənd üçün 2-3 söz.</span><button id="now">Hazıram, danışıram</button><textarea id="pn" rows="4" aria-label="Hazırlıq qeydi"></textarea>`;
      $('#pn').oninput = e => { notes = e.target.value; };
      $('#now').onclick = begin;
      count(s.prep, '#rt', begin);
    } : begin;
    if (i || cfg.full) await speak(s.card ? `Now, I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you have one minute to think about what you are going to say. ${s.q}.` : `${s.lead ? `${s.lead} ` : ''}${s.q}`);
    if (cfg.full && !dead && cfg.steps[i] === s) s.prep ? $('#go')?.click() : begin();
  }
  async function end() {
    if (!takes.length) { location.hash = '#/speaking'; return; }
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
  let room = 6.7e6 / rate;
  const order = t.takes.map((_, k) => k).sort((a, b) => (t.takes[a].part === 1) - (t.takes[b].part === 1)), use = new Set(order.filter(k => (room -= t.takes[k].s) > 0));
  for (let k = 0; k < t.takes.length; k++) if (blobs[k] && use.has(k)) parts.push({ text: `Part ${t.takes[k].part}. Question: ${t.takes[k].q}` }, { inlineData: { mimeType: 'audio/wav', data: await base64(await wav(blobs[k], rate)) } });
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
  el.innerHTML = `<header class="top"><h1 class="en">${esc(t.title)}</h1><p>${t.date}, cəmi ${mmss(secs)} danışmısan</p></header><div class="work"><div><ul class="list">${t.takes.map((x, k) => `<li style="padding:12px 4px"><b class="en">${esc(x.q)}</b><br><small class="mute">${mmss(x.s)}${x.part === 2 && x.s < 105 && x.q === t.title ? `, 2:00-a ${mmss(120 - x.s)} qalıb: imtahanda examiner dayandırana qədər danış` : x.part === 1 && x.s < 12 ? ', cavab qısadır: səbəb və nümunə əlavə et' : ''}</small>${urls[k] ? `<audio controls src="${urls[k]}" style="width:100%;margin-top:6px"></audio>` : '<p class="mute">Səs bu cihazda yoxdur</p>'}</li>`).join('')}</ul>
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
