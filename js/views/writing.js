import { $, $$, esc, mmss, words, toast, ask, uid, day, icon } from '../util.js';
import { S, save, track, result, overall } from '../store.js';
import { task1, task2, letters, phrases } from '../../data/writing.js';
import { chart } from '../charts.js';
import { check, marked, fixes, gradeHtml, learn } from '../check.js';
import { style } from '../rules.js';
import * as ai from '../ai.js';
import { openDock } from '../dock.js';

const all = [...task1.map(t => ({ ...t, n: 1 })), ...task2.map(t => ({ ...t, n: 2 })), ...letters.map(t => ({ ...t, n: 3 }))];
const KIND = { line: 'xətt qrafiki', bar: 'sütun diaqram', pie: 'dairəvi diaqram', table: 'cədvəl', process: 'proses', map: 'xəritə' };
const min = t => (t.n === 2 ? 250 : 150);

export default function (el, [id, sub]) {
  if (id === 'essay') return essay(el, sub);
  if (id) return task(el, id, sub);
  const last = k => S.essays.find(e => e.task === k);
  const row = t => { const e = last(t.id), d = S.draft[`w:${t.id}`]; return `<li class="${e ? 'done' : ''}"><a class="item" href="#/writing/${t.id}"><span class="check"></span><span class="t"><b class="en">${esc(t.t || t.q.slice(0, 118) + (t.q.length > 118 ? '...' : ''))}</b><small>${t.n === 1 ? KIND[t.kind] : esc(t.kind)}${t.model ? ', model cavab var' : ''}${d?.text ? `, qaralama: ${words(d.text)} söz` : ''}</small></span>${e?.grade ? `<span class="score">${Number(e.grade.overall).toFixed(1)}</span>` : ''}</a></li>`; };
  el.innerHTML = `<header class="top"><h1>Writing</h1><p>Task 2 balın üçdə ikisidir. Vaxt ilk hərfi yazanda başlayır, mətn avtomatik saxlanılır.</p></header>
  <div class="grid2"><div><section class="blk"><h2>Task 2: esse</h2><ul class="list">${all.filter(t => t.n === 2).map(row).join('')}</ul></section></div>
  <div><section class="blk"><h2>Task 1: qrafik, proses, xəritə</h2><ul class="list">${all.filter(t => t.n === 1).map(row).join('')}</ul></section>
  <section class="blk"><h2>Öz mövzun</h2><form id="own"><label class="f"><span>Sualı bura yaz və ya yapışdır</span><textarea id="oq" rows="3" class="en"></textarea></label><button>Yazmağa başla</button></form></section>
  <section class="blk"><h2>General Training: məktub</h2><ul class="list">${all.filter(t => t.n === 3).map(row).join('')}</ul></section>
  <section class="blk"><h2>Hazır ifadələr</h2>${phrases.map(([t, l]) => `<details><summary>${esc(t)}</summary><ul class="en">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</section>
  ${S.essays.length ? `<section class="blk"><h2>Yazdıqların</h2><ul class="list">${S.essays.slice(0, 30).map(e => `<li><a class="item" href="#/writing/essay/${e.id}"><span class="t"><b class="en">${esc(e.q.slice(0, 80))}</b><small>${e.date}, ${words(e.text)} söz</small></span><span class="score">${e.grade ? Number(e.grade.overall).toFixed(1) : ''}</span></a></li>`).join('')}</ul></section>` : ''}</div></div>`;
  $('#own').onsubmit = e => {
    e.preventDefault();
    const q = $('#oq').value.trim();
    if (q.length < 15) return toast('Sualı tam yaz.');
    const k = 'own' + uid();
    S.draft[`w:${k}`] = { text: '', used: 0, q };
    save();
    location.hash = `#/writing/${k}`;
  };
}

