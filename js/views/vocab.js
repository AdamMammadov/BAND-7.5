import { $, $$, esc, toast, shuffle, debounce, icon, day } from '../util.js';
import { S, save, addCard, review, dueCards, track, STEP } from '../store.js';
import { loadDict, all, search, POS } from '../dict.js';
import topics from '../../data/topics.js';
import { speak, hush } from '../speech.js';
import { clean } from '../quiz.js';

const L = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export default async function (el, [a, b]) {
  await loadDict();
  if (a === 'review') return session(el);
  if (a === 'topic') return pack(el, topics.find(t => t.id === b));
  if (a === 'level') return level(el, L.includes(b) ? b : 'B2');
  if (a === 'mine') return mine(el);
  const n = Object.keys(S.cards).length, strong = Object.values(S.cards).filter(c => c.box >= 4).length, left = Math.max(0, S.set.newWords - (S.log[day()]?.newc || 0));
  el.innerHTML = `<header class="top"><h1>Lüğət</h1><p>Kartlar aralıqlı təkrar ilə işləyir: bildiyin söz 1, 3, 7, 16, 35 gün sonra yenidən soruşulur, bilmədiyin isə bu gün qayıdır.</p><p class="row"><a class="btn" href="#/vocab/review">Təkrara başla</a><a class="btn ghost" href="#/vocab/mine">Kartlarım (${n})</a></p></header>
  <div class="figs" style="margin:0 0 36px"><div><b>${dueCards().length}</b>təkrar gözləyir</div><div><b>${left}</b>yeni söz bu gün</div><div><b>${strong}</b>möhkəm öyrənilib</div></div>
  <label class="f" style="max-width:560px"><span>Lüğətdə axtar (ingiliscə və ya azərbaycanca)</span><input type="search" id="s" autocomplete="off" autocapitalize="off"></label><div id="found"></div>
  <div class="grid2" style="margin-top:30px"><section class="blk"><h2>IELTS mövzuları</h2><ul class="list">${topics.map(t => { const k = t.words.filter(w => S.cards[w.w.toLowerCase()]).length; return `<li class="${k === t.words.length ? 'done' : ''}"><a class="item" href="#/vocab/topic/${t.id}"><span class="check"></span><span class="t"><b>${esc(t.az)}</b><small class="en">${esc(t.en)}</small></span><span class="mute">${k}/${t.words.length}</span></a></li>`; }).join('')}</ul></section>
  <section class="blk"><h2>Səviyyə üzrə sözlər</h2><ul class="list">${L.map(l => { const w = all().filter(e => e.lvl === l), k = w.filter(e => S.cards[e.w]).length; return `<li><a class="item" href="#/vocab/level/${l}"><span class="lvl">${l}</span><span class="t"><b>${w.length} söz</b></span><span class="mute">${k ? `${k} kartda` : ''}</span></a></li>`; }).join('')}</ul></section></div>`;
  $('#s').oninput = debounce(async e => {
    const r = await search(e.target.value, 25);
    $('#found').innerHTML = e.target.value.trim() ? (r.length ? rows(r) : '<p class="mute">Lüğətdə tapılmadı. Tərcümə bölməsində online yoxla.</p>') : '';
    bindRows($('#found'), r);
  }, 120);
}
const rows = list => `<ul class="list">${list.map((e, i) => `<li class="item" style="align-items:flex-start"><span class="t"><b class="en" style="font-size:18px">${esc(e.w)}</b> ${e.pos ? `<i class="mute">${POS[e.pos] || ''}</i>` : ''} ${esc(e.az)}${e.ex ? `<small class="en" style="display:block;margin-top:3px">${esc(e.ex)}</small>` : ''}</span><button class="link" data-say="${i}" aria-label="Səsləndir">${icon('sound')}</button><button class="ghost small" data-add="${i}" ${S.cards[e.w.toLowerCase()] ? 'disabled' : ''}>${S.cards[e.w.toLowerCase()] ? 'Kartda' : 'Əlavə et'}</button></li>`).join('')}</ul>`;
function bindRows(host, list) {
  $$('[data-say]', host).forEach(b => (b.onclick = () => { hush(); speak(list[b.dataset.say].w, { rate: 0.9 }); }));
  $$('[data-add]', host).forEach(b => (b.onclick = () => { const e = list[b.dataset.add]; addCard(e.w, e.az, e.ex); b.disabled = true; b.textContent = 'Kartda'; }));
}
function pack(el, t) {
  if (!t) throw new Error('Belə mövzu yoxdur.');
  el.innerHTML = `<header class="top"><p><a href="#/vocab">Lüğət</a></p><h1>${esc(t.az)}</h1><p>Writing və Speaking üçün hazır söz birləşmələri. Tək söz yox, birləşməni bütöv öyrən.</p><p><button id="all">Hamısını kartlara əlavə et</button></p></header><div id="r">${rows(t.words)}</div>`;
  bindRows($('#r'), t.words);
  $('#all').onclick = () => { const n = t.words.filter(w => addCard(w.w, w.az, w.ex, t.id)).length; toast(n ? `${n} birləşmə əlavə olundu` : 'Hamısı artıq kartlardadır'); $$('[data-add]', el).forEach(b => { b.disabled = true; b.textContent = 'Kartda'; }); };
}
function level(el, l) {
  const list = all().filter(e => e.lvl === l).sort((a, b) => a.w.localeCompare(b.w));
  let n = 60, cur = list;
  el.innerHTML = `<header class="top"><p><a href="#/vocab">Lüğət</a></p><h1>${l} sözləri</h1><p>${list.length} söz. Bilmədiklərini kartlara əlavə et.</p></header><div class="tags">${L.map(x => `<a class="btn small ${x === l ? '' : 'ghost'}" href="#/vocab/level/${x}">${x}</a>`).join('')}</div><label class="f" style="max-width:420px"><span>Bu siyahıda axtar</span><input type="search" id="f"></label><div id="r"></div><p><button class="ghost" id="m">Daha 60 söz</button></p>`;
  const draw = () => { const s = cur.slice(0, n); $('#r').innerHTML = rows(s); bindRows($('#r'), s); $('#m').hidden = n >= cur.length; };
  $('#m').onclick = () => { n += 60; draw(); };
  $('#f').oninput = debounce(e => { const q = e.target.value.toLowerCase().trim(); cur = q ? list.filter(x => x.w.includes(q) || x.az.includes(q)) : list; n = 60; draw(); }, 120);
  draw();
}
function mine(el) {
  const draw = q => {
    const ks = Object.keys(S.cards).filter(k => !q || k.includes(q) || S.cards[k].az.toLowerCase().includes(q)).sort((a, b) => S.cards[a].due.localeCompare(S.cards[b].due));
    $('#r').innerHTML = ks.length ? `<ul class="list">${ks.slice(0, 300).map(k => { const c = S.cards[k]; return `<li class="item"><span class="t"><b class="en" style="font-size:18px">${esc(c.w)}</b> ${esc(c.az)}<small style="display:block">${c.box >= STEP.length ? 'öyrənilib' : `mərhələ ${c.box}/${STEP.length}`}, növbəti: ${c.due <= day() ? 'bu gün' : c.due}</small></span><button class="link" data-d="${esc(k)}">Sil</button></li>`; }).join('')}</ul>` : '<p class="mute">Hələ kart yoxdur. İstənilən mətndə sözə toxun və "Sözü saxla" seç.</p>';
    $$('[data-d]', el).forEach(b => (b.onclick = () => { delete S.cards[b.dataset.d]; save(); b.closest('li').remove(); }));
  };
  el.innerHTML = `<header class="top"><p><a href="#/vocab">Lüğət</a></p><h1>Kartlarım</h1><p class="row"><a class="btn" href="#/vocab/review">Təkrara başla</a><button class="ghost" id="ex">Anki üçün yüklə</button></p></header><label class="f" style="max-width:420px"><span>Axtar</span><input type="search" id="f"></label><div id="r"></div>`;
  $('#f').oninput = debounce(e => draw(e.target.value.toLowerCase().trim()), 120);
  $('#ex').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([Object.values(S.cards).map(c => [c.w, c.az, c.ex].map(x => String(x || '').replace(/[\t\n]/g, ' ')).join('\t')).join('\n')], { type: 'text/plain' }));
    a.download = 'band75-sozler.txt';
    a.click();
  };
  draw('');
}

