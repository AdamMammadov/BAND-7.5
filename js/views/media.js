import { $, $$, esc, mmss, toast, icon } from '../util.js';
import { S, save, track, addCard, mark } from '../store.js';
import { player, reader } from '../player.js';
import { lines, lineTimes } from '../tests.js';
import { feeds, links } from '../../data/podcasts.js';

const TABS = { '': 'Podcastlar', read: 'Məqalə və hekayə', bbc: 'BBC podcastları', books: 'Səsli kitablar', links: 'Başqa mənbələr' };
const json = (u, m) => fetch(u).then(r => { if (!r.ok) throw new Error(m); return r.json(); });
const head = tab => `<header class="top"><h1>Podcast və səsli kitab</h1><p>${{ '': 'IELTS tələbəsi üçün yazılmış söhbətlər: mətni, sözləri və sualları ilə. Offline da işləyir.', read: 'Səslə oxunan məqalələr, hekayələr və şəxsi esselər. Oxuya-oxuya dinlə, sözə toxun.', bbc: 'Buraxılışlar birbaşa BBC-dən gəlir, siyahı özü yenilənir. İnternet lazımdır.', books: 'LibriVox könüllülərinin oxuduğu klassik əsərlər. Pulsuzdur, internet lazımdır.', links: 'Bu səhifələr öz saytında açılır.' }[tab]}</p></header><div class="tags">${Object.entries(TABS).map(([k, t]) => `<a class="btn small ${k === tab ? '' : 'ghost'}" href="#/media${k && `/${k}`}">${t}</a>`).join('')}</div>`;

const when = d => `${d.getDate()} ${['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'][d.getMonth()]} ${d.getFullYear()}`;
export default async function (el, [a = '', b, c]) {
  if (/^[PAS]\d/.test(a)) return episode(el, a);
  if (a === 'bbc') return b ? feed(el, b) : show(el, 'bbc', feeds.map(f => ({ h: `bbc/${f.id}`, t: f.t, s: f.az, lvl: f.lvl })));
  if (a === 'books') return b ? listen(el, b, c) : show(el, 'books', (await json('data/audiobooks.json', 'Siyahı yüklənmədi.')).map(x => { const at = S.read[`ab:${x.k}`]; return { h: `books/${x.k}`, t: x.t, s: `${x.by}, ${hours(x.len)}`, lvl: x.lvl, m: at ? `${at.ch + 1}/${x.ch.length}` : '' }; }));
  if (a === 'links') { el.innerHTML = `${head('links')}<ul class="list" style="max-width:760px">${links.map(l => `<li><a class="item" href="${l[2]}" target="_blank" rel="noopener"><span class="lvl">${l[1]}</span><span class="t"><b class="en">${esc(l[0])}</b><small>${esc(l[3])}</small></span></a></li>`).join('')}</ul>`; return; }
  const all = await json('data/pod.json', 'Siyahı yüklənmədi.');
  const row = p => ({ h: p.id, t: p.title, s: p.az, lvl: p.lvl, m: `${Math.max(1, Math.round(p.words / 150))} dəq`, done: S.seen[`p:${p.id}`] });
  if (a === 'read') {
    show(el, 'read', all.filter(p => p.kind === 'essay').map(row), 'Məqalə və esselər');
    el.insertAdjacentHTML('beforeend', `<h2 style="margin-top:34px">Hekayələr</h2>${list(all.filter(p => p.kind === 'story').map(row))}<p style="margin-top:24px"><a class="btn ghost" href="#/writing/essays">IELTS model esseləri</a> <a class="btn ghost" href="#/library">Tam kitablar</a></p>`);
    return;
  }
  show(el, '', all.filter(p => p.kind === 'talk').map(row));
}
const hours = s => (s < 3600 ? `${Math.round(s / 60)} dəq` : `${Math.floor(s / 3600)} saat ${Math.round(s % 3600 / 60)} dəq`);
const list = l => `<ul class="list" style="max-width:760px">${l.map(x => `<li class="${x.done ? 'done' : ''}"><a class="item" href="#/media/${x.h}"><span class="lvl">${esc(x.lvl)}</span><span class="t"><b class="en">${esc(x.t)}</b><small>${esc(x.s)}</small></span>${x.m ? `<span class="mute">${x.m}</span>` : ''}</a></li>`).join('')}</ul>`;
function show(el, tab, l, h) { el.innerHTML = `${head(tab)}${h ? `<h2>${h}</h2>` : ''}${list(l)}`; }

