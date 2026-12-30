import { $, $$, esc, md } from './util.js';
import { S, mark, addError } from './store.js';
import { exam } from '../data/strategy.js';
import { maps } from './charts.js';

export const TAGS = {
  form: 'Form doldurma', notes: 'Qeyd tamamlama', summary: 'Summary doldurma', flow: 'Proses tamamlama', sentence: 'Cümlə tamamlama', short: 'Qısa cavab',
  table: 'Cədvəl tamamlama', diagram: 'Diaqram', mcq: 'Multiple choice', multi: 'İki cavab seç', map: 'Xəritə', features: 'Matching features', headings: 'Matching headings', paragraph: 'Hansı abzasda', endings: 'Sentence endings', wordbank: 'Söz bankı ilə summary', tfng: 'True / False / Not Given', ynng: 'Yes / No / Not Given'
};
const FULL = { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN', Y: 'YES', N: 'NO' };
const LOOK = { form: 'form', notes: 'notes', table: 'table', flow: 'flow-chart', summary: 'summary', sentence: 'sentences', diagram: 'diagram' };
const HINT = {
  tfng: 'TRUE: mətn təsdiqləyir. FALSE: mətn əksini deyir. NOT GIVEN: mətndə bu barədə məlumat yoxdur.',
  ynng: 'YES: müəllif belə düşünür. NO: əksini düşünür. NOT GIVEN: müəllif bu barədə fikir bildirmir.',
  gap: 'Boşluqları mətndəki sözlə doldur. Limitdən artıq söz səhv sayılır.', mcq: 'Bir düzgün hərf seç.', multi: 'İki düzgün hərf seç. Sıra vacib deyil.',
  headings: 'Hər abzasa əsas fikrini verən başlığı seç. Artıq başlıqlar var.', paragraph: 'Məlumat hansı abzasdadır? Hərfi seç.', features: 'Hər fikri uyğun hərflə birləşdir.', endings: 'Cümlənin düzgün sonluğunu seç.', wordbank: 'Boşluğa siyahıdakı sözü seç.', map: 'Xəritədəki hərfi seç.', short: 'Suala mətndəki sözlə qısa cavab ver.'
};

const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const digits = s => s
  .replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[- ](one|two|three|four|five|six|seven|eight|nine)\b/g, (_, a, b) => TENS[a] + ONES.indexOf(b))
  .replace(/\b[a-z]+\b/g, w => (ONES.includes(w) ? ONES.indexOf(w) : TENS[w] ?? w)).replace(/\b(\d+) hundred\b/g, (_, n) => n * 100).replace(/\b(\d+) thousand\b/g, (_, n) => n * 1000);
const US = [[/(col|fav|harb|lab|neighb|flav|hon|hum|behavi|rum|vap|od|arm)our/g, '$1or'], [/\b(cent|theat|met|lit|fib|kilomet|centimet)re(s?)\b/g, '$1er$2'], [/([a-z]{3,})is(e|es|ed|ing|ation)\b/g, '$1iz$2'], [/(trave|cance|mode|labe)ll/g, '$1l'], [/\bgrey/g, 'gray'], [/\bprogramme/g, 'program'], [/\bjewellery/g, 'jewelry'], [/\btyre/g, 'tire'], [/\bmould/g, 'mold'], [/\bplough/g, 'plow'], [/\baluminium/g, 'aluminum'], [/\bstorey/g, 'story']];

