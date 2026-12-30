import { $, $$, esc, mmss, ask, toast } from '../util.js';
import { S, save, track, result } from '../store.js';
import { byId, lines, lineTimes } from '../tests.js';
import { groupHtml, bind, grade, record, toBand, paintResult, partNums } from '../quiz.js';
import { player, reader } from '../player.js';
import { openDock } from '../dock.js';

export default async function (el, [id, which = '1', mock]) {
  const T = await byId(id);
  if (!T) throw new Error('Belə test yoxdur.');
  const exam = which === 'exam', read = T.skill === 'reading';
  const idx = exam ? T.parts.map((_, i) => i) : [Math.max(0, Math.min(T.parts.length - 1, +which - 1 || 0))];
  const key = `${id}:${which}`;
  const d = (S.draft[key] ||= { ans: {}, left: exam ? (read ? 3600 : 0) : 0, used: 0 });
  const all = idx.flatMap(i => partNums(T.parts[i]));
  let cur = idx[0], res = null, pl = null, tick, tail = 0;

  el.innerHTML = `<div class="exambar"><h1 class="en">${esc(exam || (read && T.parts.length > 1) ? T.title : read ? `Reading, ${T.level}` : T.parts[cur].title)}</h1>${exam ? `<span>${idx.map(i => `<button class="ghost small" data-part="${i}">Hissə ${i + 1}</button>`).join(' ')}</span>` : ''}<span class="timer" role="timer"></span><button id="done">Yoxla</button></div><div id="sum"></div><div class="exam ${read ? '' : 'one'}"></div><div class="pal">${all.map(n => `<button data-n="${n}" aria-label="Sual ${n}">${n}</button>`).join('')}</div>`;
  const body = $('.exam', el), tm = $('.timer', el);
  if (!exam && T.parts.length > 1) $('.exambar h1', el).insertAdjacentHTML('afterend', `<a class="btn ghost small" href="#/${T.skill}">Siyahı</a>`);
  if (exam) el.classList.add('wide');

  const pal = () => $$('.pal button', el).forEach(b => {
    const n = b.dataset.n, r = res?.[n];
    b.className = r ? (r.ok ? 'ok' : 'no') : d.ans[n] ? 'has' : '';
  });
  const locate = q => {
    const box = $('.passage', el);
    $$('mark.loc', box).forEach(m => m.replaceWith(...m.childNodes));
    box.normalize();
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, k = n.data.toLowerCase().indexOf(q.toLowerCase());
      if (k < 0) continue;
      const r = document.createRange();
      r.setStart(n, k);
      r.setEnd(n, k + q.length);
      const m = document.createElement('mark');
      m.className = 'loc';
      r.surroundContents(m);
      m.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
  };
  async function script(host, p) {
    const ls = lines(p), t = T.ai ? null : await lineTimes(`${T.id}-${cur + 1}`);
    host.innerHTML = `<h2>Mətn</h2><p class="mute">Sətrin adına toxun: oradan səslənir. Sözə toxun: tərcümə.</p><div class="script">${ls.map((l, i) => `<p data-l="${i}"><b role="button" tabindex="0">${esc(p.names?.[l.who] || l.who)}</b><span class="en">${esc(l.t)}</span></p>`).join('')}</div>`;
    $$('.script b', host).forEach((b, i) => { b.onclick = () => (t ? pl.seg(t[i][0], 1e6) : pl.seg(i)); b.onkeydown = e => e.key === 'Enter' && b.onclick(); });
    return i => $$('.script p', host).forEach((x, k) => x.classList.toggle('now', k === i));
  }
  async function show(i) {
    cur = i;
    const p = T.parts[i], lock = exam && !res;
    $$('[data-part]', el).forEach(b => { b.classList.toggle('ghost', +b.dataset.part !== i); });
    const qs = p.groups.map(g => groupHtml(g, d.ans)).join('');
    if (read) {
      const lettered = p.groups.some(g => ['headings', 'paragraph'].includes(g.tag));
      body.innerHTML = `<article class="passage" ${lock ? 'data-exam' : ''}><h2 class="en">${esc(p.title)}</h2>${p.paras.map((x, k) => `<p class="en">${lettered ? `<b class="par">${'ABCDEFGHIJ'[k]}</b>` : ''}${esc(x)}</p>`).join('')}</article><div class="qs" ${lock ? 'data-exam' : ''}>${qs}</div>`;
    } else {
      if (!lock || !pl) { pl?.stop(); pl = null; }
      const keep = lock && pl ? $('#pl', el) : null;
      body.innerHTML = `<div class="qs" ${lock ? 'data-exam' : ''}><div id="pl"></div>${qs}<div id="tx"></div></div>`;
      if (keep) $('#pl', el).replaceWith(keep);
      else if (T.ai) {
        const ls = lines(p);
        let hl;
        pl = reader($('#pl', el), p, ls, { exam: lock, onLine: k => hl?.(k) });
        if (res) hl = await script($('#tx', el), p); else more(async () => (hl = await script($('#tx', el), p)));
      } else if (lock) chain(i);
      else {
        const t = await lineTimes(`${T.id}-${i + 1}`);
        let hl;
        pl = player($('#pl', el), `audio/${T.id}-${i + 1}.mp3`, { onTime: s => hl?.(t.findIndex((x, k) => s >= x[0] - 0.2 && s < (t[k + 1]?.[0] ?? 1e9) - 0.2)) });
        if (res) hl = await script($('#tx', el), p); else more(async () => (hl = await script($('#tx', el), p)));
      }
    }
    if (res) paintResult($('.qs', el), res, { onLoc: read ? locate : null });
    else bind($('.qs', el), d.ans, () => { save(); pal(); });
    pal();
  }
  const more = f => { const b = document.createElement('button'); b.className = 'ghost small'; b.textContent = 'Mətni göstər (kömək)'; b.onclick = () => { b.remove(); f(); }; $('#tx', el).append(b); };
  function chain(i) {
    const host = $('#pl', el);
    pl = player(host, `audio/${T.id}-${i + 1}.mp3`, { exam: true, onEnd: async () => {
      if (i + 1 < T.parts.length) { pl = null; $('#pl', el).innerHTML = ''; await show(i + 1); $('.pp', el)?.click(); }
      else { tail = 120; toast('Səs bitdi. Yoxlama üçün 2 dəqiqən var.'); }
    } });
  }

  async function finish(force) {
    const empty = all.filter(n => !d.ans[n]).length;
    if (!force && empty && !await ask(`${empty} sual boşdur. Səhv cavaba görə bal çıxılmır, ona görə hamısını doldurmaq sərfəlidir. Yenə də bitirək?`, 'Bitir', 'Davam et')) return;
    if (res) return;
    clearInterval(tick);
    document.body.classList.remove('locked');
    res = {};
    idx.forEach(i => { const r = grade(T.parts[i], d.ans); record(T.skill, id, r, T.parts[i].title, `#/test/${id}/${i + 1}`); Object.assign(res, r); S.seen[`${id}:${i}`] = { r: Object.values(r).filter(x => x.ok).length, n: Object.keys(r).length }; });
    const right = Object.values(res).filter(r => r.ok).length, b = toBand(T.skill, right, all.length);
    const counts = /A1|A2/.test(T.level) ? null : b;
    if (counts && all.length >= 8) result(T.skill, b, { id, full: all.length === 40, r: right, n: all.length });
    track(T.skill, idx.length);
    delete S.draft[key];
    if (S.mock && mock) S.mock.res[T.skill] = b;
    save();
    pl?.stop();
    pl = null;
    const by = {};
    Object.values(res).forEach(r => { (by[r.tag] ||= [0, 0])[1]++; if (r.ok) by[r.tag][0]++; });
    const { TAGS } = await import('../quiz.js');
    $('#sum', el).innerHTML = `<div class="bands" style="max-width:720px;margin-top:16px"><div class="all"><b>${right}/${all.length}</b>düzgün cavab</div>${counts ? `<div><b>${b.toFixed(1)}</b>${all.length === 40 ? 'təxmini band' : 'bu hissəyə görə band'}</div>` : ''}<div><b>${mmss(d.used)}</b>vaxt</div>${Object.entries(by).map(([t, [r, n]]) => `<div><b>${r}/${n}</b>${TAGS[t] || t}</div>`).join('')}</div>
      <p class="row">${mock ? '<a class="btn" href="#/mock">Növbəti bölmə</a>' : `<a class="btn" href="#/${T.skill}">Başqa test</a>`}<a class="btn ghost" href="#/weak/errors">Səhv dəftəri</a><button class="ghost" id="why">Səhvlərimi müəllimlə müzakirə et</button></p>`;
    $('#why').onclick = () => openDock(`Bu testdə səhvlərim: ${Object.entries(res).filter(([, r]) => !r.ok).slice(0, 8).map(([n, r]) => `${n}) "${r.q}" mənim cavabım: ${r.your || 'boş'}, düzgün: ${r.right}`).join('; ')}. Hansı səhvləri niyə edirəm və növbəti dəfə nəyə fikir verim?`);
    $('#done').remove();
    tm.remove();
    await show(idx[0]);
    scrollTo(0, 0);
  }
  $('#done').onclick = () => finish();
  $$('[data-part]', el).forEach(b => (b.onclick = () => show(+b.dataset.part)));
  $('.pal', el).onclick = async e => {
    const n = +e.target.dataset.n;
    if (!n) return;
    const i = idx.find(k => partNums(T.parts[k]).includes(n));
    if (i !== cur) await show(i);
    const q = $(`[data-q="${n}"]`, el) || $(`[data-multi*="${n}"]`, el);
    q?.scrollIntoView({ block: 'center' });
    $('input,select', q)?.focus({ preventScroll: true });
  };
  const paint = () => {
    const left = read && exam ? d.left : tail;
    tm.textContent = left ? mmss(left) : mmss(d.used);
    tm.classList.toggle('low', !!left && left < 300);
  };
  tick = setInterval(() => {
    d.used++;
    if (read && exam && --d.left <= 0) { toast('Vaxt bitdi'); finish(true); return; }
    if (tail && --tail <= 0) { toast('Vaxt bitdi'); finish(true); return; }
    if (d.used % 10 === 0) save();
    paint();
  }, 1000);
  paint();
  await show(cur);
  return () => { clearInterval(tick); pl?.stop(); if (!res) save(); };
}
