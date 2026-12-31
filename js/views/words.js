import { $, $$, esc, toast, shuffle, icon, day } from '../util.js';
import { S, save } from '../store.js';
import { posName } from '../dict.js';
import { LEVELS, THEMES, loadCourse, courseWords, group, wordsOf, findSet, themeParts, share, bits, known, learn, setKnown, first, gap, total } from '../words.js';
import { speak, hush } from '../speech.js';
import { clean } from '../quiz.js';
import { openDock } from '../dock.js';
import { autoNote } from '../auto.js';

const pct = p => `${Math.round(p * 100)}%`;
const say = w => { hush(); speak(w, { rate: 0.9 }); };
export const cells = p => `<div class="sets">${p.sets.map((s, i) => { const x = share(s); return `<a href="#/vocab/set/${p.id}-${i + 1}" class="${x === 1 ? 'full' : ''}" aria-label="${esc(p.t)}, dəst ${i + 1}, ${pct(x)}">${i + 1}<small>${x ? pct(x) : `${s.length} söz`}</small><i style="width:${x * 100}%"></i></a>`; }).join('')}</div>`;

/* ---- one set of about twenty words ---- */
export async function setPage(el, id) {
  await loadCourse();
  const x = findSet(id);
  if (!x) throw new Error('Belə söz dəsti yoxdur.');
  const { words, part, n, next } = x, title = `${part.t}${part.sets.length > 1 ? ` ${n}` : ''}`, home = LEVELS.includes(x.g) ? `#/vocab/level/${x.g}` : `#/vocab/${x.g}`;
  let stop = () => {};
  const show = () => {
    stop(); stop = () => {};
    const p = share(words), left = words.filter(w => !known(w.w)), none = !p;
    el.innerHTML = `<header class="top"><p class="row"><a href="${home}">Bütün dəstlər</a>${LEVELS.includes(x.g) ? `<span class="lvl">${x.g}</span>` : ''}</p><h1>${esc(title)}</h1><div class="prog"><i style="width:${p * 100}%"></i></div><p class="mute">${p === 1 ? 'Dəst 100%-dir. Sözlər təkrar kartlarına düşüb, istəsən yenidən işlə.' : `${pct(p)}. Hər söz üç dəfə yoxlanır: mənası, eşidib yazmaq, cümlədə işlətmək.`}</p>
      <p class="row">${left.length ? `<button data-m="learn">${none ? 'Öyrənməyə başla' : `Davam et (${left.length} söz)`}</button>` : `<button data-m="again">Yenidən işlə</button>`}${none ? '<button class="ghost" data-m="quick">Bunları bilirəm, yoxla</button>' : ''}${next ? `<a class="btn ghost" href="#/vocab/set/${next}">Növbəti dəst</a>` : ''}</p></header>
      <div class="tags"><button data-m="az">Mənasını seç</button><button data-m="hear">Eşit və yaz</button><button data-m="gap">Cümlədə işlət</button><button data-m="write">Azərbaycancadan yaz</button><button id="hid" aria-pressed="false">Tərcüməni gizlət</button><button id="aiw">AI ilə işlə</button></div>
      <ul class="wtab">${words.map((e, i) => row(e, i)).join('')}</ul>`;
    $$('[data-say]', el).forEach(b => (b.onclick = () => say(b.dataset.x ? words[b.dataset.say].ex : words[b.dataset.say].w)));
    $$('[data-kn]', el).forEach(b => (b.onclick = () => { const e = words[b.dataset.kn], on = !known(e.w); setKnown(e, on); show(); $(`[data-kn="${b.dataset.kn}"]`, el).focus({ preventScroll: true }); }));
    $$('[data-m]', el).forEach(b => (b.onclick = () => start(b.dataset.m)));
    $('#hid').onclick = e => { const on = el.classList.toggle('noaz'); e.target.setAttribute('aria-pressed', on); };
    $('#aiw').onclick = () => openDock(`Mən bu ingilis sözlərini öyrənirəm: ${words.map(w => w.w).join(', ')}. Bu sözlərdən 8-10-nu işlədərək ${LEVELS.includes(x.g) ? x.g : 'B2'} səviyyəli qısa mətn yaz, sonra mənə bu sözlərlə bir-bir cümlə qurdur və səhvlərimi düzəlt.`);
  };
  const row = (e, i) => { const b = bits(e.w); return `<li><div class="w"><b class="en">${esc(e.w)}</b> <button class="link" data-say="${i}" aria-label="${esc(e.w)} sözünü səsləndir">${icon('sound')}</button><small>${e.ipa ? `/${esc(e.ipa)}/ ` : ''}${e.pos ? posName(e.pos) : ''}</small><span class="dots" aria-label="${(b & 1) + (b >> 1 & 1) + (b >> 2 & 1)} / 3"><i class="${b & 1 ? 'on' : ''}"></i><i class="${b & 2 ? 'on' : ''}"></i><i class="${b & 4 ? 'on' : ''}"></i></span></div><div class="m"><span class="az">${esc(e.az)}</span>${e.ex ? `<span class="en">${esc(e.ex)} <button class="link" data-say="${i}" data-x="1" aria-label="Cümləni səsləndir">${icon('sound')}</button></span>` : ''}${e.exaz ? `<small class="xaz">${esc(e.exaz)}</small>` : ''}${e.col ? `<small class="en">${esc(e.col.replace(/;\s*/g, ' · '))}</small>` : ''}</div><button class="ghost small" data-kn="${i}">${known(e.w) ? 'Bilirəm' : 'Bilirəm?'}</button></li>`; };
  const start = m => {
    let list;
    if (m === 'learn') list = words.filter(w => !known(w.w)).flatMap(e => [1, 2, 4].filter(b => !(bits(e.w) & b)).map(b => ({ e, b, fresh: b === 1 && !(S.voc[e.w.toLowerCase()] >= 0) })));
    else if (m === 'again') list = words.flatMap(e => [{ e, b: 2 }, { e, b: 4 }]);
    else if (m === 'quick') list = words.map(e => ({ e, b: 1, quick: true }));
    else list = words.map(e => ({ e, b: { az: 1, hear: 2, gap: 4, write: 4 }[m], az: m === 'write' }));
    if (m === 'learn') list = weave(list); else list = shuffle(list);
    el.innerHTML = `<header class="top"><p><button class="link" id="out">Dəstə qayıt</button></p><h1>${esc(title)}</h1></header><div id="play"></div>`;
    $('#out').onclick = show;
    stop = play($('#play'), list, words, (r, k, bad) => {
      const p = share(words);
      if (bad.length) autoNote(`v:${id}`, `Sözlər: ${title}`, bad.map(e => ({ q: e.w, right: e.az, ex: e.ex })), { tag: 'sözlər' });
      $('#play').innerHTML = `<div class="card"><h2>${r} / ${k} ilk cəhddə düz</h2><p>Dəst ${pct(p)}.${bad.length ? ' Çətin sözlər qeyd dəftərinə yazıldı və təkrar kartlarında qalacaq.' : ''}</p>${bad.length ? `<ul class="plain">${bad.map(e => `<li><b class="en">${esc(e.w)}</b> ${esc(e.az)}</li>`).join('')}</ul>` : ''}<p class="row">${p < 1 ? '<button id="go">Davam et</button>' : next ? `<a class="btn" href="#/vocab/set/${next}">Növbəti dəst</a>` : ''}<button class="ghost" id="bk">Dəstə qayıt</button></p></div>`;
      $('#go')?.addEventListener('click', () => start('learn'));
      $('#bk').onclick = show;
    });
    scrollTo(0, 0);
  };
  show();
  return () => { stop(); hush(); el.classList.remove('noaz'); };
}
/* five words at a time, each word goes through its steps with others in between */
function weave(list) {
  const by = new Map();
  for (const q of list) by.set(q.e, [...(by.get(q.e) || []), q]);
  const ws = [...by.values()], out = [];
  for (let i = 0; i < ws.length; i += 5) { const g = ws.slice(i, i + 5); for (let k = 0; k < 3; k++) out.push(...(k ? shuffle(g) : g).filter(x => x[k]).map(x => x[k])); }
  return out;
}