export const clean = s => String(s ?? '').toLowerCase().replace(/[’‘]/g, "'").replace(/[£$€%]/g, '').replace(/[.,;:!?"]+$/g, '').replace(/^(the|a|an)\s+/, '').replace(/\s+/g, ' ').trim();
/* IELTS accepts figures or words, British or American spelling, and either order of day and month */
const form = s => US.reduce((x, [a, b]) => x.replace(a, b), digits(clean(s)).replace(/(\d),(\d{3})/g, '$1$2').replace(/(\d)(st|nd|rd|th)\b/g, '$1').replace(/(\d)[:.](\d\d)\b/g, '$1:$2').replace(/\s*(a|p)\.?m\.?$/, '$1m').replace(/-/g, ' ').replace(/\b([a-z]{3,9}) (\d{1,2})$/, (m, w, d) => (/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/.test(w) ? `${d} ${w}` : m)));
export const same = (x, list) => { const c = form(x); return !!c && list.some(a => form(a) === c || form(a).replace(/ /g, '') === c.replace(/ /g, '')); };
const tooLong = (v, lim) => { const max = /ONE WORD/.test(lim) ? 1 : /TWO/.test(lim) ? 2 : 3; const w = clean(v).split(' ').filter(x => !/^\d/.test(x)); return w.length > max; };

const numbers = g => g.t === 'gap' ? Object.keys(g.a).map(Number) : g.t === 'multi' ? g.n : g.items.map(i => i.n);
export const partNums = p => p.groups.flatMap(numbers).sort((a, b) => a - b);

const cell = c => /^\s*$/.test(c);
function gapHtml(text, field, look) {
  const fill = s => esc(s).replace(/\[\[(\d+)\]\]/g, (_, n) => field(+n));
  const out = [];
  let list = [], rows = [];
  const close = () => { if (list.length) out.push(`<ul>${list.join('')}</ul>`); if (rows.length) out.push(`<div class="scroll"><table class="${look === 'table' ? 'grid-t' : 'form'}">${rows.join('')}</table></div>`); list = []; rows = []; };
  for (const l of text.trim().split('\n').map(x => x.trim())) {
    if (l.startsWith('## ')) { close(); out.push(`<h5>${fill(l.slice(3))}</h5>`); }
    else if (l.startsWith('- ')) list.push(`<li>${fill(l.slice(2))}</li>`);
    else if (l.startsWith('|')) {
      const c = l.replace(/^\||\|$/g, '').split('|').map(x => x.trim()), head = look === 'table' && !rows.length && !l.includes('[[');
      rows.push(`<tr>${c.map((x, i) => (head || (!i && !cell(x)) ? `<th${head ? ' scope="col"' : ''}>${fill(x)}</th>` : `<td>${fill(x)}</td>`)).join('')}</tr>`);
    } else if (l) { close(); out.push(`<p>${fill(l)}</p>`); }
  }
  close();
  return look === 'flow' ? `<div class="flow">${out.join('')}</div>` : out.join('');
}
const input = (n, ans) => `<span class="blank" data-q="${n}"><b>${n}</b><input id="q${n}" data-n="${n}" value="${esc(ans[n] || '')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Sual ${n}"></span>`;
const select = (n, ans, opts) => `<span class="blank" data-q="${n}"><b>${n}</b><select id="q${n}" data-n="${n}" aria-label="Sual ${n}"><option value="">?</option>${opts.map(o => `<option ${ans[n] === o[0] ? 'selected' : ''}>${o[0]}</option>`).join('')}</select></span>`;

const NUM = { 2: 'TWO', 3: 'THREE' };
export function groupHtml(g, ans, { skill = 'reading', part = 1, az = true, drag } = {}) {
  const ns = numbers(g), r = skill === 'reading', lo = Math.min(...ns), hi = Math.max(...ns);
  const lim = x => (r ? `Choose <strong>${esc(x)}</strong> from the passage for each answer.` : `Write <strong>${esc(x)}</strong> for each answer.`);
  const head = (en, k, extra = '') => `<header><h4 class="en">Questions ${ns.length > 1 ? `${lo}-${hi}` : lo}</h4><p class="en">${en}</p>${extra}${az && HINT[k] ? `<p class="mute">${r ? HINT[k] : HINT[k].replace('mətndəki sözlə', 'eşitdiyin sözlə')}</p>` : ''}</header>`;
  if (g.t === 'gap') return `<section class="q-group">${head(`${g.look === 'diagram' ? 'Label' : 'Complete'} the ${LOOK[g.look || g.tag] || 'notes'} below. ${lim(g.lim)}`, 'gap')}<div class="en gapbox">${g.title ? `<h4>${esc(g.title)}</h4>` : ''}${g.fig ? `<div class="viz">${maps[g.fig]()}</div>` : ''}${gapHtml(g.text, n => input(n, ans), g.look || g.tag)}</div></section>`;
  if (g.t === 'short') return `<section class="q-group">${head(`Answer the questions below. ${lim(g.lim)}`, 'short')}${g.items.map(q => `<div class="q" data-q="${q.n}"><p class="en">${esc(q.q)}</p>${input(q.n, ans).replace('class="blank" data-q', 'class="blank" data-b')}</div>`).join('')}</section>`;
  if (g.t === 'mcq') { const L = 'ABCD'.slice(0, g.items[0].o.length).split(''); return `<section class="q-group">${head(`Choose the correct letter, <strong>${L.slice(0, -1).join('</strong>, <strong>')}</strong> or <strong>${L.at(-1)}</strong>.`, 'mcq')}${g.items.map(q => `<fieldset class="q" data-q="${q.n}"><legend class="en"><b>${q.n}</b> ${esc(q.q)}</legend>${q.o.map((o, i) => opt('radio', q.n, 'ABCD'[i], o, ans[q.n] === 'ABCD'[i])).join('')}</fieldset>`).join('')}</section>`; }
  if (g.t === 'multi') return `<section class="q-group">${head(`Choose <strong>${NUM[g.n.length] || 'TWO'}</strong> letters, <strong>A-${'ABCDEFG'[g.o.length - 1]}</strong>.`, 'multi')}<fieldset class="q" data-q="${g.n[0]}" data-multi="${g.n.join()}"><legend class="en"><b>${g.n.join(', ')}</b> ${esc(g.q)}</legend>${g.o.map((o, i) => opt('checkbox', g.n[0], 'ABCDEFG'[i], o, g.n.some(n => ans[n] === 'ABCDEFG'[i]))).join('')}</fieldset></section>`;
  if (g.t === 'tfng' || g.t === 'ynng') {
    const t = g.t === 'tfng', o = t ? ['T', 'F', 'NG'] : ['Y', 'N', 'NG'];
    const key = t ? [['TRUE', 'if the statement agrees with the information'], ['FALSE', 'if the statement contradicts the information'], ['NOT GIVEN', 'if there is no information on this']] : [['YES', 'if the statement agrees with the claims of the writer'], ['NO', 'if the statement contradicts the claims of the writer'], ['NOT GIVEN', 'if it is impossible to say what the writer thinks about this']];
    return `<section class="q-group">${head(`Do the following statements agree with the ${t ? 'information given' : 'claims of the writer'} in Reading Passage ${part}?`, g.t, `<table class="key en">${key.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>`)}${g.items.map(q => `<fieldset class="q tf" data-q="${q.n}"><legend class="en"><b>${q.n}</b> ${esc(q.q)}</legend><div class="seg">${o.map(v => `<label><input type="radio" id="q${q.n}${v}" name="q${q.n}" data-n="${q.n}" value="${v}" ${ans[q.n] === v ? 'checked' : ''}><span>${FULL[v]}</span></label>`).join('')}</div></fieldset>`).join('')}</section>`;
  }
  const named = g.opts.some(o => o[1]), chips = drag && named && !g.reuse, field = n => (chips ? slot(n, ans, g.opts) : select(n, ans, g.opts));
  const bank = named ? (chips ? `<div class="chips en" data-bank="${ns.join()}">${g.opts.map(o => `<button type="button" class="chip" draggable="true" data-v="${o[0]}">${esc(o[1])}</button>`).join('')}</div>` : `<ul class="bank en">${g.opts.map(o => `<li><b>${o[0]}</b> ${esc(o[1])}</li>`).join('')}</ul>`) : '';
  const body = g.summary ? `<div class="en gapbox">${g.title ? `<h4>${esc(g.title)}</h4>` : ''}${gapHtml(g.summary, field)}</div>` : g.items.map(q => `<div class="q row" data-q="${q.n}"><p class="en">${esc(q.q)}</p>${field(q.n).replace('class="blank" data-q', 'class="blank" data-b')}</div>`).join('');
  return `<section class="q-group">${head(esc(g.lead).replace(/\b([A-Z]-[A-Z])\b/g, '<strong>$1</strong>'), g.tag, g.reuse ? '<p class="en"><strong>NB</strong> You may use any letter more than once.</p>' : '')}${g.map ? `<div class="viz">${maps[g.map]()}</div>` : ''}${bank}${body}</section>`;
}
const slot = (n, ans, opts) => { const o = opts.find(x => x[0] === ans[n]); return `<span class="blank" data-q="${n}"><button type="button" class="slot ${o ? 'full' : ''}" id="q${n}" data-slot="${n}" aria-label="Question ${n}">${o ? esc(o[1]) : n}</button></span>`; };
const opt = (type, n, v, t, on) => `<label class="opt"><input type="${type}" id="q${n}${v}" name="q${n}" data-n="${n}" value="${v}" ${on ? 'checked' : ''}><span class="en"><b>${v}</b> ${esc(t)}</span></label>`;

/* drag a card into a box, or tap the card and then the box */
function cards(root, ans, changed) {
  let held = null;
  const pick = c => { $$('.chip.held', root).forEach(x => x.classList.remove('held')); held = c; c?.classList.add('held'); };
  const paint = bank => {
    const ns = bank.dataset.bank.split(','), used = ns.map(n => ans[n]);
    $$('.chip', bank).forEach(c => c.classList.toggle('used', used.includes(c.dataset.v)));
    ns.forEach(n => { const s = $(`[data-slot="${n}"]`, root), c = ans[n] && $(`.chip[data-v="${ans[n]}"]`, bank); if (s) { s.textContent = c ? c.textContent : n; s.classList.toggle('full', !!c); } });
  };
  const bankOf = n => $$('[data-bank]', root).find(b => b.dataset.bank.split(',').includes(String(n)));
  const drop = s => {
    const n = s.dataset.slot, bank = bankOf(n);
    if (held && bank.contains(held)) { const v = held.dataset.v; bank.dataset.bank.split(',').forEach(x => { if (ans[x] === v) delete ans[x]; }); ans[n] = v; } else if (!held) delete ans[n]; else return;
    pick(null);
    paint(bank);
    changed?.(n);
  };
  root.addEventListener('click', e => { const c = e.target.closest('.chip'), s = e.target.closest('.slot'); if (c) pick(held === c ? null : c); if (s) drop(s); });
  root.addEventListener('dragstart', e => { const c = e.target.closest?.('.chip'); if (c) { pick(c); e.dataTransfer.setData('text/plain', c.dataset.v); } });
  root.addEventListener('dragover', e => { if (e.target.closest?.('.slot')) e.preventDefault(); });
  root.addEventListener('drop', e => { const s = e.target.closest?.('.slot'); if (s) { e.preventDefault(); drop(s); } });
  $$('[data-bank]', root).forEach(paint);
}
export function bind(root, ans, changed) {
  if ($('[data-bank]', root)) cards(root, ans, changed);
  root.addEventListener('input', e => {
    const n = e.target.dataset.n;
    if (!n) return;
    const m = e.target.closest('[data-multi]');
    if (m) {
      const ns = m.dataset.multi.split(','), on = $$('input:checked', m).map(i => i.value);
      if (on.length > ns.length) { e.target.checked = false; return; }
      ns.forEach((x, i) => { on[i] ? (ans[x] = on[i]) : delete ans[x]; });
    } else if (e.target.value) ans[n] = e.target.value;
    else delete ans[n];
    changed?.(n);
  });
}

export function grade(part, ans) {
  const out = {};
  for (const g of part.groups) {
    if (g.t === 'gap') for (const n of numbers(g)) {
      const long = ans[n] && tooLong(ans[n], g.lim);
      out[n] = { ok: !long && same(ans[n], g.a[n]), your: ans[n] || '', right: g.a[n][0], ex: (long ? 'Söz limitini aşmısan. ' : '') + (g.ex?.[n] || ''), loc: g.loc?.[n], pp: g.pp?.[n], lim: g.lim, long, all: g.a[n], tag: g.tag, q: lineOf(g.text, n) };
    }
    else if (g.t === 'multi') {
      const got = g.n.map(n => ans[n]).filter(Boolean), miss = g.a.filter(a => !got.includes(a));
      let k = 0;
      g.n.forEach(n => { const y = ans[n] || '', ok = g.a.includes(y), right = ok ? y : miss[k++]; out[n] = { ok, your: y, right, ex: g.ex, loc: Array.isArray(g.loc) ? g.loc[g.a.indexOf(right)] : g.loc, pp: g.pp, tag: 'multi', q: g.q, o: g.o.map((x, i) => ['ABCDEFG'[i], x]) }; });
    } else for (const q of g.items) {
      const ok = g.t === 'short' ? same(ans[q.n], q.a) : ans[q.n] === q.a;
      const txt = v => !v ? '' : FULL[v] && /ng$/.test(g.t) ? FULL[v] : g.t === 'mcq' ? `${v} ${q.o['ABCD'.indexOf(v)]}` : g.t === 'match' ? `${v} ${g.opts.find(o => o[0] === v)?.[1] || ''}`.trim() : v;
      out[q.n] = { ok, your: txt(ans[q.n]), right: g.t === 'short' ? q.a[0] : txt(q.a), ex: q.ex, loc: q.loc, pp: q.pp, all: g.t === 'short' ? q.a : null, lim: g.lim, val: q.a, o: g.t === 'mcq' ? q.o.map((x, i) => ['ABCD'[i], x]) : g.t === 'match' ? g.opts : /ng$/.test(g.t) ? (g.t === 'tfng' ? ['T', 'F', 'NG'] : ['Y', 'N', 'NG']).map(v => [v, FULL[v]]) : null, tag: g.tag || g.t, q: q.q || lineOf(g.summary || '', q.n) };
    }
    numbers(g).forEach(n => (out[n].g = g));
  }
  return out;
}
const lineOf = (t, n) => (t.split('\n').find(l => l.includes(`[[${n}]]`)) || '').replace(/^[-|#\s]+/, '').replace(/\|/g, ' ').replace(/\[\[(\d+)\]\]/g, (_, x) => +x === n ? '___' : '...').trim().slice(0, 260);

export function record(skill, src, res, title, go) {
  const by = {};
  for (const n in res) {
    const r = res[n];
    (by[r.tag] ||= []).push(r.ok);
    if (!r.ok) addError({ src: `${src}:${n}`, kind: skill, tag: r.tag, q: r.q, your: r.your, right: r.right, ex: r.ex, title, go });
  }
  for (const t in by) mark(`${skill}:${t}`, by[t].filter(Boolean).length, by[t].length);
}
export const toBand = (skill, right, total) => {
  const raw = total === 40 ? right : right / total * 40;
  return (exam.bands[skill].find(([m]) => raw >= m) || [0, 2])[1];
};

export function paintResult(root, res, { onLoc, word = 'Mətndə göstər' } = {}) {
  $$('input, select, .slot, .chip', root).forEach(i => (i.disabled = true));
  $$('[data-q]', root).forEach(el => {
    const ns = (el.dataset.multi || el.dataset.q).split(',');
    const all = ns.map(n => res[n]).filter(Boolean);
    if (!all.length) return;
    const ok = all.every(r => r.ok);
    el.classList.add(ok ? 'right' : 'wrong');
    const d = document.createElement('div');
    d.className = 'verdict';
    d.innerHTML = `<b>${ok ? 'Düz' : 'Səhv'}</b> ${ok ? '' : `Düzgün cavab: <span class="en">${esc(all.map(r => r.right).join(', '))}</span>. `}${md(all[0].ex || '').replace(/^<p>|<\/p>$/g, '')}`;
    if (all[0].loc && onLoc) { const b = document.createElement('button'); b.className = 'link'; b.textContent = word; b.onclick = () => onLoc(all[0].loc); d.append(' ', b); }
    const host = el.closest('.q, li, p, tr') || el;
    if (host.tagName === 'TR') { const tr = document.createElement('tr'); const td = document.createElement('td'); td.colSpan = 9; td.append(d); tr.append(td); host.after(tr); } else host.append(d);
  });
}
