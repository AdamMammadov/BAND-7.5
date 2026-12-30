import { $, $$, esc, day, shuffle } from '../util.js';
import { S, save, overall, track } from '../store.js';
import { tests } from '../tests.js';
import { tasks } from '../writing-bank.js';

export default async function (el) {
  const m = S.mock;
  if (!m) {
    const full = (await tests()).filter(t => t.kind === 'full'), past = S.hist.filter(h => h.skill === 'mock');
    const opts = k => { const l = full.filter(t => t.skill === k), un = l.find(t => t.parts.every((_, i) => !S.seen[`${t.id}:${i}`])); return l.map(t => `<option value="${t.id}" ${t === un ? 'selected' : ''}>${+t.id.slice(1)}. ${esc(t.title)}${t.parts.every((_, i) => S.seen[`${t.id}:${i}`]) ? ' (həll olunub)' : t.parts.some((_, i) => S.seen[`${t.id}:${i}`]) ? ' (başlanıb)' : ''}</option>`).join(''); };
    el.innerHTML = `<header class="top"><h1>Tam imtahan</h1><p>Əsl ardıcıllıq: Listening, Reading, Writing, sonra Speaking. İlk üçü fasiləsiz 2 saat 45 dəqiqə çəkir. Tərcümə bağlıdır, səs bir dəfə gedir. Telefonu kənara qoy və qulaqcıq tax.</p></header>
    <form id="f" style="max-width:480px"><label class="f"><span>Listening</span><select id="l">${opts('listening')}</select></label><label class="f"><span>Reading</span><select id="r">${opts('reading')}</select></label><button>İmtahana başla</button></form>
    ${past.length ? `<section class="blk" style="margin-top:36px;max-width:640px"><h2>Əvvəlki imtahanlar</h2><table><tr><th>Tarix</th><th>L</th><th>R</th><th>W</th><th>S</th><th>Ümumi</th></tr>${past.slice(-10).reverse().map(h => `<tr><td>${h.date}</td>${h.parts.map(p => `<td>${p ? p.toFixed(1) : ''}</td>`).join('')}<td><b>${h.band ? h.band.toFixed(1) : ''}</b></td></tr>`).join('')}</table></section>` : ''}`;
    const W = await tasks();
    $('#f').onsubmit = e => {
      e.preventDefault();
      const un = a => a.filter(t => !S.essays.some(x => x.task === t.id)), p = a => shuffle(un(a).length ? un(a) : a)[0].id;
      S.mock = { l: $('#l').value, r: $('#r').value, t1: p(W.filter(t => t.n === 1)), t2: p(W.filter(t => t.n === 2)), res: {}, at: day() };
      ['l', 'r'].forEach(k => { delete S.draft[`${S.mock[k]}:exam`]; delete S.done[`${S.mock[k]}:exam`]; });
      ['t1', 't2'].forEach(k => delete S.draft[`w:${S.mock[k]}`]);
      save();
      location.hash = `#/test/${S.mock.l}/exam/mock`;
    };
    return;
  }
  const e1 = S.essays.find(x => x.id === m.w1), e2 = S.essays.find(x => x.id === m.w2), tk = S.talks.find(x => x.id === m.talk);
  if (e1?.grade && e2?.grade) m.res.writing = Math.round((+e1.grade.overall + 2 * e2.grade.overall) / 3 * 2) / 2;
  if (tk?.grade) m.res.speaking = +tk.grade.overall;
  const steps = [
    ['Listening', m.res.listening !== undefined, `#/test/${m.l}/exam/mock`, m.res.listening],
    ['Reading', m.res.reading !== undefined, `#/test/${m.r}/exam/mock`, m.res.reading],
    ['Writing Task 1, 20 dəqiqə', !!m.w1, `#/writing/${m.t1}/mock`, e1?.grade?.overall],
    ['Writing Task 2, 40 dəqiqə', !!m.w2, `#/writing/${m.t2}/mock`, e2?.grade?.overall],
    ['Speaking, 11-14 dəqiqə', !!m.talk, '#/speaking/exam/mock', tk?.grade?.overall]
  ];
  const next = steps.findIndex(s => !s[1]), p = [m.res.listening, m.res.reading, m.res.writing, m.res.speaking], full = p.every(x => x !== undefined);
  el.innerHTML = `<header class="top"><h1>${full ? `Ümumi bal: ${overall(p).toFixed(1)}` : 'Tam imtahan'}</h1><p>${full ? 'Təxmini nəticədir. Hansı bölmə ən aşağıdırsa, növbəti həftə ona üstünlük ver.' : next < 0 ? 'Bütün bölmələr bitdi. Writing və Speaking üçün AI qiymətini al, ümumi bal hesablansın.' : `Növbəti: ${steps[next][0]}`}</p>${next >= 0 ? `<p><a class="btn" href="${steps[next][2]}">${next ? 'Davam et' : 'Başla'}</a></p>` : ''}</header>
  <ul class="list" style="max-width:640px">${steps.map(([t, d, , b], i) => { const go = i === 2 && e1 && !e1.grade ? `#/writing/essay/${e1.id}` : i === 3 && e2 && !e2.grade ? `#/writing/essay/${e2.id}` : i === 4 && tk && !tk.grade ? `#/speaking/talk/${tk.id}` : ''; return `<li class="item ${d ? 'done' : ''}"><span class="check"></span><span class="t"><b style="text-decoration:none">${t}</b>${go ? `<a href="${go}">Qiymətləndir</a>` : ''}</span><span class="score">${b !== undefined ? Number(b).toFixed(1) : ''}</span></li>`; }).join('')}</ul><p style="margin-top:20px"><button class="${full ? '' : 'ghost'}" id="end">${full ? 'Nəticəni saxla və bağla' : 'İmtahanı bağla'}</button></p>`;
  save();
  $('#end').onclick = () => {
    if (p.some(x => x !== undefined)) S.hist.push({ skill: 'mock', band: full ? overall(p) : null, parts: p.map(x => x ?? null), date: day(), at: Date.now() });
    S.mock = null;
    track('mock');
    save();
    dispatchEvent(new HashChangeEvent('hashchange'));
  };
}