/* ---- question runner ---- */
function play(host, list, pool, done) {
  const todo = [...list], seen = new Set(), bad = new Set(), size = list.length;
  let ok = 0, k = 0, keys = null, over = false;
  const next = () => {
    keys = null;
    if (!todo.length) { over = true; removeEventListener('keydown', onKey); return done(ok, size, [...bad]); }
    const q = todo.shift();
    if (q.fresh) { q.fresh = false; return intro(q); }
    draw(q);
  };
  const head = t => `<div class="prog"><i style="width:${Math.min(100, k / size * 100)}%"></i></div><p class="mute">${Math.min(k + 1, size)} / ${size}. ${t}</p>`;
  const intro = q => {
    const e = q.e;
    host.innerHTML = `${head('Yeni söz')}<div class="flash"><div class="w en">${esc(e.w)} <button class="link" id="sp" aria-label="Səsləndir">${icon('sound')}</button></div>${e.ipa ? `<div class="mute">/${esc(e.ipa)}/</div>` : ''}<div class="az">${esc(e.az)}</div>${e.ex ? `<div class="ex en">${esc(e.ex)}</div>` : ''}${e.exaz ? `<div class="mute">${esc(e.exaz)}</div>` : ''}${e.col ? `<div class="ex en">${esc(e.col.replace(/;\s*/g, ' · '))}</div>` : ''}</div><p class="row"><button id="a">Yadda saxladım</button><button class="ghost" id="b">Bunu bilirəm</button></p>`;
    say(e.w);
    $('#sp').onclick = () => say(e.w);
    $('#a').onclick = () => { todo.splice(Math.min(4, todo.length), 0, q); next(); };
    $('#b').onclick = () => { setKnown(e); const n = todo.length; for (let i = todo.length - 1; i >= 0; i--) if (todo[i].e === e) todo.splice(i, 1); k += n - todo.length + 1; ok += n - todo.length + 1; next(); };
    keys = { Enter: '#a', 1: '#a', 2: '#b' };
    $('#a').focus({ preventScroll: true });
  };
  const close = (q, right, form) => {
    const e = q.e, firstTry = !seen.has(q);
    seen.add(q);
    if (firstTry) { k++; if (right) ok++; else bad.add(e); }
    if (q.quick) { if (right) setKnown(e); else learn(e, 1, false); }
    else if (firstTry || right) learn(e, q.b, right);
    if (!right && !q.quick) todo.splice(Math.min(4, todo.length), 0, q);
    $$('input, form button, .choices button', host).forEach(b => (b.disabled = true));
    $('.out', host).innerHTML = `<div class="verdict ${right ? 'good' : 'bad'}"><b>${right ? 'Düz.' : 'Səhv.'}</b> <span class="en">${esc(form || e.w)}</span> ${e.ipa ? `/${esc(e.ipa)}/ ` : ''}${esc(e.az)}${e.ex ? `<br><span class="en">${esc(e.ex)}</span>` : ''}${e.exaz ? `<br><small>${esc(e.exaz)}</small>` : ''}</div><p class="row"><button id="nx">Davam</button><button class="ghost small" id="sy">Dinlə</button></p>`;
    if (q.b !== 2) say(e.w);
    $('#nx').onclick = next;
    $('#sy').onclick = () => say(e.ex || e.w);
    keys = { Enter: '#nx' };
    $('#nx').focus({ preventScroll: true });
    $('.out', host).scrollIntoView({ block: 'nearest' });
  };
  const draw = q => {
    const e = q.e, g = q.b === 4 && !q.az ? gap(e) : null;
    if (q.b === 1) {
      const me = first(e.az), same = shuffle([...pool, ...shuffle(courseWords()).slice(0, 60)].filter(x => x.w !== e.w && x.pos === e.pos)), rest = shuffle(courseWords()).slice(0, 20);
      const opts = shuffle([me, ...[...new Set([...same, ...rest].map(x => first(x.az)))].filter(a => a && a !== me && !e.az.includes(a)).slice(0, 3)]);
      host.innerHTML = `${head('Mənasını seç')}<p class="big-q en">${esc(e.w)} <button class="link" id="sp" aria-label="Səsləndir">${icon('sound')}</button></p><div class="choices">${opts.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}${q.quick ? '<button data-o="9">Bilmirəm</button>' : ''}</div><div class="out" aria-live="polite"></div>`;
      say(e.w);
      $('#sp').onclick = () => say(e.w);
      $$('[data-o]', host).forEach(b => (b.onclick = () => { const v = opts[b.dataset.o]; $$('[data-o]', host).forEach(z => { if (opts[z.dataset.o] === me) z.classList.add('ok'); else if (z === b) z.classList.add('no'); }); close(q, v === me); }));
      keys = Object.fromEntries(opts.map((_, i) => [i + 1, `[data-o="${i}"]`]));
      return;
    }
    const form = g ? g.form : e.w;
    const body = q.b === 2 ? `<p class="big-q"><button id="sp">${icon('sound')} Dinlə</button></p><p class="mute">${esc(first(e.az))}${'speechSynthesis' in window ? '' : `, /${esc(e.ipa)}/`}</p>`
      : g ? `<p class="big-q en">${esc(g.before)}<span class="gap">______</span>${esc(g.after)}</p><p class="mute">${esc(e.az)}. İlk hərf: <b class="en">${esc(form[0].toLowerCase())}</b>${form.toLowerCase() === e.w.toLowerCase() ? '' : ', sözün forması dəyişib'}</p>`
        : `<p class="big-q">${esc(e.az)}</p><p class="mute">İlk hərf: <b class="en">${esc(e.w[0].toLowerCase())}</b>, ${e.w.length} hərf</p>`;
    host.innerHTML = `${head(q.b === 2 ? 'Eşit və yaz' : g ? 'Cümləni tamamla' : 'İngiliscə yaz')}${body}<form class="row"><input type="text" class="en" style="max-width:320px" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Söz"><button>Yoxla</button><button type="button" class="link" id="idk">Bilmirəm</button></form><div class="out" aria-live="polite"></div>`;
    if (q.b === 2) { say(e.w); $('#sp').onclick = () => { say(e.w); $('input', host).focus(); }; }
    const f = $('input', host);
    $('form', host).onsubmit = ev => { ev.preventDefault(); if (f.disabled || !f.value.trim()) return; close(q, clean(f.value) === clean(form) || (!g && clean(f.value) === clean(e.w)), form); };
    $('#idk').onclick = () => close(q, false, form);
    f.focus({ preventScroll: true });
  };
  const onKey = ev => { if (/INPUT|TEXTAREA/.test(ev.target.tagName) || (ev.key === 'Enter' && /BUTTON|A/.test(ev.target.tagName))) return; const s = keys?.[ev.key]; if (s && $(s, host)) { ev.preventDefault(); $(s, host).click(); } };
  addEventListener('keydown', onKey);
  next();
  return () => { if (!over) removeEventListener('keydown', onKey); };
}

