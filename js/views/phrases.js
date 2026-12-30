import { $, $$, esc, shuffle, icon, toast } from '../util.js';
import { S, addCard, mark, track, save, addError } from '../store.js';
import { say, quiet } from '../sprite.js';
import { clean } from '../quiz.js';

const KIND = {
  idioms: ['İdiomlar', 'Speaking-də 2-3 yerində işlənmiş idiom vocabulary balını qaldırır. Essedə isə işlətmə: orada üslub rəsmidir.'],
  phrasal: ['Phrasal verbs', 'Gündəlik ingiliscənin əsası. Listening Part 1 və 3-də çox eşidilir, Speaking-də nitqi təbii edir.'],
  colloc: ['Söz birləşmələri', 'Sözlər cüt gəzir: "make a decision" deyilir, "do a decision" yox. Writing-də lexical resource balının yarısı budur.']
};
let data;
const load = async () => (data ||= await fetch('data/phrases.json').then(r => { if (!r.ok) throw new Error('İfadələr yüklənmədi. İnterneti yoxla.'); return r.json(); }));
const plain = s => s.replace(/\*/g, ''), show = s => esc(s).replace(/\*(.+?)\*/g, '<mark>$1</mark>'), gap = s => esc(s).replace(/\*(.+?)\*/g, '<span class="gap">______</span>');
const target = s => [...s.matchAll(/\*(.+?)\*/g)].map(m => m[1]).join(' ... ');
const known = i => (S.cards[i[0].toLowerCase()]?.box || 0) >= 2;

export default async function (el, [kind, th, mode]) {
  const D = await load();
  if (!KIND[kind]) {
    el.innerHTML = `<header class="top"><h1>İfadələr</h1><p>${Object.values(D).flat().reduce((s, g) => s + g.items.length, 0)} ifadə: mənası, canlı nümunəsi və səsi. Siyahını oxu, sonra məşq et. Səhv etdiyin ifadələr söz kartlarına düşür və aralıqla təkrar soruşulur.</p></header>
    <div class="grid2">${Object.entries(KIND).map(([k, [t, d]]) => `<section class="blk"><h2>${t}</h2><p>${d}</p><ul class="list">${D[k].map((g, i) => { const n = g.items.filter(known).length; return `<li class="${n === g.items.length ? 'done' : ''}"><a class="item" href="#/phrases/${k}/${i}"><span class="check"></span><span class="t"><b>${esc(g.t)}</b></span><span class="mute">${n ? `${n}/` : ''}${g.items.length}</span></a></li>`; }).join('')}</ul><p style="margin-top:12px"><a class="btn small" href="#/phrases/${k}/all/play">Qarışıq məşq</a></p></section>`).join('')}</div>`;
    return;
  }
  const all = D[kind].flatMap(g => g.items), g = th === 'all' ? { t: KIND[kind][0], items: all } : D[kind][+th || 0];
  if (mode === 'play') return play(el, kind, g, all, th);
  const n = +th || 0;
  el.innerHTML = `<header class="top"><p><a href="#/phrases">İfadələr</a>, ${KIND[kind][0]}</p><h1>${esc(g.t)}</h1><p class="row"><a class="btn" href="#/phrases/${kind}/${th}/play">Məşq et</a><button class="ghost" id="all">Hamısını kartlara at</button><button class="ghost" id="hide" aria-pressed="false">Mənaları gizlət</button></p></header>
  <ul class="list phr">${g.items.map((i, k) => `<li><div class="item"><button class="link" data-s="${k}" aria-label="Səsləndir">${icon('sound')}</button><div class="t"><b class="en">${esc(i[0])}</b> <span class="az">${esc(i[1])}</span><small class="en">${show(i[2])}</small></div><button class="ghost small" data-c="${k}" ${S.cards[i[0].toLowerCase()] ? 'disabled' : ''}>${S.cards[i[0].toLowerCase()] ? 'Kartda' : 'Karta'}</button></div></li>`).join('')}</ul>
  <p class="row between" style="max-width:860px;margin-top:20px">${n ? `<a href="#/phrases/${kind}/${n - 1}">${esc(D[kind][n - 1].t)}</a>` : '<span></span>'}${D[kind][n + 1] ? `<a href="#/phrases/${kind}/${n + 1}">${esc(D[kind][n + 1].t)}</a>` : ''}</p>`;
  $$('[data-s]', el).forEach(b => (b.onclick = () => { const i = g.items[b.dataset.s]; say(`ph-${kind}`, i[0], plain(i[2])); }));
  $$('[data-c]', el).forEach(b => (b.onclick = () => { const i = g.items[b.dataset.c]; addCard(i[0], i[1], plain(i[2]), kind); b.disabled = true; b.textContent = 'Kartda'; }));
  $('#all').onclick = () => { const c = g.items.filter(i => addCard(i[0], i[1], plain(i[2]), kind)).length; toast(c ? `${c} kart əlavə olundu` : 'Hamısı artıq kartlardadır'); $$('[data-c]', el).forEach(b => { b.disabled = true; b.textContent = 'Kartda'; }); };
  $('#hide').onclick = e => { const on = $('.phr').classList.toggle('blind'); e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'Mənaları göstər' : 'Mənaları gizlət'; };
  return quiet;
}

