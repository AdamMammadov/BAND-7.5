import { $, $$, esc, md, day, mmss, words, shuffle, toast, ask, uid } from '../util.js';
import { S, save, flush, overall, track, result } from '../store.js';
import { tests } from '../tests.js';
import { tasks, taskBy, KIND } from '../writing-bank.js';
import { chart } from '../charts.js';
import { learn } from '../check.js';
import { grade } from './writing.js';
import { scoreTalk } from './speaking.js';
import * as ai from '../ai.js';

const SEC = { listening: ['Listening', '4 hissə, 40 sual', 33], reading: ['Reading', '3 mətn, 40 sual', 60], writing: ['Writing', 'Task 1 və Task 2', 60], speaking: ['Speaking', 'Part 1, 2 və 3', 14] };
const ALL = Object.keys(SEC);
const url = (m, k) => ({ listening: `#/test/${m.l}/exam/mock`, reading: `#/test/${m.r}/exam/mock`, writing: '#/mock/writing', speaking: '#/speaking/exam/mock' })[k];
const again = () => dispatchEvent(new HashChangeEvent('hashchange'));
let score = false;

export default async function (el, [sub]) {
  const m = S.mock;
  if (!m) return start(el);
  m.on ||= ALL;
  if (sub === 'writing' && !m.w2) return writing(el, m);
  return m.on.every(k => done(m, k)) ? report(el, m) : between(el, m);
}
const done = (m, k) => (k === 'writing' ? !!m.w2 : k === 'speaking' ? !!m.talk : m.res[k] !== undefined);
const found = m => { const [e1, e2] = [m.w1, m.w2].map(i => S.essays.find(x => x.id === i)), tk = S.talks.find(x => x.id === m.talk); if (e1?.grade && e2?.grade) m.res.writing = Math.round((+e1.grade.overall + 2 * e2.grade.overall) / 3 * 2) / 2; if (tk?.grade) m.res.speaking = +tk.grade.overall; return { e1, e2, tk }; };
const strip = m => `<ol class="secs">${ALL.map((k, i) => { const on = m.on.includes(k), d = done(m, k); return `<li class="${!on ? 'off' : d ? 'done' : m.on.find(x => !done(m, x)) === k ? 'now' : ''}"><span class="no">${i + 1}</span><b>${SEC[k][0]}</b><small>${!on ? 'seçilməyib' : m.res[k] !== undefined && (d || m.res[k]) ? `band ${Number(m.res[k]).toFixed(1)}` : d ? 'bitdi' : `${SEC[k][2]} dəqiqə`}</small></li>`; }).join('')}</ol>`;