/* ---- lists of sets ---- */
export async function theme(el, i) {
  await loadCourse();
  i = +i;
  const ps = THEMES[i] ? themeParts(i) : [];
  if (!ps.length) throw new Error('Belə mövzu yoxdur.');
  el.innerHTML = `<header class="top"><p><a href="#/vocab">Lüğət</a></p><h1>${THEMES[i]}</h1><p>${ps.reduce((s, x) => s + x.p.words.length, 0)} söz, asandan çətinə.</p></header>${ps.map(x => `<section class="blk"><h2>${x.l}</h2>${cells(x.p)}</section>`).join('')}`;
}
export async function groupPage(el, g) {
  await loadCourse();
  const ps = group(g), w = wordsOf(g), info = { academic: ['Akademik sözlər', 'Reading mətnlərində və Writing cavablarında ən çox rast gəlinən akademik sözlər. Siyahı: New Academic Word List.'], ielts: ['IELTS mövzuları', 'Writing Task 2 və Speaking üçün mövzu-mövzu hazır söz birləşmələri. Birləşməni bütöv öyrən.'] }[g];
  el.innerHTML = `<header class="top"><p><a href="#/vocab">Lüğət</a></p><h1>${info[0]}</h1><p>${info[1]}</p><p class="mute">${w.length} söz, ${pct(share(w))}</p></header>${ps.map(p => `<section class="blk"><h3 style="margin-bottom:8px">${esc(p.t)}</h3>${cells(p)}</section>`).join('')}`;
}

