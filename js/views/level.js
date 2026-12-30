import { $, $$, esc } from '../util.js';
import { S, save } from '../store.js';
import Q from '../../data/placement.js';

const L = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export default function (el) {
  let i = 0;
  const got = {};
  const draw = () => {
    const q = Q[i];
    el.innerHTML = `<header class="top"><h1>Səviyyə testi</h1><p>Sual ${i + 1} / ${Q.length}. Bilmirsənsə, "Bilmirəm" seç, təxmin etmə: nəticə dəqiq olsun.</p></header><div class="prog"><i style="width:${i / Q.length * 100}%"></i></div>
    <div class="flash"><div class="w en" style="font-size:24px">${esc(q.s)}</div></div><div class="choices">${q.o.map((o, k) => `<button data-k="${k}" class="en">${esc(o)}</button>`).join('')}<button data-k="-1">Bilmirəm</button></div>`;
    $$('.choices button', el).forEach(b => (b.onclick = () => { (got[q.lvl] ||= []).push(+b.dataset.k === q.a); ++i < Q.length ? draw() : end(); }));
  };
  const end = () => {
    let lvl = 'A1';
    for (const l of L) { const g = got[l], p = g.filter(Boolean).length / g.length; if (p >= 0.6) lvl = l; else break; }
    S.level = lvl;
    S.plan = {};
    save();
    const map = { A1: '2.5-3.5', A2: '3.5-4.5', B1: '4.5-5', B2: '5.5-6.5', C1: '7-8', C2: '8.5-9' };
    el.innerHTML = `<header class="top"><h1>Səviyyən: ${lvl}</h1><p>Qrammatika və söz üzrə təxmini nəticədir, IELTS-də təxminən ${map[lvl]} aralığına uyğundur. Dörd bacarıq ayrıca ölçülməlidir.</p></header>
    <ul class="bars" style="max-width:560px">${L.map(l => { const g = got[l], p = g.filter(Boolean).length; return `<li><span>${l}</span><div class="bar"><i style="width:${p / g.length * 100}%"></i></div><span class="n">${p}/${g.length}</span></li>`; }).join('')}</ul>
    <p class="row"><a class="btn" href="#/">Planıma bax</a><a class="btn ghost" href="#/reading">Reading testinə keç</a></p>`;
  };
  draw();
}