async function start(el) {
  const full = (await tests()).filter(t => t.kind === 'full'), past = S.hist.filter(h => h.skill === 'mock'), W = await tasks();
  const opts = k => { const l = full.filter(t => t.skill === k), some = t => t.parts.filter((_, i) => S.seen[`${t.id}:${i}`]).length, un = l.find(t => !some(t)) || l[0]; return l.map(t => { const n = some(t); return `<option value="${t.id}" ${t === un ? 'selected' : ''}>${+t.id.slice(1)}. ${t.hard ? 'Çətin: ' : ''}${esc(t.title)}${n === t.parts.length ? ' (həll olunub)' : n ? ' (başlanıb)' : ''}</option>`; }).join(''); };
  el.innerHTML = `<header class="top"><h1>Tam imtahan</h1><p>Dörd bölmə ardıcıl gedir: Listening, Reading, Writing, Speaking. Bir bölmə bitəndə növbəti özü açılır, sonda ümumi bal və təhlil çıxır. Vaxtın azdırsa, yalnız istədiyin bölmələri seç.</p></header>
  <form id="f"><div class="pickers">${ALL.map((k, i) => `<div class="pick"><label class="hd"><input type="checkbox" name="${k}" checked><b>${i + 1}. ${SEC[k][0]}</b></label><p class="mute">${SEC[k][1]}, ${k === 'speaking' ? '11-14' : SEC[k][2]} dəqiqə</p>${k === 'listening' || k === 'reading' ? `<label class="f"><span>Test</span><select id="${k[0]}">${opts(k)}</select></label>` : k === 'writing' ? '<p>Task 1 qrafik və Task 2 esse, yazmadığın mövzulardan. İki tapşırıq arasında keçə bilirsən.</p>' : '<p>Examiner sualı səslə verir, cavabın yazılır. Mikrofon lazımdır.</p>'}</div>`).join('')}</div>
  <p class="row"><button id="go"></button><span class="mute" id="sm"></span></p></form>
  <details style="max-width:760px"><summary>Əsl imtahan kimi olsun</summary><ul><li>Qulaqcıq tax, telefonu kənara qoy, vərəq və qələm götür.</li><li>Listening səsi yalnız bir dəfə gedir, sonda yoxlamağa 2 dəqiqə var.</li><li>İmtahan vaxtı tərcümə və lüğət bağlıdır.</li><li>Bölmələr arasında fasilə yoxdur. Məcbur olsan, yarımçıq saxlayıb sonra davam edə bilərsən.</li></ul></details>
  ${past.length ? `<section class="blk" style="margin-top:36px;max-width:760px"><h2>Əvvəlki imtahanlar</h2><table><tr><th>Tarix</th><th>L</th><th>R</th><th>W</th><th>S</th><th>Ümumi</th></tr>${past.slice(-12).reverse().map(h => `<tr><td>${h.date}</td>${h.parts.map(p => `<td>${p ? p.toFixed(1) : ''}</td>`).join('')}<td><b>${h.band ? h.band.toFixed(1) : ''}</b></td></tr>`).join('')}</table></section>` : ''}`;
  const on = () => ALL.filter(k => $(`[name=${k}]`, el).checked);
  const paint = () => { const o = on(), t = o.reduce((s, k) => s + SEC[k][2], 0); $('#go').textContent = o.length === 4 ? 'Tam imtahana başla' : `Seçilənlərə başla (${o.length})`; $('#go').disabled = !o.length; $('#sm').textContent = o.length ? `${o.map(k => SEC[k][0]).join(', ')}. Təxminən ${t >= 60 ? `${Math.floor(t / 60)} saat ${t % 60 ? `${t % 60} dəqiqə` : ''}` : `${t} dəqiqə`}.` : 'Ən azı bir bölmə seç.'; $$('.pick', el).forEach((p, i) => p.classList.toggle('off', !o.includes(ALL[i]))); };
  $$('[type=checkbox]', el).forEach(c => (c.onchange = paint));
  paint();
  $('#f').onsubmit = e => {
    e.preventDefault();
    const un = a => a.filter(t => !S.essays.some(x => x.task === t.id)), p = a => shuffle(un(a).length ? un(a) : a)[0].id;
    S.mock = { l: $('#l').value, r: $('#r').value, t1: p(W.filter(t => t.n === 1)), t2: p(W.filter(t => t.n === 2)), on: on(), res: {}, at: day() };
    ['l', 'r'].forEach(k => { delete S.draft[`${S.mock[k]}:exam`]; delete S.done[`${S.mock[k]}:exam`]; });
    save();
    location.hash = url(S.mock, S.mock.on[0]);
  };
}