/* ---- how many words do I know ---- */
export async function sizeTest(el) {
  await loadCourse();
  const N = 12, qs = shuffle(LEVELS.flatMap(l => shuffle(courseWords().filter(e => e.lvl === l && e.az && e.w.length > 2)).slice(0, N)));
  const hits = Object.fromEntries(LEVELS.map(l => [l, 0]));
  let i = 0;
  el.innerHTML = `<header class="top"><p><a href="#/vocab">Lüğət</a></p><h1>Söz ehtiyatı testi</h1><p>${qs.length} söz, təxminən 6 dəqiqə. Təxmin etmə: bilmədiyin sözdə "Bilmirəm" seç, onda nəticə dəqiq olar.</p></header><div id="q"></div>`;
  const draw = () => {
    if (i >= qs.length) return end();
    const e = qs[i], me = first(e.az), opts = shuffle([me, ...[...new Set(shuffle(courseWords().filter(x => x.lvl === e.lvl && x.pos === e.pos)).slice(0, 12).map(x => first(x.az)))].filter(a => a !== me && !e.az.includes(a)).slice(0, 3)]);
    $('#q').innerHTML = `<div class="prog"><i style="width:${i / qs.length * 100}%"></i></div><p class="mute">${i + 1} / ${qs.length}</p><p class="big-q en">${esc(e.w)}</p><div class="choices">${opts.map((o, k) => `<button data-o="${k}">${esc(o)}</button>`).join('')}<button data-o="9">Bilmirəm</button></div>`;
    $$('[data-o]', el).forEach(b => (b.onclick = () => { if (opts[b.dataset.o] === me) hits[e.lvl]++; i++; draw(); }));
  };
  const end = () => {
    /* one lucky guess in four is taken off */
    const rate = LEVELS.map(l => { const c = hits[l], wrong = N - c; return { l, p: Math.max(0, Math.min(1, (c - wrong / 12) / N)), n: courseWords().filter(e => e.lvl === l).length }; });
    const sum = Math.round(rate.reduce((s, x) => s + x.p * x.n, 0) / 50) * 50, weak = rate.find(x => x.p < 0.8) || rate[5];
    S.vsize.push({ date: day(), n: sum, r: rate.map(x => Math.round(x.p * 100)) });
    S.vsize = S.vsize.slice(-30);
    S.set.vlvl = weak.l;
    save();
    $('#q').innerHTML = `<div class="card"><h2>Təxminən ${sum} söz bilirsən</h2><p>Kursdakı ${total()} sözdən. IELTS 7 üçün B2 sözlərinin ən azı 80%-i, C1 sözlərinin yarısı lazımdır.</p><table class="two">${rate.map(x => `<tr><td><span class="lvl">${x.l}</span></td><td><div class="prog" style="margin:6px 0"><i style="width:${x.p * 100}%"></i></div></td><td>${pct(x.p)}</td></tr>`).join('')}</table><p><b>Buradan başla: ${weak.l}.</b> Bu səviyyədə sözlərin ${pct(1 - weak.p)}-i hələ boşluqdur.</p><p class="row"><a class="btn" href="#/vocab/level/${weak.l}">${weak.l} dəstlərinə keç</a><a class="btn ghost" href="#/vocab">Lüğət</a></p></div>`;
    toast('Nəticə yadda saxlandı');
  };
  draw();
}