async function episode(el, id) {
  const p = await json(`data/pod/${id}.json`, 'Bu buraxılış yüklənmədi. İnterneti yoxla və ya Ayarlardan offline üçün yüklə.');
  const ls = p.parts.map(x => lines(x)), talk = p.kind === 'talk';
  let pl, now = -1, k = 0;
  el.innerHTML = `<header class="top"><p><a href="#/media${talk ? '' : '/read'}">${talk ? 'Podcastlar' : 'Məqalə və hekayə'}</a></p><h1 class="en">${esc(p.title)}</h1><p>${p.by ? `${esc(p.by)}. ` : ''}${esc(p.az)}</p></header><div class="stick" id="pl"></div>
  ${talk ? '<p class="mute">Əvvəl mətnsiz dinlə və sualları cavabla, sonra mətni açıb qaçırdığın yerləri tap.</p>' : ''}<div class="work pod"><div><p class="row"><button class="ghost small" id="tx" aria-expanded="${!talk}">${talk ? 'Mətni göstər' : 'Mətni gizlət'}</button></p><div class="script" ${talk ? 'hidden' : ''}></div></div><div>
  ${p.quiz ? `<section class="blk"><h2>Nə eşitdin?</h2><div id="qz">${p.quiz.map((q, i) => `<fieldset class="q" data-q="${i}"><legend class="en">${i + 1}. ${esc(q.q)}</legend>${q.o.map((o, j) => `<label class="opt en"><input type="radio" name="q${i}" value="${j}"> <span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}</div><p class="row"><button id="chk">Yoxla</button><span id="sc" aria-live="polite"></span></p></section>` : ''}
  ${p.words ? `<section class="blk"><h2>Sözlər və ifadələr</h2><ul class="list">${p.words.map((w, i) => `<li class="item"><span class="t"><b class="en">${esc(w[0])}</b> ${esc(w[1])}</span><button class="ghost small" data-c="${i}" ${S.cards[w[0].toLowerCase()] ? 'disabled' : ''}>${S.cards[w[0].toLowerCase()] ? 'Kartda' : 'Karta'}</button></li>`).join('')}</ul></section>` : ''}
  <label class="f"><span>Qeydlərin</span><textarea id="n" rows="5">${esc(S.draft[`p:${id}`]?.text || '')}</textarea></label></div></div>`;
  const sc = $('.script', el);
  const at = i => $$('p', sc).forEach((x, j) => x.classList.toggle('now', j === i));
  async function part(i) {
    k = i;
    now = -1;
    pl?.stop();
    const L = ls[i], t = await lineTimes(`${id}-${i + 1}`).catch(() => null);
    sc.innerHTML = L.map((l, j) => (talk ? `<p><b role="button" tabindex="0" data-j="${j}">${esc(p.parts[i].names?.[l.who] || l.who)}</b><span class="en">${esc(l.t)}</span></p>` : `<p class="solo"><button class="link" data-j="${j}" aria-label="Buradan oxut">${icon('sound')}</button><span class="en">${esc(l.t)}</span></p>`)).join('');
    if (t?.length) {
      pl = player($('#pl'), `audio/${id}-${i + 1}.mp3`, { onTime: s => { const j = t.findIndex((x, q) => s >= x[0] - 0.2 && s < (t[q + 1]?.[0] ?? 1e9) - 0.2); if (j !== now) { now = j; at(j); if (!sc.hidden && !pl.audio.paused) $$('p', sc)[j]?.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, onEnd: () => { S.seen[`p:${id}`] = 1; track('podcast'); save(); } });
      const r = S.read[`p:${id}`];
      if (r > 5) pl.audio.addEventListener('loadedmetadata', () => { if (r < pl.audio.duration - 8) pl.audio.currentTime = r; }, { once: true });
    } else pl = reader($('#pl'), p.parts[i], L, { onLine: at, onEnd: () => { S.seen[`p:${id}`] = 1; save(); } });
    $$('[data-j]', sc).forEach(b => { const go = () => (t?.length ? pl.seg(t[b.dataset.j][0], 1e6) : pl.seg(+b.dataset.j)); b.onclick = go; b.onkeydown = e => e.key === 'Enter' && go(); });
  }
  $('#tx').onclick = e => { sc.hidden = !sc.hidden; e.target.textContent = sc.hidden ? 'Mətni göstər' : 'Mətni gizlət'; e.target.setAttribute('aria-expanded', !sc.hidden); };
  $('#chk')?.addEventListener('click', e => {
    let r = 0;
    p.quiz.forEach((q, i) => { const f = $(`[data-q="${i}"]`, el), v = $('input:checked', f)?.value, ok = +v === q.a; if (ok) r++; $$('.opt', f).forEach((o, j) => { o.classList.toggle('good', j === q.a); o.classList.toggle('wrong', !ok && v === String(j)); $('input', o).disabled = true; }); mark('listening:podcast', ok ? 1 : 0); });
    $('#sc').textContent = `${r} / ${p.quiz.length} düz${r < p.quiz.length ? '. Səhv etdiyin yeri mətndə tap və yenidən dinlə.' : ''}`;
    if (!S.seen[`p:${id}`]) track('podcast');
    S.seen[`p:${id}`] = 1;
    save();
    e.target.remove();
  });
  $$('[data-c]', el).forEach(b => (b.onclick = () => { const w = p.words[b.dataset.c], x = ls.flat().find(l => l.t.toLowerCase().includes(w[0].toLowerCase())); addCard(w[0], w[1], x?.t || '', 'podcast'); b.disabled = true; b.textContent = 'Kartda'; }));
  $('#n').oninput = e => { S.draft[`p:${id}`] = { text: e.target.value }; save(); };
  await part(0);
  return () => { const c = pl?.audio; if (c?.currentTime) { S.read[`p:${id}`] = c.ended ? 0 : Math.round(c.currentTime); save(); } pl?.stop(); };
}

const cache = {};
async function feed(el, id) {
  const f = feeds.find(x => x.id === id);
  if (!f) throw new Error('Belə podcast yoxdur.');
  el.innerHTML = `<header class="top"><p><a href="#/media/bbc">BBC podcastları</a></p><h1 class="en">${esc(f.t)}</h1><p>${esc(f.az)}</p></header><p class="mute" id="w">Yüklənir</p>`;
  if (!navigator.onLine) { $('#w').textContent = 'BBC buraxılışları üçün internet lazımdır. Offline üçün öz podcastlarımız var.'; return; }
  try {
    cache[id] ||= [...new DOMParser().parseFromString(await fetch(f.feed).then(r => { if (!r.ok) throw 0; return r.text(); }), 'text/xml').querySelectorAll('item')].map(x => {
      const g = n => x.getElementsByTagName(n)[0]?.textContent.trim() || '', d = g('itunes:duration');
      return { t: g('title'), s: g('itunes:subtitle'), d: new Date(g('pubDate')), sec: /:/.test(d) ? d.split(':').reduce((a, b) => a * 60 + +b, 0) : +d, u: (x.querySelector('enclosure')?.getAttribute('url') || '').replace(/^http:/, 'https:').replace('/proto/http/', '/proto/https/'), web: /https:\/\/www\.bbc\.co\.uk\/learningenglish\/[^\s"<]*ep-\d+/.exec(g('description'))?.[0] };
    }).filter(x => x.u);
  } catch { $('#w').innerHTML = `Siyahı açılmadı. <a href="https://www.bbc.co.uk/programmes/${id}/episodes/downloads" target="_blank" rel="noopener">BBC səhifəsində aç</a>`; return; }
  $('#w').remove();
  return stream(el, cache[id].map(x => ({ key: x.u.match(/vpid\/(\w+)/)?.[1] || x.u, t: x.t, s: x.s, m: `${isNaN(x.d) ? '' : when(x.d)}${x.sec ? `, ${hours(x.sec)}` : ''}`, u: x.u, web: x.web })), `pod:${id}`);
}
async function listen(el, k) {
  const b = (await json('data/audiobooks.json', 'Siyahı yüklənmədi.')).find(x => x.k === k);
  if (!b) throw new Error('Belə kitab yoxdur.');
  const has = await json('books/index.json', '').then(l => l.some(x => x.slug === k)).catch(() => 0);
  el.innerHTML = `<header class="top"><p><a href="#/media/books">Səsli kitablar</a></p><h1 class="en">${esc(b.t)}</h1><p>${esc(b.by)}. Oxuyan: ${esc(b.rd)}, ${hours(b.len)}. Səs: <a href="${b.url}" target="_blank" rel="noopener">LibriVox</a>, ictimai mülkiyyət.${has ? ` <a href="#/library/${k}">Mətni aç</a>` : ''}</p></header>${navigator.onLine ? '' : '<p class="trap">Səsli kitab üçün internet lazımdır. Kitabın mətni offline açılır.</p>'}`;
  return stream(el, b.ch.map((c, i) => ({ key: `${k}-${i}`, t: c[0], m: mmss(c[1]), u: c[2] })), `ab:${k}`);
}

/* list of online recordings with one player, remembers the place in each */
function stream(el, items, key) {
  let pl, cur = -1, n = 40;
  const pos = (S.read[key] ||= { ch: 0, at: {} });
  pos.at ||= {};
  el.insertAdjacentHTML('beforeend', '<div class="stick" id="pl"></div><div id="now"></div><ul class="list" style="max-width:860px" id="ls"></ul><p id="mr"></p>');
  const keep = () => { const a = pl?.audio; if (a && a.currentTime > 3) { pos.at[items[cur].key] = a.ended || a.duration - a.currentTime < 15 ? -1 : Math.round(a.currentTime); save(); } };
  const draw = () => {
    $('#ls').innerHTML = items.slice(0, n).map((x, i) => `<li class="${pos.at[x.key] === -1 ? 'done' : ''}"><button class="item pick ${i === cur ? 'cur' : ''}" data-i="${i}"><span class="check"></span><span class="t"><b class="en">${esc(x.t)}</b>${x.s ? `<small class="en">${esc(x.s)}</small>` : ''}<small>${esc(x.m)}${pos.at[x.key] > 0 ? `, ${mmss(pos.at[x.key])} dinlənilib` : ''}</small></span></button></li>`).join('');
    $('#mr').innerHTML = items.length > n ? '<button class="ghost small">Daha çox</button>' : '';
    $('#mr button')?.addEventListener('click', () => { n += 40; draw(); });
    $$('[data-i]', el).forEach(b => (b.onclick = () => open(+b.dataset.i, true)));
  };
  const open = (i, go) => {
    keep();
    pl?.stop();
    cur = pos.ch = i;
    const x = items[i], from = pos.at[x.key];
    pl = player($('#pl'), x.u, { onEnd: () => { keep(); track('podcast'); draw(); if (key.startsWith('ab:') && items[i + 1]) open(i + 1, true); } });
    pl.audio.onerror = () => { $('#pl .tm').textContent = navigator.onLine ? 'Səs açılmadı. Bir az sonra yenidən yoxla.' : 'İnternet yoxdur.'; };
    if (from > 0) pl.audio.addEventListener('loadedmetadata', () => (pl.audio.currentTime = from), { once: true });
    $('#now').innerHTML = `<h2 class="en" style="margin-top:14px">${esc(x.t)}</h2>${x.web ? `<p><a href="${x.web}" target="_blank" rel="noopener">BBC səhifəsində mətni və sözləri aç</a></p>` : ''}<label class="f" style="max-width:860px"><span>Eşitdiyin yeni sözlər və fikirlər</span><textarea rows="3" id="nt">${esc(S.draft[`a:${x.key}`]?.text || '')}</textarea></label>`;
    $('#nt').oninput = e => { S.draft[`a:${x.key}`] = { text: e.target.value }; save(); };
    save();
    draw();
    if (go) { pl.audio.play().catch(() => 0); scrollTo({ top: 0, behavior: 'smooth' }); }
  };
  const t = setInterval(() => pl && !pl.audio.paused && keep(), 10000);
  open(Math.min(items.length - 1, pos.ch || 0));
  return () => { keep(); clearInterval(t); pl?.stop(); };
}