function between(el, m) {
  found(m);
  const next = m.on.find(k => !done(m, k)), first = m.on.indexOf(next) === 0, go = m.go;
  m.go = false;
  save();
  el.innerHTML = `<header class="top"><h1>${first ? 'Tam imtahan' : `Növbəti bölmə: ${SEC[next][0]}`}</h1><p>${SEC[next][1]}, ${next === 'speaking' ? '11-14' : SEC[next][2]} dəqiqə.${go ? ' <span id="cd"></span>' : ''}</p></header>${strip(m)}<p class="row"><a class="btn" id="nx" href="${url(m, next)}">${first ? 'Başla' : `${SEC[next][0]} bölməsinə keç`}</a>${go ? '<button class="ghost" id="ps">Fasilə ver</button>' : ''}<button class="link" id="skip">Bu bölməni burax</button><button class="link" id="end">İmtahanı bağla</button></p>`;
  let n = 20, t = 0;
  const cd = () => { const c = $('#cd', el); if (c) c.textContent = `${n} saniyəyə başlayır.`; };
  if (go) { cd(); t = setInterval(() => { n--; cd(); if (n <= 0) { clearInterval(t); location.hash = url(m, next); } }, 1000); $('#ps').onclick = e => { clearInterval(t); $('#cd').textContent = 'Fasilədəsən. Hazır olanda keç.'; e.target.remove(); }; }
  $('#skip').onclick = async () => { clearInterval(t); if (m.on.length === 1) return close(m); if (await ask(`${SEC[next][0]} buraxılsın? Ümumi bal onsuz hesablanmayacaq.`, 'Burax', 'Qalsın')) { m.on = m.on.filter(k => k !== next); save(); again(); } };
  $('#end').onclick = async () => { clearInterval(t); if (await ask('İmtahan bağlansın? Bitirdiyin bölmələrin nəticəsi saxlanır.', 'Bağla', 'Davam et')) close(m); };
  return () => clearInterval(t);
}
function close(m) {
  const p = ALL.map(k => m.res[k]);
  if (p.some(x => x !== undefined)) { S.hist.push({ skill: 'mock', band: p.every(x => x !== undefined) ? overall(p) : null, parts: p.map(x => x ?? null), date: day(), at: Date.now() }); track('mock'); }
  S.mock = null;
  save();
  if (location.hash === '#/mock') again(); else location.hash = '#/mock';
}

/* both tasks on one clock, as on the exam computer */
async function writing(el, m) {
  const T = [await taskBy(m.t1), await taskBy(m.t2)], d = (m.w ||= { a: ['', ''], left: 3600, i: 0 }), min = [150, 250];
  el.classList.add('wide', 'testing');
  document.body.classList.add('exam-on', 'locked');
  el.innerHTML = `<div class="exambar"><a class="btn ghost small" href="#/mock">Çıx</a><h1 class="en">Writing</h1><span class="timer" role="timer"></span><button id="fin">Writing-i bitir</button></div><div class="tags">${[1, 2].map((n, i) => `<button data-t="${i}">Part ${n} <small></small></button>`).join('')}</div><div class="work"><div id="pr"></div><div><textarea id="tx" class="en" spellcheck="false" aria-label="Cavabın"></textarea><p id="cnt"></p></div></div>`;
  const tm = $('.timer', el), ta = $('#tx');
  const paint = () => { tm.textContent = mmss(d.left); tm.classList.toggle('low', d.left < 300); const n = words(d.a[d.i]); $('#cnt').innerHTML = `<b class="score">${n}</b> söz${n < min[d.i] ? `, minimuma ${min[d.i] - n} qalıb` : ''}`; $$('[data-t]', el).forEach((b, i) => { b.setAttribute('aria-pressed', i === d.i); $('small', b).textContent = `${words(d.a[i])} söz`; }); };
  const show = i => { d.i = i; const t = T[i]; $('#pr').innerHTML = `<p class="mute">You should spend about ${i ? 40 : 20} minutes on this task. Write at least ${min[i]} words.</p><div class="prompt en">${esc(t.q)}</div>${i ? '' : chart(t)}`; ta.value = d.a[i]; paint(); ta.focus({ preventScroll: true }); };
  $$('[data-t]', el).forEach(b => (b.onclick = () => show(+b.dataset.t)));
  ta.oninput = () => { d.a[d.i] = ta.value; paint(); save(); };
  const fin = async force => {
    const few = [0, 1].filter(i => words(d.a[i]) < min[i]);
    if (!force && few.length && !await ask(`${few.map(i => `Part ${i + 1}: ${words(d.a[i])} söz, minimum ${min[i]}`).join('. ')}. Yenə də bitirək?`, 'Bitir', 'Davam et')) return;
    clearInterval(tick);
    T.forEach((t, i) => { const e = { id: uid(), task: t.id, n: t.n, q: t.q, text: d.a[i], date: day(), used: Math.round((3600 - d.left) / 3 * (i + 1)), grade: null }; S.essays.unshift(e); m[i ? 'w2' : 'w1'] = e.id; track('writing'); });
    S.essays = S.essays.slice(0, 150);
    delete m.w;
    m.go = true;
    await flush();
    location.hash = '#/mock';
  };
  const tick = setInterval(() => { d.left--; if (d.left === 1200 || d.left === 300) toast(`${d.left / 60} dəqiqə qalıb`); if (d.left % 5 === 0) save(); paint(); if (d.left <= 0) { toast('Vaxt bitdi'); fin(true); } }, 1000);
  $('#fin').onclick = () => fin();
  show(d.i);
  return () => { clearInterval(tick); document.body.classList.remove('exam-on', 'locked'); save(); };
}

