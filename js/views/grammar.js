import { $, $$, esc, md, toast, uid } from '../util.js';
import { S, save, mark, addError, track } from '../store.js';
import g1 from '../../data/grammar1.js';
import g2 from '../../data/grammar2.js';
import g3 from '../../data/grammar3.js';
import { clean } from '../quiz.js';
import * as ai from '../ai.js';

const L = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const G = [...g1, ...g2, ...g3].sort((a, b) => L.indexOf(a.lvl) - L.indexOf(b.lvl));
const norm = s => clean(s).replace(/[.,!?]/g, '');

export default function (el, [id]) {
  const g = G.find(x => x.id === id);
  if (g) return topic(el, g);
  el.innerHTML = `<header class="top"><h1>Qrammatika</h1><p>A1-dən C2-yə ${G.length} mövzu. İzah azərbaycancadır, hər mövzuda bizim dildən gələn tipik səhv göstərilir.</p></header><div class="grid2">${L.map(l => `<section class="blk"><h2>${l}</h2><ul class="list">${G.filter(x => x.lvl === l).map(x => { const s = S.stats[`grammar:${x.id}`], p = s && s.last.reduce((a, b) => a + b, 0) / s.last.length; return `<li class="${p >= 0.8 ? 'done' : ''}"><a class="item" href="#/grammar/${x.id}"><span class="check"></span><span class="t"><b>${esc(x.t)}</b></span>${s ? `<span class="score">${Math.round(p * 100)}%</span>` : ''}</a></li>`; }).join('')}</ul></section>`).join('')}</div>`;
}

export function drill(host, items, { tag, src, done }) {
  let right = 0, n = 0;
  host.innerHTML = items.map((q, i) => `<div class="q" data-i="${i}"><p class="en" style="font-size:18px"><b>${i + 1}</b> ${esc(q.s).replace('___', '<span class="gap">______</span>')}</p>${q.o ? `<div class="seg">${q.o.map((o, k) => `<button class="ghost small en" data-k="${k}">${esc(o)}</button>`).join('')}</div>` : `<form class="row"><input type="text" style="max-width:260px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cavab ${i + 1}"><button class="small">Yoxla</button></form>`}</div>`).join('');
  $$('.q', host).forEach(box => {
    const q = items[+box.dataset.i];
    const end = (ok, your, rightTxt) => {
      n++;
      if (ok) right++;
      mark(tag, ok ? 1 : 0);
      if (!ok) addError({ src, kind: 'grammar', tag, q: q.s, o: q.o, your, right: rightTxt, ex: q.why });
      $('.gap', box) && ($('.gap', box).outerHTML = `<mark>${esc(rightTxt)}</mark>`);
      $$('button,input', box).forEach(b => (b.disabled = true));
      box.classList.add(ok ? 'right' : 'wrong');
      box.insertAdjacentHTML('beforeend', `<div class="verdict"><b>${ok ? 'Düz' : 'Səhv'}</b> ${esc(q.why)}</div>`);
      if (n === items.length) { track('grammar'); done?.(right, n); }
    };
    if (q.o) $$('[data-k]', box).forEach(b => (b.onclick = () => { const ok = +b.dataset.k === q.a; if (!ok) b.classList.add('bad'); end(ok, q.o[+b.dataset.k], q.o[q.a]); }));
    else $('form', box).onsubmit = e => { e.preventDefault(); const v = $('input', box).value; if (!v.trim()) return; const l = q.a.split('|'); end(l.some(x => norm(x) === norm(v)), v, l[0]); };
  });
}

function topic(el, g) {
  const i = G.indexOf(g), key = `grammar:${g.id}`, saved = S.gen.filter(x => x.skill === 'drill' && x.topic === g.id);
  el.innerHTML = `<header class="top"><p class="row"><span class="lvl">${g.lvl}</span><a href="#/grammar">Bütün mövzular</a></p><h1>${esc(g.t)}</h1></header><div class="work"><div class="prose">${md(g.exp)}<h3 style="margin:22px 0 8px">Nümunələr</h3><table class="two">${g.s.map(([a, b]) => `<tr><td class="en">${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table><div class="trap"><b>Tipik səhv.</b> ${md(g.trap).replace(/^<p>|<\/p>$/g, '')}</div></div>
  <div><h2>Məşq</h2><div id="ex"></div><div id="res"></div><section class="blk" style="margin-top:26px"><h3 style="margin-bottom:8px">Daha çox məşq</h3><p class="row"><button id="more">AI ilə 10 yeni sual</button><button class="ghost" id="again">Bu sualları təkrar et</button></p>${saved.length ? `<p>Saxlanmış dəstlər: ${saved.map((s, k) => `<button class="link" data-s="${s.id}">Dəst ${saved.length - k}</button>`).join(' ')}</p>` : ''}<div id="msg"></div></section>${G[i + 1] ? `<p><a href="#/grammar/${G[i + 1].id}">Növbəti: ${esc(G[i + 1].t)}</a></p>` : ''}</div></div>`;
  const play = items => { $('#res').innerHTML = ''; drill($('#ex'), items, { tag: key, src: key, done: (r, n) => { $('#res').innerHTML = `<h3>${r} / ${n} düz. ${r / n >= 0.8 ? 'Mövzunu yaxşı bilirsən.' : 'İzahı bir də oxu və yeni suallarla yoxla.'}</h3>`; } }); };
  const own = g.q.map(q => (Array.isArray(q[1]) ? { s: q[0], o: q[1], a: q[2], why: q[3] } : { s: q[0], a: q[1], why: q[2] }));
  play(own);
  $('#again').onclick = () => { play(own); $('#ex').scrollIntoView(); };
  $$('[data-s]', el).forEach(b => (b.onclick = () => { play(S.gen.find(x => x.id === b.dataset.s).items); $('#ex').scrollIntoView(); }));
  $('#more').onclick = async e => {
    e.target.disabled = true;
    $('#msg').innerHTML = '<p class="mute">Suallar yazılır</p>';
    try {
      const items = await newDrill(g.t, g.lvl);
      S.gen.unshift({ id: 'D' + uid(), skill: 'drill', topic: g.id, title: g.t, items });
      save();
      $('#msg').innerHTML = '';
      play(items);
      $('#ex').scrollIntoView();
    } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI səhv formatda cavab verdi. Yenidən yoxla.' : x.message)}</p>`; }
    e.target.disabled = false;
  };
}
export async function newDrill(t, lvl) {
  const j = await ai.makeDrill(t, lvl);
  const items = (Array.isArray(j) ? j : j.items || []).filter(q => q.s?.includes('___') && q.o?.length >= 2 && q.o[q.a] !== undefined && new Set(q.o).size === q.o.length);
  if (items.length < 4) throw new SyntaxError('drill');
  return items;
}
