import { $, $$, esc, md } from './util.js';
import { S, mark, addError } from './store.js';
import { exam } from '../data/strategy.js';
import { maps } from './charts.js';

export const TAGS = {
  form: 'Form doldurma', notes: 'Qeyd tamamlama', summary: 'Summary doldurma', flow: 'Proses tamamlama', sentence: 'Cümlə tamamlama', short: 'Qısa cavab',
  mcq: 'Multiple choice', multi: 'İki cavab seç', map: 'Xəritə', features: 'Matching features', headings: 'Matching headings', paragraph: 'Hansı abzasda', endings: 'Sentence endings', wordbank: 'Söz bankı ilə summary', tfng: 'True / False / Not Given', ynng: 'Yes / No / Not Given'
};
const INSTR = {
  tfng: 'TRUE: mətn təsdiqləyir. FALSE: mətn əksini deyir. NOT GIVEN: məlumat yoxdur.',
  ynng: 'YES: müəllifin fikrinə uyğundur. NO: ziddir. NOT GIVEN: müəllif bunu demir.',
  mcq: 'Düzgün hərfi seç.', multi: 'İKİ hərf seç.'
};
const FULL = { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN', Y: 'YES', N: 'NO' };

export const clean = s => String(s ?? '').toLowerCase().replace(/[’‘]/g, "'").replace(/[£$€%]/g, '').replace(/[.,;:!?"]+$/g, '').replace(/^(the|a|an)\s+/, '').replace(/\s+/g, ' ').trim();
export const same = (x, list) => { const c = clean(x); return !!c && list.some(a => clean(a) === c); };
const tooLong = (v, lim) => { const max = /ONE WORD/.test(lim) ? 1 : /TWO/.test(lim) ? 2 : 3; const w = clean(v).split(' ').filter(x => !/^\d/.test(x)); return w.length > max; };

const numbers = g => g.t === 'gap' ? Object.keys(g.a).map(Number) : g.t === 'multi' ? g.n : g.items.map(i => i.n);
export const partNums = p => p.groups.flatMap(numbers).sort((a, b) => a - b);

function gapHtml(text, field) {
  const fill = s => esc(s).replace(/\[\[(\d+)\]\]/g, (_, n) => field(+n));
  const out = [];
  let list = [], rows = [];
  const close = () => { if (list.length) out.push(`<ul>${list.join('')}</ul>`); if (rows.length) out.push(`<div class="scroll"><table class="form">${rows.join('')}</table></div>`); list = []; rows = []; };
  for (const l of text.trim().split('\n').map(x => x.trim())) {
    if (l.startsWith('## ')) { close(); out.push(`<h5>${fill(l.slice(3))}</h5>`); }
    else if (l.startsWith('- ')) list.push(`<li>${fill(l.slice(2))}</li>`);
    else if (l.startsWith('|')) rows.push(`<tr>${l.replace(/^\||\|$/g, '').split('|').map((c, i) => i ? `<td>${fill(c.trim())}</td>` : `<th>${fill(c.trim())}</th>`).join('')}</tr>`);
    else if (l) { close(); out.push(`<p>${fill(l)}</p>`); }
  }
  close();
  return out.join('');
}
const input = (n, ans) => `<span class="blank" data-q="${n}"><b>${n}</b><input id="q${n}" data-n="${n}" value="${esc(ans[n] || '')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Sual ${n}"></span>`;
const select = (n, ans, opts) => `<span class="blank" data-q="${n}"><b>${n}</b><select id="q${n}" data-n="${n}" aria-label="Sual ${n}"><option value="">?</option>${opts.map(o => `<option ${ans[n] === o[0] ? 'selected' : ''}>${o[0]}</option>`).join('')}</select></span>`;

export function groupHtml(g, ans) {
  const ns = numbers(g), head = `<header><h4>Suallar ${ns.length > 1 ? `${Math.min(...ns)}-${Math.max(...ns)}` : ns[0]}</h4>`;
  if (g.t === 'gap') return `<section class="q-group">${head}<p>Boşluqları doldur: <strong class="en">${esc(g.lim)}</strong></p></header><div class="en gapbox">${g.title ? `<h4>${esc(g.title)}</h4>` : ''}${gapHtml(g.text, n => input(n, ans))}</div></section>`;
  if (g.t === 'short') return `<section class="q-group">${head}<p>Sualları cavablandır: <strong class="en">${esc(g.lim)}</strong></p></header>${g.items.map(q => `<div class="q" data-q="${q.n}"><p class="en">${esc(q.q)}</p>${input(q.n, ans).replace('class="blank" data-q', 'class="blank" data-b')}</div>`).join('')}</section>`;
  if (g.t === 'mcq') return `<section class="q-group">${head}<p>${INSTR.mcq}</p></header>${g.items.map(q => `<fieldset class="q" data-q="${q.n}"><legend class="en"><b>${q.n}</b> ${esc(q.q)}</legend>${q.o.map((o, i) => opt('radio', q.n, 'ABCD'[i], o, ans[q.n] === 'ABCD'[i])).join('')}</fieldset>`).join('')}</section>`;
  if (g.t === 'multi') return `<section class="q-group">${head}<p>${INSTR.multi}</p></header><fieldset class="q" data-q="${g.n[0]}" data-multi="${g.n.join()}"><legend class="en"><b>${g.n.join(', ')}</b> ${esc(g.q)}</legend>${g.o.map((o, i) => opt('checkbox', g.n[0], 'ABCDEF'[i], o, g.n.some(n => ans[n] === 'ABCDEF'[i]))).join('')}</fieldset></section>`;
  if (g.t === 'tfng' || g.t === 'ynng') {
    const o = g.t === 'tfng' ? ['T', 'F', 'NG'] : ['Y', 'N', 'NG'];
    return `<section class="q-group">${head}<p class="en">${esc(g.lead)}</p><p class="mute">${INSTR[g.t]}</p></header>${g.items.map(q => `<fieldset class="q tf" data-q="${q.n}"><legend class="en"><b>${q.n}</b> ${esc(q.q)}</legend><div class="seg">${o.map(v => `<label><input type="radio" id="q${q.n}${v}" name="q${q.n}" data-n="${q.n}" value="${v}" ${ans[q.n] === v ? 'checked' : ''}><span>${FULL[v]}</span></label>`).join('')}</div></fieldset>`).join('')}</section>`;
  }
  const bank = g.opts.some(o => o[1]) ? `<ul class="bank en">${g.opts.map(o => `<li><b>${o[0]}</b> ${esc(o[1])}</li>`).join('')}</ul>` : '';
  const body = g.summary ? `<div class="en gapbox">${gapHtml(g.summary, n => select(n, ans, g.opts))}</div>` : g.items.map(q => `<div class="q row" data-q="${q.n}"><p class="en">${esc(q.q)}</p>${select(q.n, ans, g.opts).replace('class="blank" data-q', 'class="blank" data-b')}</div>`).join('');
  return `<section class="q-group">${head}<p class="${/^[A-Z][a-z]+ /.test(g.lead) && !/[əğıöüçş]/.test(g.lead) ? 'en' : ''}">${esc(g.lead)}</p></header>${g.map ? `<div class="viz">${maps[g.map]()}</div>` : ''}${bank}${body}</section>`;
}
const opt = (type, n, v, t, on) => `<label class="opt"><input type="${type}" id="q${n}${v}" name="q${n}" data-n="${n}" value="${v}" ${on ? 'checked' : ''}><span class="en"><b>${v}</b> ${esc(t)}</span></label>`;

export function bind(root, ans, changed) {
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
    changed?.();
  });
}

export function grade(part, ans) {
  const out = {};
  for (const g of part.groups) {
    if (g.t === 'gap') for (const n of numbers(g)) {
      const long = ans[n] && tooLong(ans[n], g.lim);
      out[n] = { ok: !long && same(ans[n], g.a[n]), your: ans[n] || '', right: g.a[n][0], ex: (long ? 'Söz limitini aşmısan. ' : '') + (g.ex?.[n] || ''), loc: g.loc?.[n], tag: g.tag, q: lineOf(g.text, n) };
    }
    else if (g.t === 'multi') {
      const got = g.n.map(n => ans[n]).filter(Boolean), miss = g.a.filter(a => !got.includes(a));
      let k = 0;
      g.n.forEach(n => { const y = ans[n] || '', ok = g.a.includes(y); out[n] = { ok, your: y, right: ok ? y : miss[k++], ex: g.ex, tag: 'multi', q: g.q }; });
    } else for (const q of g.items) {
      const ok = g.t === 'short' ? same(ans[q.n], q.a) : ans[q.n] === q.a;
      const txt = v => !v ? '' : FULL[v] && /ng$/.test(g.t) ? FULL[v] : g.t === 'mcq' ? `${v} ${q.o['ABCD'.indexOf(v)]}` : g.t === 'match' ? `${v} ${g.opts.find(o => o[0] === v)?.[1] || ''}`.trim() : v;
      out[q.n] = { ok, your: txt(ans[q.n]), right: g.t === 'short' ? q.a[0] : txt(q.a), ex: q.ex, loc: q.loc, tag: g.tag || g.t, q: q.q || lineOf(g.summary || '', q.n) };
    }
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

export function paintResult(root, res, { onLoc } = {}) {
  $$('input, select', root).forEach(i => (i.disabled = true));
  $$('[data-q]', root).forEach(el => {
    const ns = (el.dataset.multi || el.dataset.q).split(',');
    const all = ns.map(n => res[n]).filter(Boolean);
    if (!all.length) return;
    const ok = all.every(r => r.ok);
    el.classList.add(ok ? 'right' : 'wrong');
    const d = document.createElement('div');
    d.className = 'verdict';
    d.innerHTML = `<b>${ok ? 'Düz' : 'Səhv'}</b> ${ok ? '' : `Düzgün cavab: <span class="en">${esc(all.map(r => r.right).join(', '))}</span>. `}${md(all[0].ex || '').replace(/^<p>|<\/p>$/g, '')}`;
    if (all[0].loc && onLoc) { const b = document.createElement('button'); b.className = 'link'; b.textContent = 'Mətndə göstər'; b.onclick = () => onLoc(all[0].loc); d.append(' ', b); }
    const host = el.closest('.q, li, p, tr') || el;
    if (host.tagName === 'TR') { const tr = document.createElement('tr'); const td = document.createElement('td'); td.colSpan = 3; td.append(d); tr.append(td); host.after(tr); } else host.append(d);
  });
}
