import { $, $$, esc, day, addDays, shuffle } from '../util.js';
import { S, save, STEP, track, mark, addError, band } from '../store.js';
import { TAGS, same } from '../quiz.js';
import { tagName, linkFor, weakList, ERR, LESSONS } from './home.js';
import { trend } from '../charts.js';
import { newDrill } from './grammar.js';
import { drill } from '../drill.js';
import { lesson, progress } from '../grammar.js';
import { ask, pick, fromError } from '../train.js';
import { openDock } from '../dock.js';
import { WHY, FIX, HOW } from '../coach.js';

const label = e => (e.kind === 'phrase' ? tagName(`phrases:${e.tag}`) : e.kind === 'grammar' ? tagName(e.tag) : e.fix ? `${e.kind === 'speaking' ? 'Danışıq' : 'Yazı'}: ${ERR[e.tag] || e.tag}` : `${e.kind === 'reading' ? 'Reading' : 'Listening'}: ${TAGS[e.tag] || e.tag}`);
const link = e => (e.kind === 'phrase' ? `#/phrases/${e.tag}/0` : e.kind === 'grammar' ? `#/grammar/${e.tag.split(':')[1]}` : e.fix ? '' : e.go);
const open = () => S.errors.filter(e => e.box < 4), ready = () => open().filter(e => e.due <= day());
let halt = null;
addEventListener('hashchange', () => { halt?.(); halt = null; });

export default function (el, [a, k]) {
  if (a === 'errors') return retry(el);
  if (a === 'fix' && k) return fix(el, decodeURIComponent(k));
  const list = weakList(), low = list.filter(w => w.p < 0.8), due = ready().length;
  const by = {};
  open().forEach(e => { by[label(e)] = (by[label(e)] || 0) + 1; });
  const why = Object.entries(S.why).filter(([k, n]) => WHY[k] && n).sort((a, b) => b[1] - a[1]), all = why.reduce((s, [, n]) => s + n, 0);
  const sk = [['listening', 'Listening'], ['reading', 'Reading'], ['writing', 'Writing'], ['speaking', 'Speaking']];
  el.innerHTML = `<header class="top"><h1>Zəif nöqtələr</h1><p>Hər cavabın burada sayılır. "Düzəlt" bas: qısa qayda, sonra yalnız həmin növdən məşq. Beş cavab ardıcıl düz olanda mövzu düzəlmiş sayılır.</p><p class="row">${low[0] ? `<a class="btn" href="${linkFor(low[0].k)}">Ən zəifini düzəlt</a>` : ''}<a class="btn ${low[0] ? 'ghost' : ''}" href="#/weak/errors">Səhv dəftəri (${due || open().length})</a><button class="ghost" id="t">Müəllimlə plan qur</button></p></header>
  ${list.length ? `<section class="blk"><h2>Zəifdən güclüyə</h2><ul class="list weak">${list.slice(0, 24).map(w => `<li class="item"><span class="t"><b>${esc(tagName(w.k))}</b><span class="bar ${w.p < 0.6 ? 'low' : ''}"><i style="width:${Math.max(3, w.p * 100)}%"></i></span></span><span class="score">${Math.round(w.p * 100)}%</span><a class="btn small ${w.p < 0.8 ? '' : 'ghost'}" href="${linkFor(w.k)}">${w.p < 0.8 ? 'Düzəlt' : 'Məşq et'}</a></li>`).join('')}</ul></section>
  <div class="grid2"><div>${Object.keys(by).length ? `<section class="blk"><h2>Səhv dəftərində nə var</h2><table>${Object.entries(by).sort((x, y) => y[1] - x[1]).slice(0, 12).map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join('')}</table><p><a href="#/weak/errors">Səhvləri həll et</a></p></section>` : ''}
  ${why.length ? `<section class="blk"><h2>Səhvlərin səbəbi</h2><ul class="bars">${why.map(([k, n]) => `<li><span>${WHY[k]}</span><div class="bar"><i style="width:${n / all * 100}%"></i></div><span class="n">${n}</span></li>`).join('')}</ul><p>${esc(FIX[why[0][0]])}</p></section>` : ''}</div>
  <div>${sk.map(([k, t]) => { const p = S.hist.filter(h => h.skill === k && h.band); return p.length > 1 ? `<section class="blk"><h2>${t}: bal dinamikası</h2>${trend(p.slice(-15), S.set.target)}</section>` : ''; }).join('')}</div></div>`
    : '<p>Hələ məlumat azdır. Bir reading və ya listening hissəsi, bir qrammatika dərsi və bir esse etsən, zəif yerlərin burada sıralanacaq.</p><p class="row"><a class="btn" href="#/reading">Reading</a><a class="btn ghost" href="#/grammar">Qrammatika</a></p>'}`;
  $('#t').onclick = () => openDock(`Mənim nəticələrim: ${list.slice(0, 8).map(w => `${tagName(w.k)} ${Math.round(w.p * 100)}%`).join(', ') || 'hələ yoxdur'}. Ballarım: ${sk.map(([k, t]) => `${t} ${band(k) ?? 'yoxdur'}`).join(', ')}. Hədəf ${S.set.target}. ${S.set.exam ? `İmtahan ${S.set.exam}.` : ''} Növbəti 7 gün üçün konkret plan qur.`);
}

