import { $, $$, esc, mmss, ask, toast } from '../util.js';
import { S, save, flush, track, result } from '../store.js';
import { byId, lines, lineTimes } from '../tests.js';
import { TAGS, groupHtml, bind, grade, record, toBand, paintResult, partNums } from '../quiz.js';
import { player, reader } from '../player.js';
import { coach } from '../coach.js';
import { review } from '../review.js';
import { autoNote } from '../auto.js';

export default async function (el, [id, which = '1', mode]) {
  const T = await byId(id), mock = mode === 'mock';
  if (!T) throw new Error('Belə test yoxdur.');
  const exam = which === 'exam', read = T.skill === 'reading';
  const idx = exam ? T.parts.map((_, i) => i) : [Math.max(0, Math.min(T.parts.length - 1, +which - 1 || 0))];
  const key = `${id}:${which}`, old = !mock && !S.draft[key] && S.done[key];
  const d = old ? { ans: old.ans, used: old.used, flag: [] } : (S.draft[key] ||= { ans: {}, left: exam && read ? 3600 : 0, used: 0, flag: [] });
  d.flag ||= [];
  const nums = idx.map(i => partNums(T.parts[i])), all = nums.flat();
  let cur = idx[0], res = null, pl = null, tick, tail = 0, at = all[0], leaveCoach = null, leaveReview = null, dead = false;
  const noteT = `${T.skill === 'reading' ? 'Reading' : 'Listening'}: ${exam ? T.title : T.parts[cur].title}`;
  const level = /A1|A2/.test(T.level);

  el.innerHTML = `<div class="exambar"><a class="btn ghost small" id="out" href="${mock ? '#/mock' : `#/${T.skill}`}">${exam ? 'Çıx' : 'Siyahı'}</a><h1 class="en">${esc(exam || T.parts.length > 1 ? T.title : T.parts[cur].title)}</h1><span class="sizes" role="group" aria-label="Mətn ölçüsü"><button class="ghost small" id="z-" aria-label="Mətni kiçilt">A-</button><button class="ghost small" id="z+" aria-label="Mətni böyüt">A+</button></span><span class="timer" role="timer"></span><button id="done">${exam ? 'Testi bitir' : 'Yoxla'}</button></div>
  <div id="sum"></div><div class="partline en" id="pt"></div><div class="exam ${read ? '' : 'one'}"></div>
  <nav class="qnav" aria-label="Suallar"><button class="ghost small" id="flag" aria-pressed="false">Sonra bax</button><div class="parts">${idx.map((i, j) => `<div class="pt" data-part="${i}"><button class="ptb"><b>${T.parts.length > 1 ? `Part ${i + 1}` : 'Suallar'}</b> <span></span></button>${nums[j].map(n => `<button class="n" data-n="${n}" aria-label="Sual ${n}">${n}</button>`).join('')}</div>`).join('')}</div><span class="arrows"><button class="ghost small" id="pv" aria-label="Əvvəlki sual">&larr;</button><button class="ghost small" id="nx-q" aria-label="Növbəti sual">&rarr;</button></span></nav>`;
  const body = $('.exam', el), tm = $('.timer', el);
  el.classList.add('wide', 'testing');
  document.body.classList.toggle('exam-on', exam && !old);
  document.body.classList.toggle('locked', exam && !old);

  const pal = () => {
    $$('.qnav .pt', el).forEach((p, j) => {
      const i = +p.dataset.part, ns = nums[j];
      p.classList.toggle('on', i === cur);
      $('.ptb span', p).textContent = i === cur ? '' : res ? `${ns.filter(n => res[n]?.ok).length}/${ns.length}` : `${ns.filter(n => d.ans[n]).length}/${ns.length}`;
    });
    $$('.qnav .n', el).forEach(b => {
      const n = b.dataset.n, r = res?.[n];
      b.className = `n ${r ? (r.ok ? 'ok' : 'no') : d.ans[n] ? 'has' : ''} ${d.flag.includes(+n) ? 'flag' : ''}`;
      b.toggleAttribute('aria-current', +n === at);
    });
    $('#flag')?.setAttribute('aria-pressed', d.flag.includes(at));
  };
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
    host.innerHTML = `<h2>Səsin mətni</h2><p class="mute">Ada toxun: oradan səslənir. Sözə toxun: tərcümə.</p><div class="script">${ls.map((l, i) => `<p data-l="${i}"><b role="button" tabindex="0">${esc(p.names?.[l.who] || l.who)}</b><span class="en">${esc(l.t)}</span></p>`).join('')}</div>`;
    $$('.script b', host).forEach((b, i) => { b.onclick = () => (t ? pl.seg(t[i][0], 1e6) : pl.seg(i)); b.onkeydown = e => e.key === 'Enter' && b.onclick(); });
    return i => $$('.script p', host).forEach((x, k) => x.classList.toggle('now', k === i));
  }
  /* highlights survive a change of part and a reload, as in the computer test */
  const paras = () => $$('.passage p.en:not(.sub)', el);
  const keepMarks = () => {
    if (!read || res) return;
    (d.marks ||= {})[cur] = paras().flatMap((p, i) => $$('mark:not(.loc)', p).map(m => { const r = document.createRange(); r.setStart(p, 0); r.setEndBefore(m); const a = r.toString().length; return [i, a, a + m.textContent.length]; }));
    save();
  };
  const putMarks = () => (d.marks?.[cur] || []).forEach(([i, a, b]) => {
    const p = paras()[i], w = p && document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let c = 0;
    while (w?.nextNode()) {
      const n = w.currentNode, len = n.length;
      if (a >= c && b <= c + len) { const r = document.createRange(), m = document.createElement('mark'); r.setStart(n, a - c); r.setEnd(n, b - c); r.surroundContents(m); return; }
      c += len;
    }
  });
  const playLoc = async q => {
    const p = T.parts[cur], i = lines(p).findIndex(l => l.t.toLowerCase().includes(q.toLowerCase()));
    if (i < 0) return;
    const t = T.ai ? null : await lineTimes(`${T.id}-${cur + 1}`);
    t ? pl.seg(t[i][0], t[i][1]) : pl.seg(i);
    $(`.script [data-l="${i}"]`, el)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  async function show(i) {
    cur = i;
    const p = T.parts[i], lock = exam && !res, ns = nums[idx.indexOf(i)], wideEnough = innerWidth > 1000;
    if (!ns.includes(at)) at = ns[0];
    $('#pt').innerHTML = `<b>${T.parts.length > 1 ? `Part ${i + 1}` : esc(T.level)}</b> ${read ? `Read the text and answer questions ${ns[0]}-${ns.at(-1)}.` : `Listen and answer questions ${ns[0]}-${ns.at(-1)}.`}`;
    const qs = p.groups.map(g => groupHtml(g, d.ans, { skill: T.skill, part: i + 1, az: !lock, drag: lock && wideEnough })).join('');
    if (read) {
      const lettered = p.groups.some(g => ['headings', 'paragraph'].includes(g.tag)), heads = lock && wideEnough && p.groups.find(g => g.tag === 'headings');
      body.innerHTML = `<article class="passage" tabindex="0" aria-label="Mətn" ${lock ? 'data-exam' : ''}><h2 class="en">${esc(p.title)}</h2>${p.sub ? `<p class="mute sub en">${esc(p.sub)}</p>` : ''}${p.paras.map((x, k) => { const L = 'ABCDEFGHIJ'[k], q = heads && heads.items.find(z => z.q === `Paragraph ${L}`); return `${q ? `<div class="head-slot" data-for="${q.n}"></div>` : ''}<p class="en">${lettered ? `<b class="par">${L}</b>` : ''}${esc(x)}</p>`; }).join('')}</article><div class="split" role="separator" aria-orientation="vertical" tabindex="0" aria-label="Sütunların eni"></div><div class="qs" ${lock ? 'data-exam' : ''}>${qs}</div>`;
      if (heads) heads.items.forEach(z => { const s = $(`[data-slot="${z.n}"]`, el), h = $(`[data-for="${z.n}"]`, el); if (s && h) { s.closest('.q').remove(); h.dataset.q = z.n; h.append(s); } });
      split();
      if (!res) putMarks();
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
        let t = [], hl;
        pl = player($('#pl', el), `audio/${T.id}-${i + 1}.mp3`, { onTime: s => hl?.(t.findIndex((x, k) => s >= x[0] - 0.2 && s < (t[k + 1]?.[0] ?? 1e9) - 0.2)) });
        lineTimes(`${T.id}-${i + 1}`).then(x => { t = x; pl?.gaps?.(x); }).catch(() => 0);
        if (res) hl = await script($('#tx', el), p); else more(async () => (hl = await script($('#tx', el), p)));
      }
    }
    if (res) paintResult(body, res, { onLoc: read ? locate : playLoc, word: read ? 'Mətndə göstər' : 'Bu yeri dinlə' });
    else bind(body, d.ans, n => { if (n) at = +n; save(); pal(); });
    pal();
    return $('.qs', el);
  }
  function split() {
    const s = $('.split', el), set = v => { S.set.split = Math.max(30, Math.min(70, v)); body.style.setProperty('--sp', `${S.set.split}%`); };
    set(S.set.split || 52);
    s.onpointerdown = e => { s.setPointerCapture(e.pointerId); s.onpointermove = m => { const r = body.getBoundingClientRect(); set((m.clientX - r.left) / r.width * 100); }; };
    s.onpointerup = () => { s.onpointermove = null; save(); };
    s.onkeydown = e => { if (e.key === 'ArrowLeft') set(S.set.split - 3); if (e.key === 'ArrowRight') set(S.set.split + 3); };
  }
  const more = f => { const b = document.createElement('button'); b.className = 'ghost small'; b.textContent = 'Səsin mətnini göstər (kömək)'; b.onclick = () => { b.remove(); f(); }; $('#tx', el).append(b); };
  /* reading time before each part and checking time after it, as in the real test */
  let wait = 0;
  const pause = (n, en, f, label) => {
    clearInterval(wait);
    const p = () => { const m = $('#pl .tm', el); if (m) { m.textContent = `${en} ${mmss(n)}`; $('#pl .pp', el).textContent = label; } };
    p();
    wait = setInterval(() => { if (dead || res) return clearInterval(wait); n--; p(); if (n <= 0) { clearInterval(wait); f(); } }, 1000);
  };
  function chain(i) {
    const host = $('#pl', el), first = i === idx[0], ns = nums[idx.indexOf(i)];
    pl = player(host, `audio/${T.id}-${i + 1}.mp3`, { exam: true, onEnd: () => {
      if (i + 1 < T.parts.length) pause(20, 'Now check your answers.', async () => { pl = null; $('#pl', el).innerHTML = ''; await show(i + 1); }, 'Yoxlama vaxtı');
      else { tail = 120; toast('Səs bitdi. Yoxlama üçün 2 dəqiqən var.'); }
    } });
    const b = $('.pp', host), start = () => { b.textContent = 'Səslənir'; pl.audio.play().catch(() => { b.disabled = false; b.textContent = 'Davam et'; b.onclick = () => pl.audio.play(); }); };
    const read_ = () => { b.disabled = true; pause(first ? 30 : 25, `You now have some time to look at questions ${ns[0]}-${ns.at(-1)}.`, start, 'Oxu vaxtı'); };
    if (first) b.onclick = () => { pl.audio.muted = true; pl.audio.play().then(() => { pl.audio.pause(); pl.audio.currentTime = 0; pl.audio.muted = false; }).catch(() => { pl.audio.muted = false; }); read_(); };
    else read_();
  }

  function summary() {
    const right = Object.values(res).filter(r => r.ok).length, b = toBand(T.skill, right, all.length), by = {};
    Object.values(res).forEach(r => { (by[r.tag] ||= [0, 0])[1]++; if (r.ok) by[r.tag][0]++; });
    $('#sum', el).innerHTML = `<div class="bands" style="max-width:900px;margin-top:16px"><div class="all"><b>${right}/${all.length}</b>düzgün cavab</div>${level ? '' : `<div><b>${b.toFixed(1)}</b>${all.length === 40 ? 'təxmini band' : 'bu hissəyə görə band'}</div>`}<div><b>${mmss(d.used)}</b>vaxt</div>${Object.entries(by).map(([t, [r, n]]) => `<div><b>${r}/${n}</b>${TAGS[t] || t}</div>`).join('')}</div>
      <div id="rev"></div>
      <p class="row">${S.mock?.[T.skill[0]] === id ? '<a class="btn" href="#/mock">Tam imtahana qayıt</a>' : ''}<a class="btn ghost" href="#/${T.skill}">Başqa test</a><button class="ghost" id="redo">Yenidən həll et</button><a class="btn ghost" href="#/weak/errors">Səhv dəftəri</a></p>`;
    leaveReview = review($('#rev', el), { T, idx, res, id, key, title: noteT, coach: help, jump: async (n, loc) => { await show(idx.find((_, j) => nums[j].includes(n))); body.scrollIntoView({ block: 'start' }); locate(loc); } });
    $('#redo').onclick = () => { delete S.done[key]; delete S.draft[key]; save(); dispatchEvent(new HashChangeEvent('hashchange')); };
  }
  async function help(goal) {
    leaveReview?.();
    const host = $('.qs', el);
    pl?.stop();
    pl = null;
    leaveCoach?.();
    el.classList.add('coaching');
    scrollTo(0, 0);
    leaveCoach = await coach(host, { T, idx, res, goal, show: async i => { await show(i); return $('.qs', el); }, close: async () => { leaveCoach = null; el.classList.remove('coaching'); await show(cur); } });
  }
  /* the part is solved together, question by question; first answers count for the score */
  async function guide() {
    $('#sum', el).innerHTML = '';
    pl?.stop();
    pl = null;
    el.classList.add('coaching');
    scrollTo(0, 0);
    const r0 = grade(T.parts[cur], {});
    leaveCoach = await coach($('.qs', el), { T, idx, res: r0, guide: true, goal: all.find(n => !(n in d.ans)), onAnswer: (n, v) => { d.ans[n] = v; save(); }, show: async i => { await show(i); return $('.qs', el); }, close: async end => { leaveCoach = null; el.classList.remove('coaching'); if (end) return finish(true); await show(cur); } });
  }
  async function finish(force) {
    const empty = all.filter(n => !d.ans[n]).length;
    if (!force && empty && !await ask(`${empty} sual boşdur. Səhv cavaba görə bal çıxılmır, ona görə hamısını doldurmaq sərfəlidir. Yenə də bitirək?`, 'Bitir', 'Davam et')) return;
    if (res) return;
    clearInterval(tick);
    clearInterval(wait);
    document.body.classList.remove('locked', 'exam-on');
    res = {};
    idx.forEach(i => { const r = grade(T.parts[i], d.ans); record(T.skill, id, r, T.parts[i].title, `#/test/${id}/${i + 1}`); Object.assign(res, r); S.seen[`${id}:${i}`] = { r: Object.values(r).filter(x => x.ok).length, n: Object.keys(r).length }; });
    const right = Object.values(res).filter(r => r.ok).length, b = toBand(T.skill, right, all.length);
    if (!level && all.length >= 8) result(T.skill, b, { id, full: all.length === 40, r: right, n: all.length, go: `#/test/${id}/${which}`, t: noteT });
    autoNote(`t:${key}`, `${noteT}: səhvlərim`, all.filter(n => !res[n].ok).map(n => ({ q: `${n}. ${res[n].q}`, your: res[n].your, right: res[n].right, loc: res[n].loc, pp: res[n].pp, ex: res[n].ex })), { src: `#/test/${id}/${which}` });
    track(T.skill, idx.length);
    delete S.draft[key];
    S.done[key] = { ans: { ...d.ans }, used: d.used, at: Date.now() };
    delete S.heard[`${id}:${idx.join()}`];
    if (S.mock && mock) S.mock.res[T.skill] = b;
    save();
    pl?.stop();
    pl = null;
    if (mock) { S.mock.go = true; await flush(); location.hash = '#/mock'; return; }
    await closed();
  }
  async function closed() {
    $('#done')?.remove();
    $('#flag')?.remove();
    tm.remove();
    summary();
    await show(idx[0]);
    scrollTo(0, 0);
  }
  const jump = async n => {
    const i = idx.find((_, j) => nums[j].includes(n));
    at = n;
    if (el.classList.contains('coaching')) { if (!res[n].ok) help(n); return; }
    if (i !== cur) await show(i);
    const q = $(`[data-q="${n}"]`, body) || $(`[data-multi*="${n}"]`, body);
    q?.scrollIntoView({ block: 'center' });
    $('input:not(:disabled),select:not(:disabled),.slot:not(:disabled)', q)?.focus({ preventScroll: true });
    pal();
  };
  $('#done').onclick = () => finish();
  $('#flag').onclick = () => { d.flag = d.flag.includes(at) ? d.flag.filter(n => n !== at) : [...d.flag, at]; save(); pal(); };
  $('.qnav', el).addEventListener('click', e => { const n = e.target.closest('.n'), p = e.target.closest('.ptb'); if (n) jump(+n.dataset.n); if (p) jump(nums[idx.indexOf(+p.parentElement.dataset.part)][0]); });
  const step = k => jump(all[Math.max(0, Math.min(all.length - 1, all.indexOf(at) + k))]);
  $('#pv').onclick = () => step(-1);
  $('#nx-q').onclick = () => step(1);
  const size = k => { S.set.size = Math.max(15, Math.min(28, S.set.size + k)); document.documentElement.style.setProperty('--read', `${S.set.size}px`); save(); };
  $('#z-').onclick = () => size(-1);
  $('#z\\+').onclick = () => size(1);
  body.addEventListener('focusin', e => { const n = +(e.target.dataset.n || e.target.dataset.slot || 0); if (n && !res) { at = n; pal(); } });

  if (old) {
    res = {};
    idx.forEach(i => Object.assign(res, grade(T.parts[i], d.ans)));
    await closed();
    if (mode === 'help') help();
  } else {
    if (!exam) $('#sum', el).innerHTML = `<div class="helper" style="margin-top:14px"><div><b>AI ilə birlikdə həll et</b><p>Sual-sual gedirik: ${read ? 'cavabın yerini mətndə tapırsan' : 'lazımi hissəni dinləyirsən'}, cavab verirsən, AI məntiqini yoxlayır və niyə belə olduğunu göstərir.</p></div><button id="wth">Başla</button></div>`;
    $('#wth')?.addEventListener('click', () => guide());
    const paint = () => {
      const left = read && exam ? d.left : tail;
      tm.textContent = left ? mmss(left) : mmss(d.used);
      tm.classList.toggle('low', !!left && left < 300);
    };
    tick = setInterval(() => {
      d.used++;
      if (read && exam) { d.left--; if (d.left === 600 || d.left === 300) toast(`${d.left / 60} dəqiqə qalıb`); if (d.left <= 0) { toast('Vaxt bitdi'); finish(true); return; } }
      if (tail && --tail <= 0) { toast('Vaxt bitdi'); finish(true); return; }
      if (d.used % 10 === 0) save();
      paint();
    }, 1000);
    paint();
    await show(cur);
    if (mode === 'with' && !exam) guide();
  }
  document.addEventListener('marked', keepMarks);
  body.addEventListener('click', e => {
    const m = exam && !res && !getSelection().toString().trim() && e.target.closest('.passage mark');
    if (!m) return;
    const p = m.parentNode;
    m.replaceWith(...m.childNodes);
    p.normalize();
    keepMarks();
  });
  return () => { dead = true; document.removeEventListener('marked', keepMarks); clearInterval(tick); clearInterval(wait); leaveCoach?.(); pl?.stop(); document.body.classList.remove('exam-on', 'locked'); if (!res) save(); };
}