function task(el, id, mock) {
  const key = `w:${id}`;
  let t = all.find(x => x.id === id);
  if (!t && S.draft[key]?.q) t = { id, n: 2, kind: 'Öz mövzun', q: S.draft[key].q };
  if (!t) throw new Error('Belə tapşırıq yoxdur.');
  const d = (S.draft[key] ||= { text: '', used: 0 }), lim = t.n === 2 ? 2400 : 1200;
  let on = false, busy = false;
  el.innerHTML = `<div class="exambar"><h1>${t.n === 2 ? 'Writing Task 2' : t.n === 1 ? 'Writing Task 1' : 'General Task 1'}</h1><span class="timer" role="timer"></span><button id="fin">${mock ? 'Təslim et' : 'Bitir və saxla'}</button></div>
  <div class="work"><div><div class="prompt en">${esc(t.q)}</div>${t.n === 1 ? chart(t) : ''}
    ${mock ? '' : `<p class="row">${t.model ? '<button class="ghost small" id="mod">Model cavab</button>' : ''}<a class="btn ghost small" href="#/strategy/${t.n === 2 ? 's-w2' : 's-w1'}">Strategiya</a><button class="ghost small" id="idea">Fikir tapmağa kömək</button></p><div id="model"></div>`}</div>
  <div><textarea id="essay" class="en" spellcheck="false" aria-label="Cavabın" placeholder="Cavabını bura yaz">${esc(d.text)}</textarea><p class="row between"><span id="cnt"></span>${mock ? '' : '<span class="row"><button class="ghost small" id="chk">Səhvləri yoxla</button><button class="small" id="ai">AI ilə qiymətləndir</button></span>'}</p><div id="out" aria-live="polite"></div></div></div>`;
  const ta = $('#essay'), tm = $('.timer', el), out = $('#out');
  const paint = () => {
    const n = words(d.text), left = lim - d.used;
    $('#cnt').innerHTML = `<b class="score">${n}</b> söz${n < min(t) ? `, minimuma ${min(t) - n} qalıb` : ''}`;
    tm.textContent = left >= 0 ? mmss(left) : `+${mmss(-left)}`;
    tm.classList.toggle('low', left < 180);
  };
  ta.oninput = () => { d.text = ta.value; on = true; save(); paint(); };
  const tick = setInterval(() => { if (on || mock) { d.used++; paint(); if (d.used % 10 === 0) save(); if (mock && d.used >= lim) { toast('Vaxt bitdi'); submit(null, true); } } }, 1000);
  paint();
  const keep = grade => {
    const e = { id: uid(), task: id, n: t.n, q: t.q, text: d.text, date: day(), used: d.used, grade };
    S.essays.unshift(e);
    S.essays = S.essays.slice(0, 150);
    track('writing');
    delete S.draft[key];
    save();
    return e;
  };
  async function submit(grade, force) {
    if (!force && words(d.text) < 20) return toast('Əvvəl cavabını yaz.');
    if (!force && words(d.text) < min(t) && !await ask(`Cəmi ${words(d.text)} söz var, minimum ${min(t)}. Yenə də bitirək?`, 'Bitir', 'Davam et')) return;
    clearInterval(tick);
    const e = keep(grade);
    if (mock) { if (S.mock) { S.mock[t.n === 2 ? 'w2' : 'w1'] = e.id; save(); } location.hash = '#/mock'; } else location.hash = `#/writing/essay/${e.id}`;
  }
  $('#fin').onclick = () => submit();
  if (mock) return () => clearInterval(tick);
  $('#mod')?.addEventListener('click', () => {
    $('#model').innerHTML = $('#model').innerHTML ? '' : `<div class="essay en" style="margin-top:12px">${esc(t.model)}</div>${t.notes ? `<h4 style="margin-top:16px">Niyə yüksək bal alır</h4><ul>${t.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}`;
  });
  $('#idea').onclick = () => openDock(`Bu Writing tapşırığı üçün fikir və plan ver, amma esseni mənim yerimə yazma. Hər tərəf üçün 2 arqument, 6 faydalı söz birləşməsi və abzas planı: "${t.q}"`);
  $('#chk').onclick = async e => {
    if (words(d.text) < 5) return toast('Əvvəl bir neçə cümlə yaz.');
    e.target.disabled = true;
    out.innerHTML = '<p class="mute">Yoxlanılır</p>';
    const txt = d.text, { by, list } = await check(txt), tips = style(txt, min(t));
    out.innerHTML = `<h3 style="margin:18px 0 8px">${list.length ? `${list.length} yer yoxla` : 'Aşkar səhv tapılmadı'}</h3><p class="mute">Mənbə: ${esc(by)}. Bu yoxlama hər səhvi tapmır, dəqiq qiymət üçün AI-dən istifadə et.</p>${list.length ? `<div class="essay en">${marked(txt, list)}</div>${fixes(list)}` : ''}${tips.length ? `<h4>Üslub və quruluş</h4><ul>${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
    e.target.disabled = false;
  };
  $('#ai').onclick = async e => {
    if (busy) return;
    if (words(d.text) < 40) return toast('AI qiyməti üçün ən azı 40 söz yaz.');
    busy = true;
    e.target.disabled = true;
    out.innerHTML = '<p class="mute">Examiner oxuyur. Bir dəqiqəyə qədər çəkə bilər.</p>';
    try {
      const j = await grade(t.q + (t.n === 1 && t.data ? `\nDATA: ${JSON.stringify(t.data)}` : ''), d.text, t.n);
      result('writing', Number(j.overall), { id, full: words(d.text) >= min(t) });
      learn(j, 'writing', `w:${id}`);
      clearInterval(tick);
      const x = keep(j);
      if (el.isConnected) location.hash = `#/writing/essay/${x.id}`; else toast('Essen qiymətləndirildi. Writing bölməsində bax.');
    } catch (x) { out.innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən yoxla, mətnin yerindədir.' : x.message)}</p>`; e.target.disabled = false; }
    busy = false;
  };
  return () => clearInterval(tick);
}
export async function grade(q, text, n) {
  const j = await ai.gradeEssay(q, text, n);
  const b = Object.values(j?.bands || {}).map(Number);
  if (b.length !== 4 || b.some(isNaN)) throw new SyntaxError('grade');
  j.overall = overall(b);
  return j;
}

function essay(el, id) {
  const e = S.essays.find(x => x.id === id);
  if (!e) throw new Error('Bu esse tapılmadı.');
  const t = all.find(x => x.id === e.task);
  el.innerHTML = `<header class="top"><h1>Essen</h1><p>${e.date}, ${words(e.text)} söz, ${mmss(e.used)}</p></header><div class="work"><div><div class="prompt en">${esc(e.q)}</div><div class="essay en">${esc(e.text)}</div><p class="row" style="margin-top:18px"><a class="btn ghost small" href="#/writing/${e.task}">Yenidən yaz</a><button class="ghost small" id="del">Sil</button></p>${t?.model ? `<details><summary>Model cavab</summary><div class="essay en">${esc(t.model)}</div></details>` : ''}</div><div id="g">${e.grade ? gradeHtml(e.grade) : '<p>Bu esse hələ qiymətləndirilməyib.</p><button id="ai">AI ilə qiymətləndir</button><div id="msg"></div>'}</div></div>`;
  $('#del').onclick = async () => { if (await ask('Bu esse silinsin?', 'Sil')) { S.essays = S.essays.filter(x => x !== e); save(); location.hash = '#/writing'; } };
  $('#ai')?.addEventListener('click', async b => {
    b.target.disabled = true;
    $('#msg').innerHTML = '<p class="mute">Examiner oxuyur</p>';
    try {
      e.grade = await grade(e.q + (t?.n === 1 ? `\nDATA: ${JSON.stringify(t.data)}` : ''), e.text, e.n);
      result('writing', Number(e.grade.overall), { id: e.task });
      learn(e.grade, 'writing', `w:${e.task}`);
      $('#g').innerHTML = gradeHtml(e.grade);
    } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən yoxla.' : x.message)}</p>`; b.target.disabled = false; }
  });
}