const GOAL = 5;
async function fix(el, key) {
  const [a, b] = key.split(':'), p = () => { const s = S.stats[key]; return s ? Math.round(s.last.reduce((x, y) => x + y, 0) / s.last.length * 100) : 0; };
  const top = extra => { el.innerHTML = `<header class="top"><p><a href="#/weak">Zəif nöqtələr</a></p><h1>${esc(tagName(key))}</h1><p id="st"></p></header>${extra}<div id="ex" style="max-width:860px"></div><div id="msg"></div>`; };
  if (a === 'error') {
    const L = (LESSONS[b] || ['g18']).map(lesson).filter(Boolean), mine = S.errors.filter(e => e.fix && e.tag === b && e.q && e.right && e.q !== e.right).slice(0, 8);
    top(`<div class="two-col"><section class="blk"><h2>Qayda</h2><ul class="list">${L.map(g => `<li><a class="item" href="#/grammar/${g.id}"><span class="t"><b>${esc(g.t)}</b><small>${esc(g.trap.replace(/\*\*/g, '').slice(0, 130))}</small></span><span class="score">${Math.round(progress(g).p * 100)}%</span></a></li>`).join('')}</ul></section></div><h2>Məşq</h2>`);
    $('#st').textContent = `${mine.length ? `Əvvəl öz yazından ${mine.length} səhv, sonra` : 'Bu mövzudan'} qarışıq suallar. Dəqiqlik indi ${p()}%.`;
    const run = () => drill($('#ex'), [...mine.map(e => ({ s: e.q, fix: e.right, why: e.ex })), ...shuffle(L.flatMap(g => g.pool.filter(q => !q.order))).slice(0, 10)], { tag: key, src: key, done: (r, n) => { $('#st').textContent = `Dəqiqlik: ${p()}%`; $('#ex').innerHTML = `<div class="card"><h2>${r} / ${n} ilk cəhddə düz</h2><p>${r / n >= 0.8 ? 'Yaxşı irəliləyiş. Sabah bir də təkrarla.' : 'Yuxarıdakı dərsi aç, izahı oxu, sonra yenidən yoxla.'}</p><p class="row"><button id="re">Yenidən</button><button class="ghost" id="more">AI ilə 10 yeni sual</button></p></div>`; $('#re').onclick = run; $('#more').onclick = more; } });
    const more = async e => {
      e.target.disabled = true;
      $('#msg').innerHTML = '<p class="mute">Suallar yazılır</p>';
      try { const items = await newDrill(`${ERR[b] || b}. Base it on these real mistakes of the student: ${mine.map(x => `"${x.q}" -> "${x.right}"`).join('; ') || 'none yet'}`, S.level || 'B2'); $('#msg').innerHTML = ''; drill($('#ex'), items, { tag: key, src: 'ai', done: (r, n) => { $('#ex').innerHTML = `<div class="card"><h2>${r} / ${n}</h2><p><button id="re">Dərs sualları</button></p></div>`; $('#re').onclick = run; } }); } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI səhv formatda cavab verdi. Yenidən yoxla.' : x.message)}</p>`; e.target.disabled = false; }
    };
    return run();
  }
  top(`<div class="trap" style="background:var(--blue-soft)"><b>Üsul.</b> ${esc(HOW[b] || HOW.gap)} <a href="${{ tfng: '#/strategy/s-r2', ynng: '#/strategy/s-r2', headings: '#/strategy/s-r3', paragraph: '#/strategy/s-r3' }[b] || (a === 'listening' ? '#/strategy/s-l1' : '#/strategy/s-r4')}">Tam strategiya</a></div>`);
  let row = 0, right = 0, n = 0, q = [];
  const start = p(), state = () => { $('#st').innerHTML = `Ardıcıl düz: <b>${row} / ${GOAL}</b>. Dəqiqlik ${p()}%.`; };
  state();
  $('#ex').innerHTML = '<p class="mute">Suallar hazırlanır</p>';
  try { q = await pick(a, b); } catch (x) { $('#ex').innerHTML = `<p class="bad">${esc(x.message)}</p>`; return; }
  if (!q.length) { $('#ex').innerHTML = `<p>Bu növdən hazır sual tapılmadı.</p><p><a class="btn" href="#/${a}">Testlərə keç</a></p>`; return; }
  const next = async () => {
    const x = q[n];
    if (row >= GOAL || !x) {
      $('#ex').innerHTML = `<div class="card"><h2>${row >= GOAL ? 'Beş cavab ardıcıl düz' : 'Bu dəst bitdi'}</h2><p>${right} / ${n} düz. Dəqiqlik ${start}% idi, indi ${p()}%.</p><p class="row"><button id="re">Yeni suallar</button><a class="btn ghost" href="#/weak">Növbəti zəif nöqtə</a></p></div>`;
      $('#re').onclick = () => fix(el, key);
      track('fix');
      return;
    }
    halt = await ask($('#ex'), x, (ok, your) => {
      n++;
      row = ok ? row + 1 : 0;
      if (ok) right++;
      mark(key, ok ? 1 : 0);
      if (!ok) addError({ src: `${x.T.id}:${x.n}`, kind: a, tag: b, q: x.r.q, your, right: x.r.right, ex: x.r.ex, title: x.T.parts[x.p].title, go: `#/test/${x.T.id}/${x.p + 1}` });
      state();
      next();
      scrollTo(0, 0);
    });
  };
  next();
}