function report(el, m) {
  const { e1, e2, tk } = found(m), p = ALL.map(k => m.res[k]), full = p.every(x => x !== undefined), wait = [e1 && !e1.grade && 'Writing Task 1', e2 && !e2.grade && 'Writing Task 2', tk && !tk.grade && 'Speaking'].filter(Boolean);
  save();
  const R = k => S.done[`${m[k]}:exam`], cell = (h, t, s) => `<li><a class="item" href="${h}"><span class="t"><b>${t}</b><small>${s}</small></span><span class="mute">Səhvləri işlə</span></a></li>`, low = ALL.filter(k => m.res[k] !== undefined).sort((a, b) => m.res[a] - m.res[b])[0];
  el.innerHTML = `<header class="top"><h1>${full ? `Ümumi bal: ${overall(p).toFixed(1)}` : 'İmtahan bitdi'}</h1><p>${wait.length ? `${wait.join(', ')} hələ qiymətlənməyib. AI qiymətini al, ${m.on.length === 4 ? 'ümumi bal hesablansın' : 'nəticə tamamlansın'}.` : full ? `Hədəf ${S.set.target}. ${overall(p) >= S.set.target ? 'Hədəfdəsən, indi sabit saxla.' : `Hədəfə ${(S.set.target - overall(p)).toFixed(1)} qalıb. Ən tez artım üçün ${SEC[low][0]} bölməsinə üstünlük ver.`}` : 'Dörd bölmənin hamısı olanda ümumi bal hesablanır.'}</p></header>${strip(m)}
  ${wait.length ? `<p class="row"><button id="gr" ${score ? 'disabled' : ''}>AI ilə hamısını qiymətləndir</button></p>` : ''}<div id="msg" aria-live="polite"></div>
  <div class="grid2"><section class="blk"><h2>Bölmə-bölmə səhvlərini işlə</h2><ul class="list">${R('l') && m.on.includes('listening') ? cell(`#/test/${m.l}/exam`, 'Listening', 'Hər cavabın səsdəki yeri, səbəbi, AI ilə izah') : ''}${R('r') && m.on.includes('reading') ? cell(`#/test/${m.r}/exam`, 'Reading', 'Hər cavabın mətndəki yeri, səbəbi, AI ilə izah') : ''}${e1 ? cell(`#/writing/essay/${e1.id}`, 'Writing Task 1', e1.grade ? `band ${Number(e1.grade.overall).toFixed(1)}, ${e1.grade.errors?.length || 0} səhv` : `${words(e1.text)} söz, qiymətlənməyib`) : ''}${e2 ? cell(`#/writing/essay/${e2.id}`, 'Writing Task 2', e2.grade ? `band ${Number(e2.grade.overall).toFixed(1)}, ${e2.grade.errors?.length || 0} səhv` : `${words(e2.text)} söz, qiymətlənməyib`) : ''}${tk ? cell(`#/speaking/talk/${tk.id}`, 'Speaking', tk.grade ? `band ${Number(tk.grade.overall).toFixed(1)}` : 'səs yazısı saxlanıb, qiymətlənməyib') : ''}</ul></section>
  <section class="blk"><h2>AI yekun təhlili</h2><div id="an">${m.ai ? `<div class="answer">${md(m.ai)}</div>` : '<p>Dörd bölmənin nəticəsinə baxıb 7 günlük plan qurur.</p>'}</div>${m.ai ? '' : '<p><button class="ghost" id="ai">Təhlil və plan al</button></p>'}</section></div><p style="margin-top:20px"><button class="${wait.length ? 'ghost' : ''}" id="end">Nəticəni saxla və bağla</button></p>`;
  const msg = $('#msg');
  $('#gr')?.addEventListener('click', async e => {
    e.target.disabled = score = true;
    const bad = [];
    for (const [x, name] of [[e1, 'Writing Task 1'], [e2, 'Writing Task 2'], [tk, 'Speaking']]) {
      if (!x || x.grade) continue;
      if (msg.isConnected) msg.innerHTML = `<p class="mute">${name} qiymətləndirilir</p>`;
      try {
        if (x === tk) await scoreTalk(tk);
        else if (words(x.text) < 20) x.grade = { bands: { task: 1, coherence: 1, lexical: 1, grammar: 1 }, overall: 1, summary: 'Cavab yazılmayıb, ona görə band 1 verildi.', errors: [] };
        else { const t = await taskBy(x.task); x.grade = await grade(x.q + (t?.n === 1 ? `\nDATA: ${JSON.stringify(t.data)}` : ''), x.text, x.n); result('writing', Number(x.grade.overall), { id: x.task, full: true }); learn(x.grade, 'writing', `w:${x.task}`); }
        save();
      } catch (er) { bad.push(`${name}: ${er instanceof SyntaxError ? 'AI cavabı natamam gəldi' : er.message}`); }
    }
    score = false;
    if (location.hash !== '#/mock') return;
    report(el, m);
    if (bad.length) $('#msg').innerHTML = `<p class="bad">${bad.map(esc).join('<br>')}</p><p class="mute">Cavabların yerindədir, sonra yenidən yoxla.</p>`;
  });
  $('#ai')?.addEventListener('click', async e => {
    e.target.disabled = true;
    $('#an').innerHTML = '<p class="mute">Təhlil hazırlanır</p>';
    const types = Object.entries(S.stats).filter(([, s]) => s.n > 3).map(([k, s]) => `${k} ${Math.round(s.last.reduce((a, b) => a + b, 0) / s.last.length * 100)}%`).join(', ');
    try { m.ai = await ai.report(`Bands: ${ALL.map(k => `${k} ${m.res[k] ?? 'not taken'}`).join(', ')}. Target ${S.set.target}.${S.set.exam ? ` Exam date ${S.set.exam}, today ${day()}.` : ''}\nAccuracy by type: ${types}\nWriting feedback: ${[e1, e2].map(x => x?.grade?.summary).filter(Boolean).join(' | ') || 'none'}\nSpeaking feedback: ${tk?.grade?.summary || 'none'}\nTask 1 kind: ${KIND[S.essays.find(x => x.id === m.w1)?.kind] || ''}`); save(); report(el, m); } catch (x) { $('#an').innerHTML = `<p class="bad">${esc(x.message)}${ai.ready() ? '' : ' <a href="#/settings">Ayarlar</a>'}</p>`; e.target.disabled = false; }
  });
  $('#end').onclick = async () => { if (wait.length && !await ask(`${wait.join(', ')} qiymətlənməyib. Cavabların "Yazdıqların" bölməsində qalacaq, amma bu imtahanın balına düşməyəcək. Bağlayaq?`, 'Bağla', 'Qalsın')) return; close(m); };
}