/* three rounds: meaning, gap with choices, typing */
function play(el, kind, g, all, th) {
  const items = shuffle(g.items).slice(0, 10), q = [...items.map(i => ({ i, r: 0 })), ...shuffle(items).map(i => ({ i, r: 1 })), ...shuffle(items).slice(0, 6).map(i => ({ i, r: 2 }))], total = q.length;
  let n = 0, ok = 0;
  const miss = new Set();
  const others = (i, f) => shuffle((g.items.length > 5 ? g.items : all).filter(x => x !== i && f(x) !== f(i))).slice(0, 3);
  const end = () => {
    track('phrases');
    save();
    el.innerHTML = `<header class="top"><h1>${ok} / ${total} düz</h1><p>${miss.size ? 'Bu ifadələr söz kartlarına əlavə olundu, bir neçə gün ərzində yenidən soruşulacaq:' : 'Hamısını bildin. Bu gün danışanda ən azı ikisini işlət.'}</p></header>${miss.size ? `<ul class="list" style="max-width:760px">${[...miss].map(i => `<li class="item"><span class="t"><b class="en">${esc(i[0])}</b> ${esc(i[1])}<small class="en">${show(i[2])}</small></span></li>`).join('')}</ul>` : ''}<p class="row" style="margin-top:20px"><a class="btn" href="#/phrases/${kind}/${th}/play" id="ag">Yenidən</a><a class="btn ghost" href="#/phrases">İfadələr</a></p>`;
    $('#ag').onclick = e => { e.preventDefault(); play(el, kind, g, all, th); };
  };
  const step = () => {
    const x = q[n];
    if (!x) return end();
    const { i, r } = x;
    el.innerHTML = `<header class="top"><p><a href="#/phrases/${kind}/${th === 'all' ? 0 : th}">Bitir</a></p><h1>${esc(g.t)}</h1></header><div class="prog"><i style="width:${n / total * 100}%"></i></div><div class="flash">${r === 0 ? `<div class="w en">${esc(i[0])}</div><div class="mute">Mənasını seç</div>` : `<div class="en" style="font-size:22px;line-height:1.5">${gap(i[2])}</div><div class="az">${esc(i[1])}</div>`}</div><div id="c"></div><div id="o" aria-live="polite"></div>`;
    const done = good => {
      if (good) ok++; else { miss.add(i); addCard(i[0], i[1], plain(i[2]), kind); addError({ src: `phrase:${kind}`, kind: 'phrase', tag: kind, q: i[2].replace(/\*(.+?)\*/g, '______'), your: '', right: target(i[2]), ex: `${i[0]}: ${i[1]}` }); }
      mark(`phrases:${kind}`, good ? 1 : 0);
      $('#o').innerHTML = `<p class="${good ? 'yes' : 'bad'}">${good ? 'Düz' : 'Səhv'}</p><p class="en" style="font-size:19px">${show(i[2])}</p><p><b class="en">${esc(i[0])}</b>: ${esc(i[1])}</p><p><button id="nx">Növbəti</button></p>`;
      say(`ph-${kind}`, i[0], plain(i[2]));
      $('#nx').onclick = () => { n++; quiet(); step(); };
      $('#nx').focus();
    };
    if (r < 2) {
      const f = r === 0 ? y => y[1] : y => target(y[2]), opts = shuffle([i, ...others(i, f)]);
      $('#c').innerHTML = `<div class="choices">${opts.map((o, k) => `<button data-o="${k}" class="${r ? 'en' : ''}">${esc(f(o))}</button>`).join('')}</div>`;
      $$('[data-o]', el).forEach(b => (b.onclick = () => { $$('[data-o]', el).forEach(z => { z.disabled = true; if (opts[z.dataset.o] === i) z.classList.add('ok'); else if (z === b) z.classList.add('no'); }); done(opts[b.dataset.o] === i); }));
    } else {
      const a = target(i[2]);
      $('#c').innerHTML = `<form class="row"><input type="text" class="en" style="max-width:360px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="İfadə" placeholder="${esc(a.split(' ').map(w => w[0] + '_'.repeat(Math.max(0, w.length - 1))).join(' '))}"><button>Yoxla</button></form>`;
      $('#c input').focus();
      $('#c form').onsubmit = e => { e.preventDefault(); const v = $('#c input').value; if (!v.trim()) return; $$('#c input,#c button').forEach(b => (b.disabled = true)); const c = s => clean(s).replace(/\.\.\./g, '').replace(/\s+/g, ' ').trim(); done(c(v) === c(a) || c(v) === c(i[0])); };
    }
  };
  step();
  return quiet;
}