function retry(el) {
  let q = shuffle(ready()).slice(0, 25);
  const total = () => open().length;
  const finish = (e, ok) => { e.box = ok ? e.box + 1 : 0; e.due = ok ? addDays(STEP[e.box - 1]) : day(); track('errors'); save(); q.shift(); if (!ok) q.push(e); draw(); scrollTo(0, 0); };
  const draw = async () => {
    const e = q[0], o = open();
    if (!e) {
      el.innerHTML = `<header class="top"><p><a href="#/weak">Zəif nöqtələr</a></p><h1>Səhv dəftəri</h1><p>${o.length ? `Bu gün üçün səhv qalmayıb. Dəftərdə ${o.length} açıq səhv var, növbəti təkrar: ${o.map(x => x.due).sort()[0]}.` : 'Açıq səhv yoxdur. Test, qrammatika və esse səhvləri bura özü düşür.'}</p>${o.length ? '<p><button id="now">İndi yenidən həll et</button></p>' : ''}</header>${o.length ? `<ul class="list">${o.slice(0, 80).map(x => `<li style="padding:12px 4px"><small class="mute">${esc(label(x))}${x.times > 1 ? `, ${x.times} dəfə` : ''}</small><br><span class="en">${esc(x.q)}</span><br>${x.your ? `<del class="en bad">${esc(x.your)}</del> ` : ''}<b class="en">${esc(x.right)}</b></li>`).join('')}</ul>` : ''}`;
      $('#now')?.addEventListener('click', () => { q = shuffle(o).slice(0, 20); draw(); });
      return;
    }
    el.innerHTML = `<header class="top"><p><a href="#/weak">Zəif nöqtələr</a></p><h1>Səhv dəftəri</h1><p>${q.length} səhv qalıb, dəftərdə cəmi ${total()}. Dörd dəfə, artan aralıqla düz cavab verəndə səhv bağlanır.</p></header>
    <p class="mute">${esc(label(e))}${e.title ? `, <span class="en">${esc(e.title)}</span>` : ''}</p><div id="c" style="max-width:860px"></div><p class="row" style="margin-top:14px">${link(e) ? `<a href="${link(e)}">${e.kind === 'grammar' ? 'Qaydaya bax' : 'Testi aç'}</a>` : ''}<button class="link" id="off">Bunu dəftərdən çıxar</button></p>`;
    $('#off').onclick = () => { e.box = 4; save(); q.shift(); draw(); };
    const x = await fromError(e);
    if (x) { halt = await ask($('#c'), x, ok => finish(e, ok)); return; }
    if (e.kind === 'grammar' && !e.o && /\s/.test(e.right) && !e.q.includes('___') && !/[əğışöüçƏĞIŞÖÜÇ]/.test(e.q)) e.fix ||= e.right;
    const item = e.o ? { s: e.q, o: shuffle(e.o), why: e.ex } : e.kind !== 'grammar' && e.fix || typeof e.fix === 'string' ? { s: e.q, fix: e.right, why: e.ex } : e.q.includes('___') ? { s: e.q, a: e.right, why: e.ex } : { s: e.q, order: e.right, why: e.ex || '' };
    if (item.o) item.a = item.o.indexOf(e.right);
    if (item.o && item.a < 0) { item.o = null; item.a = e.right; if (!item.s.includes('___')) item.s += ' ___'; }
    let bad = false;
    drill($('#c'), [item], { tag: e.kind === 'grammar' ? e.tag : e.fix ? `error:${e.tag}` : `${e.kind}:${e.tag}`, quiet: true, done: (r, n, b) => { bad = b.length > 0; finish(e, !bad); } });
  };
  draw();
}
