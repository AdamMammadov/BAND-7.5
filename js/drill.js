import { $, $$, esc, shuffle } from './util.js';
import { mark, addError, track } from './store.js';
import { clean } from './quiz.js';
import { keep } from './grammar.js';
import { speak } from './speech.js';
import { openDock } from './dock.js';

const SHORT = [[/\bwon't\b/g, 'will not'], [/\bcan't\b|\bcannot\b/g, 'can not'], [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'], [/'ve\b/g, ' have'], [/\bi'm\b/g, 'i am'], [/\b(it|he|she|that|there|what|where|who|let)'s\b/g, '$1 is']];
export const flat = s => SHORT.reduce((x, [a, b]) => x.replace(a, b), String(s).toLowerCase().replace(/[’‘]/g, "'")).replace(/[.,!?;:"“”]/g, '').replace(/\s+/g, ' ').trim();
const fits = (v, list) => list.some(a => flat(a) === flat(v) || clean(a) === clean(v));
const mix = a => { let b = shuffle(a); for (let i = 0; i < 5 && b.join() === a.join(); i++) b = shuffle(a); return b; };

/* one question at a time; the wrong ones come back at the end until they are right */
export function drill(host, items, { tag = '', src = '', done, quiet } = {}) {
  const todo = [...items], late = [], bad = [];
  let i = 0, first = 0, round = 1;
  const tagOf = q => (typeof tag === 'function' ? tag(q) : tag);

  function next() {
    if (i < todo.length) return draw(todo[i]);
    if (late.length) { round++; todo.splice(0, todo.length, ...late.splice(0)); i = 0; return draw(todo[0]); }
    track('grammar');
    host.innerHTML = '';
    done?.(first, items.length, bad);
  }
  function draw(q) {
    const words = q.order && mix(q.order.replace(/[.!?]$/, '').split(' ')), end = q.order?.match(/[.!?]$/)?.[0] || '';
    const ask = q.order ? 'Cümləni ingiliscə qur' : q.fix ? 'Səhvi tap və cümləni düzgün yaz' : q.o ? 'Düzgün variantı seç' : 'Boşluğu doldur';
    host.innerHTML = `<div class="dr"><div class="prog"><i style="width:${i / todo.length * 100}%"></i></div><p class="mute">${round > 1 ? 'Səhvlərini düzəlt: ' : ''}${i + 1} / ${todo.length}. ${ask}</p>
      <p class="big-q ${q.order ? '' : 'en'}">${esc(q.s).replace(/___/g, '<span class="gap">______</span>')}</p>
      ${q.o ? `<div class="choices">${q.o.map((o, k) => `<button class="en" data-k="${k}">${esc(o)}</button>`).join('')}</div>`
    : q.order ? `<div class="line en" aria-live="polite"></div><div class="tiles en">${words.map((w, k) => `<button class="ghost" data-w="${k}">${esc(w)}</button>`).join('')}</div><p class="row"><button id="ok">Yoxla</button><button class="link" id="ty">Yazmaq istəyirəm</button></p>`
      : `<form class="row"><input type="text" class="en" ${q.fix ? `value="${esc(q.s)}"` : 'style="max-width:300px"'} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cavab"><button>Yoxla</button></form>`}
      <div class="out" aria-live="polite"></div></div>`;
    const form = $('form', host);
    if (q.o) $$('[data-k]', host).forEach(b => (b.onclick = () => { const k = +b.dataset.k; $$('.choices button', host).forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add('ok'); else if (j === k) x.classList.add('no'); }); close(q, k === q.a, q.o[k], q.o[q.a]); }));
    else if (q.order) {
      const line = $('.line', host), got = [];
      const paint = () => { line.innerHTML = got.map((k, j) => `<button class="ghost" data-j="${j}">${esc(words[k])}</button>`).join('') + (got.length === words.length ? end : ''); $$('[data-w]', host).forEach(b => (b.disabled = got.includes(+b.dataset.w))); $$('[data-j]', line).forEach(b => (b.onclick = () => { got.splice(+b.dataset.j, 1); paint(); })); };
      $$('[data-w]', host).forEach(b => (b.onclick = () => { got.push(+b.dataset.w); paint(); if (got.length === words.length) $('#ok', host).focus(); }));
      $('#ok', host).onclick = () => { if (!got.length) return; const v = got.map(k => words[k]).join(' '); close(q, fits(v, [q.order]), v, q.order); };
      $('#ty', host).onclick = () => { $('.tiles', host).remove(); line.outerHTML = '<input type="text" class="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cavab">'; $('#ty', host).remove(); const f = $('input', host), go = () => f.value.trim() && close(q, fits(f.value, [q.order]), f.value, q.order); $('#ok', host).onclick = go; f.onkeydown = e => { if (e.key === 'Enter' && !f.disabled) { e.preventDefault(); e.stopPropagation(); go(); } }; f.focus(); };
      paint();
    } else {
      const f = $('input', form), list = q.fix ? [q.fix] : q.a.split('|');
      form.onsubmit = e => { e.preventDefault(); const v = f.value.trim(); if (!v || (q.fix && flat(v) === flat(q.s) && v === q.s)) return; close(q, fits(v, list) && !(q.fix && v === q.s), v, list[0]); };
      if (innerWidth > 820 || round > 1) f.focus({ preventScroll: true });
    }
  }
  function close(q, ok, your, right) {
    $$('input, form button, #ok, .tiles button, .line button', host).forEach(b => (b.disabled = true));
    $('.gap', host) && ($('.gap', host).outerHTML = `<mark>${esc(right)}</mark>`);
    if (round === 1) { mark(tagOf(q), ok ? 1 : 0); if (ok) first++; else bad.push(q); }
    if (!ok) late.push(q);
    if (!ok && !quiet) addError({ src: src || tagOf(q), kind: 'grammar', tag: tagOf(q), q: q.s, o: q.o, your, right, ex: q.why });
    keep(q, ok);
    const whole = q.order || q.fix || (q.s.includes('___') ? q.s.replace(/___/, right.split(/ \/ |, /)[0]).replace(/___/, right.split(/ \/ |, /)[1] || '') : '');
    $('.out', host).innerHTML = `<div class="verdict ${ok ? 'good' : 'bad'}"><b>${ok ? 'Düz.' : 'Səhv.'}</b> ${ok && !q.fix ? '' : `<span class="en">${esc(right)}</span> `}${esc(q.why || '')}</div><p class="row"><button id="nx">Davam</button><button class="ghost small" id="sy">Dinlə</button>${ok ? '' : `<button class="ghost small" id="ai">AI ilə izah</button>${q.o ? '' : '<button class="link" id="mine">Mənim cavabım da düzdür</button>'}`}</p>`;
    const go = () => { removeEventListener('keydown', key); i++; next(); };
    const key = e => { if (e.key === 'Enter' && !/^(BUTTON|TEXTAREA|INPUT|A|SELECT)$/.test(document.activeElement?.tagName)) go(); };
    addEventListener('keydown', key);
    $('#nx', host).onclick = go;
    $('#sy', host).onclick = () => speak(whole || right);
    $('#ai', host)?.addEventListener('click', () => openDock(`Bu qrammatika sualında səhv etdim. Sual: "${q.s}". Mənim cavabım: "${your}". Düzgün cavab: "${right}". Niyə belədir? Qaydanı sadə izah et və 2 oxşar sual ver.`));
    $('#mine', host)?.addEventListener('click', e => { late.splice(late.indexOf(q), 1); if (round === 1) { first++; bad.splice(bad.indexOf(q), 1); mark(tagOf(q), 1); } keep(q, true); e.target.remove(); });
    $('#nx', host).focus({ preventScroll: true });
    $('.out', host).scrollIntoView({ block: 'nearest' });
  }
  items.length ? next() : done?.(0, 0, []);
}
