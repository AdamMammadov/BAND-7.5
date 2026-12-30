import { $, $$, esc, md, uid, shuffle } from '../util.js';
import { S, save, result } from '../store.js';
import { G, SECTIONS, LEVELS, lesson, progress, qkey } from '../grammar.js';
import { drill } from '../drill.js';
import { autoNote } from '../auto.js';
import * as ai from '../ai.js';

const pct = p => `${Math.round(p * 100)}%`;
const film = v => `<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0" title="${esc(v.t)}" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
export const nextLesson = () => { const at = Math.max(0, LEVELS.indexOf(S.level || 'A1') - 1); return G.find(g => progress(g).due) || G.find(g => { const p = progress(g); return p.seen && p.p < 1; }) || G.find(g => LEVELS.indexOf(g.lvl) >= at && !progress(g).seen) || G.find(g => progress(g).p < 1) || G[0]; };

export default function (el, [id, sub]) {
  const g = lesson(id);
  if (g) return topic(el, g);
  if (id === 'test' && LEVELS.includes(sub)) return exam(el, sub);
  let lvl = LEVELS.includes(id) ? id : S.set.glvl || S.level || 'A1', q = '';
  const all = G.map(progress), done = all.filter(p => p.p === 1).length, n = nextLesson();
  el.innerHTML = `<header class="top"><h1>Qrammatika</h1><p>${G.length} dərs, A1-dən C2-yə. Hər dərsdə izah, cədvəl, video və ${Math.round(all.reduce((s, p) => s + p.n, 0) / G.length)}-ə yaxın məşq var. Dərs 100% olana qədər istədiyin qədər qayıdıb işləyə bilərsən.</p>
    <p class="row"><a class="btn" href="#/grammar/${n.id}">${progress(n).due ? 'Təkrar et' : progress(n).seen ? 'Davam et' : 'Başla'}: ${esc(n.t)}</a><span class="mute">${done} / ${G.length} dərs 100%</span></p></header>
    <div class="tags lv" role="group" aria-label="Səviyyə">${LEVELS.map(l => { const x = G.filter(g => g.lvl === l).map(progress); return `<button data-l="${l}">${l} <small>${x.filter(p => p.p === 1).length}/${x.length}</small></button>`; }).join('')}</div>
    <input type="search" id="q" placeholder="Mövzu axtar: passive, since, artikl" aria-label="Mövzu axtar" style="max-width:420px;margin:12px 0"><div id="l"></div>`;
  const row = g => { const p = progress(g), s = S.stats[`grammar:${g.id}`]; return `<li class="${p.p === 1 ? 'done' : ''}"><a class="item" href="#/grammar/${g.id}"><span class="check"></span><span class="t"><b>${esc(g.t)}</b><small>${p.due ? 'təkrar vaxtıdır' : p.seen && p.p < 1 ? `${p.right} / ${p.n} düz${p.wrong ? `, ${p.wrong} səhv qalıb` : ''}` : !p.seen && s ? `əvvəlki nəticə ${pct(s.last.reduce((a, b) => a + b, 0) / s.last.length)}, yeni suallar var` : `${p.n} məşq${g.v.length ? ', video' : ''}`}</small></span><span class="score">${p.seen ? pct(p.p) : ''}</span></a></li>`; };
  const draw = () => {
    $$('[data-l]', el).forEach(b => b.setAttribute('aria-pressed', !q && b.dataset.l === lvl));
    if (q) { const f = G.filter(g => `${g.t} ${g.exp} ${g.v.map(v => v.t).join(' ')}`.toLowerCase().includes(q)); $('#l').innerHTML = f.length ? `<ul class="list">${f.map(row).join('')}</ul>` : '<p class="mute">Belə mövzu tapılmadı. Müəllimdən soruşa bilərsən.</p>'; return; }
    $('#l').innerHTML = `<div class="grid2">${SECTIONS.find(s => s.lvl === lvl).parts.map(p => `<section class="blk"><h2>${p.t}</h2><ul class="list">${p.list.map(row).join('')}</ul></section>`).join('')}<section class="blk"><h2>${lvl} yekun testi</h2><p>Bu səviyyənin bütün dərslərindən qarışıq 30 sual. Zəif mövzular sonda ayrıca göstərilir.</p><p><a class="btn ghost" href="#/grammar/test/${lvl}">Testə başla</a></p></section></div>`;
  };
  $$('[data-l]', el).forEach(b => (b.onclick = () => { lvl = S.set.glvl = b.dataset.l; q = $('#q').value = ''; save(); draw(); }));
  $('#q').oninput = e => { q = e.target.value.toLowerCase().trim(); draw(); };
  draw();
}

const wrongList = bad => `<ul class="plain">${bad.map(q => `<li><span class="en">${esc(q.order || q.fix || q.s.replace(/___/, q.o ? q.o[q.a] : q.a.split('|')[0]))}</span>${q.why ? `<br><small class="mute">${esc(q.why)}</small>` : ''}</li>`).join('')}</ul>`;

function topic(el, g) {
  const i = G.indexOf(g), key = `grammar:${g.id}`;
  el.innerHTML = `<header class="top"><p class="row"><span class="lvl">${g.lvl}</span><a href="#/grammar/${g.lvl}">Bütün dərslər</a></p><h1>${esc(g.t)}</h1><div id="pg"></div></header><div class="work"><div class="prose">${g.v.length ? `<div id="vd">${g.v.map((v, k) => `<button class="ghost small" data-v="${k}">Videoya bax: <span class="en">${esc(v.t)}</span></button>`).join(' ')}<p class="mute">MyECO kanalı, izah türkcə</p></div>` : ''}${md(g.exp)}<h3 style="margin:22px 0 8px">Nümunələr</h3><table class="two">${g.s.map(([a, b]) => `<tr><td class="en">${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table><div class="trap"><b>Tipik səhv.</b> ${md(g.trap).replace(/^<p>|<\/p>$/g, '')}</div></div>
  <div><div id="ex"></div><section class="blk" style="margin-top:26px"><h3 style="margin-bottom:8px">Daha çox məşq</h3><p class="row"><button class="ghost" id="more">AI ilə 10 yeni sual</button><button class="ghost" id="nt">Qaydanı dəftərə yaz</button></p><p id="sv"></p><div id="msg"></div></section><p class="row between">${G[i - 1] ? `<a href="#/grammar/${G[i - 1].id}">Əvvəlki: ${esc(G[i - 1].t)}</a>` : '<span></span>'}${G[i + 1] ? `<a href="#/grammar/${G[i + 1].id}">Növbəti: ${esc(G[i + 1].t)}</a>` : ''}</p></div></div>`;
  $$('[data-v]', el).forEach(b => (b.onclick = () => { $('#vd').innerHTML = navigator.onLine ? film(g.v[b.dataset.v]) : '<p class="trap">Video üçün internet lazımdır. İzah və məşqlər offline işləyir.</p>'; }));
  const bar = () => { const p = progress(g); $('#pg').innerHTML = `<div class="prog" role="img" aria-label="${pct(p.p)}"><i style="width:${p.p * 100}%"></i></div><p class="mute">${p.p === 1 ? 'Bu dərs 100%-dir. Unutmamaq üçün yenə də təkrar edə bilərsən.' : p.seen ? `${pct(p.p)}: ${p.n} məşqdən ${p.right}-i düz${p.wrong ? `, ${p.wrong} səhv` : ''}${p.n - p.right - p.wrong ? `, ${p.n - p.right - p.wrong} hələ baxılmayıb` : ''}` : `${p.n} məşq`}</p>`; };
  const at = q => S.gram[g.id]?.q[qkey(q)];
  const play = (items, own = true) => {
    drill($('#ex'), items, { tag: key, src: key, done: (r, n, bad) => {
      bar();
      const p = progress(g);
      if (bad.length) autoNote(`g:${g.id}`, `Qrammatika: ${g.t}`, bad.map(q => ({ q: q.s, right: q.order || q.fix || (q.o ? q.o[q.a] : q.a.split('|')[0]), ex: q.why })), { rule: g.trap });
      $('#ex').innerHTML = `<div class="card"><h2>${r} / ${n} ilk cəhddə düz</h2>${bad.length ? `<p>Səhvləri dərhal düzəltdin. Onlar qeyd dəftərinə və səhv dəftərinə yazıldı.</p>${wrongList(bad)}` : '<p>Səhv yoxdur.</p>'}</div>`;
      if (own) menu(true); else { $('#ex').insertAdjacentHTML('beforeend', '<p class="row"><button id="bk">Dərsin məşqlərinə qayıt</button></p>'); $('#bk').onclick = () => { $('#ex').innerHTML = ''; menu(); }; }
      if (p.p === 1 && own) $('#ex .card').insertAdjacentHTML('beforeend', '<p><b>Dərs 100%-dir.</b></p>');
    } });
    $('#ex').scrollIntoView({ block: 'nearest' });
  };
  const menu = keepTop => {
    const bad = g.pool.filter(q => at(q) === 0), fresh = g.pool.filter(q => at(q) === undefined), p = progress(g);
    const b = [[bad.length, `Səhvləri düzəlt (${bad.length})`, () => play(shuffle(bad))], [fresh.length, `${p.seen ? 'Qalan suallar' : 'Məşqə başla'} (${Math.min(12, fresh.length)})`, () => play(fresh.slice(0, 12))], [p.seen, `Hamısını yenidən (${g.pool.length})`, () => play(shuffle(g.pool))], [p.seen, 'Sürətli təkrar (8)', () => play(shuffle(g.pool).slice(0, 8))]].filter(x => x[0]);
    const box = document.createElement('div');
    box.innerHTML = `${keepTop ? '' : '<h2>Məşq</h2>'}<p class="row">${b.map((x, k) => `<button class="${k ? 'ghost' : ''}" data-b="${k}">${x[1]}</button>`).join('')}</p>`;
    if (!keepTop) $('#ex').innerHTML = '';
    $('#ex').append(box);
    $$('[data-b]', box).forEach(x => (x.onclick = b[x.dataset.b][2]));
  };
  const saved = () => { const s = S.gen.filter(x => x.skill === 'drill' && x.topic === g.id); $('#sv').innerHTML = s.length ? `Saxlanmış AI dəstləri: ${s.map((x, k) => `<button class="link" data-s="${x.id}">Dəst ${s.length - k}</button>`).join(' ')}` : ''; $$('[data-s]', el).forEach(b => (b.onclick = () => play(S.gen.find(x => x.id === b.dataset.s).items, false))); };
  bar();
  saved();
  progress(g).seen ? menu() : play(g.pool.slice(0, 12));
  $('#nt').onclick = e => { S.notes.unshift({ id: uid(), t: `Qayda: ${g.t}`, d: new Date().toISOString().slice(0, 10), src: location.hash, b: `${g.exp.replace(/\*\*/g, '')}\n\nNümunələr\n${g.s.map(x => x.join(' = ')).join('\n')}\n\nTipik səhv: ${g.trap.replace(/\*\*/g, '')}\n#qrammatika` }); save(); e.target.disabled = true; e.target.textContent = 'Dəftərə yazıldı'; };
  $('#more').onclick = async e => {
    e.target.disabled = true;
    $('#msg').innerHTML = '<p class="mute">Suallar yazılır</p>';
    try {
      const items = await newDrill(g.t, g.lvl);
      S.gen.unshift({ id: 'D' + uid(), skill: 'drill', topic: g.id, title: g.t, items });
      save();
      $('#msg').innerHTML = '';
      saved();
      play(items, false);
    } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI səhv formatda cavab verdi. Yenidən yoxla.' : x.message)}${ai.ready() ? '' : ' <a href="#/settings">Ayarlar</a>'}</p>`; }
    e.target.disabled = false;
  };
}

function exam(el, lvl) {
  const pool = G.filter(g => g.lvl === lvl).flatMap(g => shuffle(g.pool.filter(q => !q.order)).slice(0, 3));
  el.innerHTML = `<header class="top"><p><a href="#/grammar/${lvl}">Bütün dərslər</a></p><h1>${lvl} yekun testi</h1></header><div id="ex" style="max-width:760px"></div>`;
  drill($('#ex'), shuffle(pool).slice(0, 30), { tag: q => `grammar:${q.id}`, done: (r, n, bad) => {
    const by = {};
    bad.forEach(q => (by[q.id] = (by[q.id] || 0) + 1));
    result('grammar', null, { lvl, r, n });
    $('#ex').innerHTML = `<div class="card"><h2>${r} / ${n}</h2><p>${r / n >= 0.9 ? `${lvl} qrammatikasını yaxşı bilirsən.` : 'Aşağıdakı dərsləri aç və səhvləri düzəlt, sonra testi təkrarla.'}</p>${bad.length ? `<ul class="list">${Object.keys(by).map(id => `<li><a class="item" href="#/grammar/${id}"><span class="t"><b>${esc(lesson(id).t)}</b></span><span class="score">${by[id]} səhv</span></a></li>`).join('')}</ul>` : ''}<p class="row"><button id="re">Yeni suallarla yenidən</button></p></div>`;
    $('#re').onclick = () => exam(el, lvl);
  } });
}

export async function newDrill(t, lvl) {
  const j = await ai.makeDrill(t, lvl);
  const items = (Array.isArray(j) ? j : j.items || []).filter(q => q.s?.includes('___') && q.o?.length >= 2 && q.o[q.a] !== undefined && new Set(q.o).size === q.o.length);
  if (items.length < 4) throw new SyntaxError('drill');
  return items;
}