function fresh(n) {
  if (n <= 0) return [];
  const lv = L.indexOf(S.level || 'B1'), want = [L[lv], L[Math.min(5, lv + 1)]];
  const col = shuffle(topics.flatMap(t => t.words)).filter(w => !S.cards[w.w.toLowerCase()]).slice(0, Math.ceil(n / 3));
  const dic = shuffle(all().filter(e => want.includes(e.lvl) && e.ex && e.w.length > 3 && !S.cards[e.w])).slice(0, n - col.length);
  return shuffle([...col, ...dic]).map(e => ({ nw: e, k: e.w.toLowerCase() }));
}
function session(el) {
  let q = [...shuffle(dueCards()).slice(0, 60).map(k => ({ k })), ...fresh(S.set.newWords - (S.log[day()]?.newc || 0))];
  const total = q.length;
  let done = 0, ok = 0, keys = null;
  if (!total) { el.innerHTML = '<header class="top"><h1>Bu günlük bitdi</h1><p>Vaxtı çatmış kart qalmayıb. Əlavə söz istəyirsənsə, mövzu və ya səviyyə siyahısından seç.</p><p><a class="btn" href="#/vocab">Lüğətə qayıt</a></p></header>'; return; }
  el.innerHTML = '<header class="top"><p><a href="#/vocab">Bitir</a></p><h1>Söz kartları</h1></header><div class="prog"><i></i></div><div class="flash" id="f"></div><div id="c"></div>';
  const others = (f, me) => shuffle([...Object.values(S.cards).map(f), ...shuffle(all().filter(e => ['B1', 'B2', 'C1'].includes(e.lvl))).slice(0, 30).map(f)].filter(x => x && x !== me)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
  const first = s => s.split(',').slice(0, 2).join(',');
  const next = () => {
    keys = null;
    $('.prog i', el).style.width = `${done / total * 100}%`;
    if (!q.length) { el.innerHTML = `<header class="top"><h1>Hazırdır</h1><p>${done} kart keçdin, ilk dəfədən ${ok} düzgün cavab.</p><p class="row"><a class="btn" href="#/">Bugünkü plan</a><a class="btn ghost" href="#/vocab">Lüğət</a></p></header>`; return; }
    const x = q.shift();
    if (x.nw && !S.cards[x.k]) return intro(x);
    const c = S.cards[x.k];
    if (!c) return next();
    c.box < 2 ? choose(x, c, 'az') : c.box === 2 ? choose(x, c, 'w') : type(x, c);
  };
  const face = (w, az, ex) => { $('#f').innerHTML = `<div class="w en">${esc(w)} <button class="link" id="sp" aria-label="Səsləndir">${icon('sound')}</button></div>${az ? `<div class="az">${esc(az)}</div>` : ''}${ex ? `<div class="ex en">${esc(ex)}</div>` : ''}`; $('#sp').onclick = () => { hush(); speak(w, { rate: 0.9 }); }; };
  const intro = x => {
    face(x.nw.w, x.nw.az, x.nw.ex);
    speak(x.nw.w, { rate: 0.9 });
    $('#c').innerHTML = '<p class="mute">Yeni söz. Nümunəni oxu, sonra soruşulacaq.</p><p class="row"><button id="a">Öyrənirəm</button><button class="ghost" id="b">Bunu bilirəm</button></p>';
    const add = () => { addCard(x.nw.w, x.nw.az, x.nw.ex, 'gündəlik'); track('newc'); };
    $('#a').onclick = () => { add(); q.splice(Math.min(3, q.length), 0, { k: x.k }); next(); };
    $('#b').onclick = () => { add(); Object.assign(S.cards[x.k], { box: STEP.length - 1, due: day(new Date(Date.now() + 35 * 864e5)) }); save(); done++; ok++; next(); };
    keys = { 1: '#a', 2: '#b', Enter: '#a' };
  };
  const after = (x, c, good) => {
    if (!x.re) { done++; if (good) ok++; }
    if (!(x.re && good)) review(x.k, good ? 2 : 0); else review(x.k, 1);
    if (!good) q.splice(Math.min(4, q.length), 0, { k: x.k, re: true });
    face(c.w, c.az, c.ex);
    hush();
    speak(c.w, { rate: 0.9 });
    $('#c').insertAdjacentHTML('beforeend', `<p class="row" style="margin-top:14px"><b class="${good ? '' : 'bad'}">${good ? 'Düz' : 'Səhv'}</b><button id="n">Növbəti</button></p>`);
    $('#n').onclick = next;
    keys = { Enter: '#n' };
  };
  const choose = (x, c, f) => {
    const me = f === 'az' ? first(c.az) : c.w, opts = shuffle([me, ...others(e => (f === 'az' ? first(e.az || '') : e.w), me)]);
    if (f === 'az') { face(c.w); speak(c.w, { rate: 0.9 }); } else $('#f').innerHTML = `<div class="az" style="font-size:26px">${esc(c.az)}</div><div class="mute">İngiliscəsini seç</div>`;
    $('#c').innerHTML = `<div class="choices">${opts.map((o, i) => `<button data-o="${i}" class="${f === 'az' ? '' : 'en'}">${esc(o)}</button>`).join('')}</div>`;
    $$('[data-o]', el).forEach(b => (b.onclick = () => { const v = opts[b.dataset.o]; $$('[data-o]', el).forEach(z => { z.disabled = true; if (opts[z.dataset.o] === me) z.classList.add('ok'); else if (z === b) z.classList.add('no'); }); after(x, c, v === me); }));
    keys = Object.fromEntries(opts.map((_, i) => [i + 1, `[data-o="${i}"]`]));
  };
  const type = (x, c) => {
    const gap = c.ex && new RegExp(`\\b${c.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(c.ex) ? c.ex.replace(new RegExp(c.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '______') : '';
    $('#f').innerHTML = `<div class="az" style="font-size:26px">${esc(c.az)}</div>${gap ? `<div class="ex en">${esc(gap)}</div>` : ''}<div class="mute">İngiliscə yaz</div>`;
    $('#c').innerHTML = '<form class="row" id="t"><input type="text" style="max-width:360px" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="İngiliscə"><button>Yoxla</button></form>';
    const i = $('#t input');
    i.focus();
    $('#t').onsubmit = e => { e.preventDefault(); if (!i.value.trim() || i.disabled) return; i.disabled = true; $('#t button').disabled = true; after(x, c, clean(i.value) === clean(c.w)); $('#n').focus(); };
  };
  const onKey = e => { if (/INPUT|TEXTAREA|BUTTON|A/.test(e.target.tagName) && e.key === 'Enter' || /INPUT|TEXTAREA/.test(e.target.tagName)) return; const s = keys?.[e.key]; if (s) { e.preventDefault(); $(s, el)?.click(); } };
  document.addEventListener('keydown', onKey);
  next();
  return () => { document.removeEventListener('keydown', onKey); hush(); };
}
