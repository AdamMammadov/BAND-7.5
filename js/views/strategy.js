import { $, $$, esc, md } from '../util.js';
import { S, overall } from '../store.js';
import tips, { exam } from '../../data/strategy.js';

const SK = { exam: 'İmtahan', listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', vocabulary: 'Lüğət' };
export default function (el, [id]) {
  const t = tips.find(x => x.id === id);
  if (t) {
    const i = tips.indexOf(t), go = { listening: '#/listening', reading: '#/reading', writing: '#/writing', speaking: '#/speaking', vocabulary: '#/vocab', exam: '#/mock' }[t.skill];
    el.innerHTML = `<header class="top"><p><a href="#/strategy">Strategiya</a></p><h1>${esc(t.t)}</h1></header><div class="prose">${md(t.body)}<p class="row" style="margin-top:26px"><a class="btn" href="${go}">Məşq et</a>${tips[i + 1] ? `<a class="btn ghost" href="#/strategy/${tips[i + 1].id}">Növbəti: ${esc(tips[i + 1].t)}</a>` : ''}</p></div>`;
    return;
  }
  const opt = v => Array.from({ length: 13 }, (_, k) => 3 + k / 2).map(x => `<option ${x === v ? 'selected' : ''}>${x.toFixed(1)}</option>`).join('');
  const tbl = (n, k) => `<table><tr><th>${n}</th><th>Band</th></tr>${exam.bands[k].slice(0, 9).map(([m, b], i, a) => `<tr><td>${m}${i ? `-${a[i - 1][0] - 1}` : '-40'}</td><td>${b.toFixed(1)}</td></tr>`).join('')}</table>`;
  el.innerHTML = `<header class="top"><h1>Strategiya</h1><p>Hər bölmənin tələləri, vaxt bölgüsü və bal qazandıran qaydalar.</p></header>
  <div class="grid2"><section class="blk"><h2>Bölmə-bölmə</h2><ul class="list">${tips.map(x => `<li><a class="item" href="#/strategy/${x.id}"><span class="t"><b>${esc(x.t)}</b><small>${SK[x.skill] || ''}</small></span></a></li>`).join('')}</ul></section>
  <div><section class="blk"><h2>İmtahan nədən ibarətdir</h2><table>${exam.facts.map(f => `<tr><td><b>${esc(f[0])}</b><br>${esc(f[1])}</td><td>${esc(f[2])}</td></tr>`).join('')}</table><p class="mute" style="margin-top:10px">${esc(exam.note)}</p></section>
  <section class="blk"><h2>Ümumi bal hesabla</h2><form class="row" id="calc">${['Listening', 'Reading', 'Writing', 'Speaking'].map((n, i) => `<label>${n}<br><select>${opt([7.5, 7.5, 6.5, 7][i])}</select></label>`).join('')}</form><p class="score" style="font-size:30px;margin:14px 0" id="ov"></p><p>${esc(exam.overall)}</p></section>
  <section class="blk"><h2>Neçə düzgün cavab lazımdır</h2><div class="pies">${tbl('Listening', 'listening')}${tbl('Reading', 'reading')}</div><p class="mute" style="margin-top:10px">Təxmini cədvəldir, hər testdə 1-2 sual fərqlənə bilər.</p></section></div></div>`;
  const f = $('#calc'), sum = () => { const v = $$('select', f).map(s => +s.value); $('#ov').textContent = `${overall(v).toFixed(1)}`; };
  f.oninput = sum;
  sum();
}
