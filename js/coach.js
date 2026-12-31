import { $, $$, esc, md, day, uid, toast } from './util.js';
import { S, save, addCard, track } from './store.js';
import { TAGS, same, clean } from './quiz.js';
import { lines, lineTimes } from './tests.js';
import { player, reader } from './player.js';
import { linkFor } from './views/home.js';
import { maps } from './charts.js';
import * as ai from './ai.js';

export const WHY = { word: 'Sözü bilmirdim', trap: 'Tələyə düşdüm', place: 'Yerini tapmadım', rush: 'Tələsdim, diqqətsizlik', form: 'Yazılış və ya söz forması' };
export const FIX = {
  word: 'Bu cütləri söz kartlarına at. IELTS sualı heç vaxt mətndəki sözü təkrar etmir, onun sinonimini verir.',
  trap: 'Mətndə tanış söz görəndə dayan və sual ver: bu cümlə doğrudan bu suala cavab verir, yoxsa sadəcə eyni sözü işlədir?',
  place: 'Suala başlamazdan əvvəl bir açar söz seç: ad, rəqəm, tarix və ya nadir söz. Əvvəl onu tap, sonra ətrafını oxu.',
  rush: 'Cavabı yazandan sonra 5 saniyə ayır: sualı bir də oxu və cavabını onun içində səssiz de.',
  form: 'Boşluğun qabağındakı sözə bax: "a" varsa tək, "many" varsa cəm. Sözü mətndən hərf-hərf köçür.'
};
export const HOW = {
  gap: 'Boşluğa hansı söz növü düşür: isim, sifət, yoxsa rəqəm? Boşluğun ətrafındakı fikri mətndə başqa sözlərlə axtar.',
  tfng: 'Hər ifadənin mətndə bir yeri var. Əvvəl mövzunun keçdiyi cümləni tap, sonra müqayisə et: eyni deyir, əks deyir, yoxsa susur?',
  ynng: 'Burada fakt yox, müəllifin fikri soruşulur. Müəllifin mövqeyi görünən cümləni tap.',
  mcq: 'Variantlara yox, sualın özünə bax. Cavabı əvvəl öz sözlərinlə tap, sonra ona uyğun variantı seç.',
  multi: 'Hər düzgün variantın mətndə ayrıca sübutu olmalıdır.',
  headings: 'Abzasın bir detalına yox, ümumi fikrinə bax. Əsas fikri daşıyan cümlə çox vaxt birinci, ikinci və ya sonuncudur.',
  paragraph: 'Nə axtardığını dəqiqləşdir: misal, səbəb, nəticə, müqayisə? Sonra mövzusu uyğun olan abzaslara bax.',
  features: 'Əvvəl adları və ya variantları mətndə tap, sonra hər birinin yanındakı fikri sualla müqayisə et.',
  endings: 'Cümlənin əvvəlindəki açar sözü mətndə tap. Sonluq həm mənaca, həm qrammatikaca uyğun olmalıdır.',
  wordbank: 'Boşluğun söz növünü tap, siyahıdan yalnız o növdən olan sözləri yoxla, sonra mətnlə tutuşdur.',
  map: 'Danışan hərəkət edir: haradan başladığını tap və barmağınla xəritədə onu izlə.',
  short: 'Sual sözünə bax: who şəxs, where yer, how many rəqəm istəyir.'
};
const HOW_L = Object.fromEntries(Object.entries(HOW).map(([k, t]) => [k, t.replace(/mətndə/g, 'səsdə')]));
const near = (a, b) => { const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) m[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; };

/* why this answer was wrong, without AI: [reason, text] */
export function diagnose(r, source, word = 'mətndə') {
  const y = clean(r.your), a = clean(r.right);
  if (!y) return ['place', 'Cavab boş qalıb. IELTS-də səhv cavaba görə bal çıxılmır, ona görə heç vaxt boş qoyma: ən məntiqli variantı yaz.'];
  if (r.long) return ['form', `Söz limitini aşmısan. Tapşırıqda "${r.lim}" yazılıb, artıq bir söz də cavabı səhv edir.`];
  if (r.tag === 'tfng' || r.tag === 'ynng') {
    const [Y, N] = r.tag === 'tfng' ? ['TRUE', 'FALSE'] : ['YES', 'NO'], k = `${r.your}>${r.right}`;
    return {
      [`${N}>NOT GIVEN`]: ['trap', `${N} üçün mətndə ifadənin əksi açıq yazılmalıdır. Burada mövzu keçir, amma bu iddia barədə heç nə deyilmir, ona görə NOT GIVEN.`],
      [`${Y}>NOT GIVEN`]: ['trap', `Mövzu eynidir, ona görə düz görünür. Amma mətn ifadədəki konkret iddianı təsdiqləmir. Özün nəticə çıxarma: yazılmayıbsa, NOT GIVEN.`],
      [`NOT GIVEN>${N}`]: ['place', `Mətndə bu ifadənin əksi var. Sözlər fərqlidir, amma mənalar bir yerdə doğru ola bilmir, deməli ${N}.`],
      [`NOT GIVEN>${Y}`]: ['word', `Mətn eyni fikri başqa sözlərlə deyir. Sinonimi tanımayanda cavab NOT GIVEN kimi görünür.`],
      [`${Y}>${N}`]: ['trap', `Bir kiçik söz mənanı çevirir: all, only, never, more than, before kimi sözləri və inkarı yoxla.`],
      [`${N}>${Y}`]: ['word', `Mətn ifadəni təsdiqləyir, sadəcə başqa quruluşla. Cümləni sadələşdir və yenidən müqayisə et.`]
    }[k] || ['trap', ''];
  }
  if (r.o) return ['trap', r.tag === 'mcq' || r.tag === 'multi' ? `Yanlış variantlar adətən ${word} keçən sözlərlə yazılır. Tanış söz sübut deyil, sual ilə cümlənin mənası uyğun olmalıdır.` : 'Seçdiyin variant mövzuya yaxındır, amma sübut cümləsi başqa variantı dəstəkləyir.'];
  if (y.replace(/e?s$/, '') === a.replace(/e?s$/, '')) return ['form', 'Söz düzdür, tək və ya cəm forması səhvdir. İmtahanda "s" hərfi bir baldır.'];
  if (y.length > 3 && near(y, a) <= 2) return ['form', 'Sözü düz tapmısan, yazılışı səhvdir. Yazılış səhvi olan cavab sayılmır.'];
  if (source.toLowerCase().includes(y)) return ['trap', `"${r.your}" ${word} var, amma başqa fikrə aiddir. Bu, qəsdən qoyulmuş yayındırmadır.`];
  return ['place', `"${r.your}" ${word} ümumiyyətlə yoxdur. Boşluq doldurmada söz dəyişdirilmədən olduğu kimi götürülür.`];
}

export const splitS = t => t.match(/[^.!?]+(?:[.!?]+["”’')]*|$)\s*/g) || [t];
export function sentences(box) {
  $$('p.en:not(.sub)', box).forEach((p, i) => {
    if (p.dataset.par) return;
    p.dataset.par = i;
    const b = $('b.par', p), t = [...p.childNodes].filter(n => n !== b).map(n => n.textContent).join('');
    p.innerHTML = (b ? b.outerHTML : '') + splitS(t).map(s => `<span class="sen">${esc(s)}</span>`).join('');
  });
}

/* guided review: find the place, answer again, see the evidence, name the reason;
   with guide the same steps lead through a part that has not been answered yet */
export async function coach(host, { T, idx, res, show, goal, close, guide, onAnswer }) {
  const read = T.skill === 'reading', wrong = Object.entries(res).filter(([, r]) => guide || !r.ok).map(([n, r]) => ({ n: +n, r })).sort((a, b) => a.n - b.n);
  const partOf = n => idx.find(i => T.parts[i].groups.some(g => (g.t === 'gap' ? n in g.a : g.t === 'multi' ? g.n.includes(n) : g.items.some(q => q.n === n))));
  let k = 0, tries = 0, again = false, heardTo = 0, pl = null, part = -1, alive = true, onTap = null;
  const box = () => $('.passage');
  const stop = () => { pl?.stop(); pl = null; };
  const tap = e => { const s = e.target.closest?.('.sen'); if (s && onTap && box()?.contains(s) && !getSelection().toString().trim()) { e.stopPropagation(); onTap(s); } };
  document.addEventListener('click', tap, true);

  async function open(i) {
    k = i;
    if (k >= wrong.length) return end();
    const { n, r } = wrong[k], p = partOf(n), how = x => (read ? HOW : HOW_L)[x.tag] || (read ? HOW : HOW_L).gap;
    tries = 0;
    again = false;
    onTap = null;
    if (p !== part) { stop(); part = p; host = await show(p); if (read) sentences(box()); }
    $$('.sen', document).forEach(s => s.classList.remove('hit', 'miss'));
    const P = T.parts[p], ls = read ? null : lines(P);
    const src = read ? P.paras.join('\n') : P.script;
    const find = r.loc || (!read && !r.o ? ls.find(l => l.t.toLowerCase().includes(String(r.right).toLowerCase()))?.t : '');
    const li = read || !find ? -1 : ls.findIndex(l => l.t.toLowerCase().includes(find.toLowerCase()));
    const pi = read && find ? P.paras.findIndex(x => x.toLowerCase().includes(find.toLowerCase())) : -1;
    const g = r.g;
    host.innerHTML = `<div class="coach"><div class="row between"><h2>${guide ? 'Sual' : 'Səhv'} ${k + 1} / ${wrong.length}</h2><button class="ghost small" id="c-x">${guide ? 'Özüm həll edim' : 'Suallara qayıt'}</button></div>
      <div class="hops">${wrong.map((w, j) => `<button data-j="${j}" class="${w.fixed ? 'ok' : w.seen ? 'no' : ''}" ${j === k ? 'aria-current="true"' : ''} aria-label="Sual ${w.n}">${w.n}</button>`).join('')}</div>
      <div id="c-pl"></div>
      <div class="card"><small class="mute">Sual ${n}, ${TAGS[r.tag] || r.tag}</small><p class="en big-q">${esc(r.q)}</p>${g?.map || g?.fig ? `<div class="viz">${maps[g.map || g.fig]()}</div>` : ''}${r.o && r.o.some(o => o[1] && o[1] !== o[0]) && !/ng$/.test(r.tag) ? `<ul class="plain en">${r.o.map(o => `<li><b>${o[0]}</b> ${esc(o[1])}</li>`).join('')}</ul>` : ''}${guide ? (r.lim ? `<p class="mute en">${esc(r.lim)}</p>` : '') : `<p>Sənin cavabın: ${r.your ? `<b class="en bad">${esc(r.your)}</b>` : '<b class="bad">boş</b>'}</p>`}</div>
      <div id="c-1" class="step"></div><div id="c-2" class="step"></div><div id="c-3" class="step"></div></div>`;
    $('#c-x').onclick = leave;
    $$('.hops button', host).forEach(b => (b.onclick = () => open(+b.dataset.j)));
    if (!read && (li >= 0 || !T.ai)) {
      const t = T.ai ? null : await lineTimes(`${T.id}-${p + 1}`).catch(() => null);
      if (!alive) return;
      pl?.stop();
      pl = T.ai ? reader($('#c-pl'), P, ls) : player($('#c-pl'), `audio/${T.id}-${p + 1}.mp3`);
      pl.near = (a, b) => (t ? pl.seg(t[Math.max(0, a)][0], t[Math.min(t.length - 1, b)][1]) : pl.seg(Math.max(0, a)));
    }
    const s1 = $('#c-1'), hintPP = r.pp?.[0]?.[0];
    if (read && pi >= 0) {
      s1.innerHTML = `<h3>1. Cavab haradadır?</h3><p>${how(r)}</p><p><b>Mətndə cavabı verən cümləyə toxun.</b></p><p class="row"><button class="ghost small" id="h">İpucu ver</button><button class="ghost small" id="sh">Yerini göstər</button></p><div id="m1" aria-live="polite"></div>`;
      const at = P.paras[pi].toLowerCase().indexOf(find.toLowerCase()), spans = () => $$('p.en:not(.sub)', box())[pi].querySelectorAll('.sen');
      const good = () => { let c = 0; return [...spans()].filter(s => { const a = c, b = (c += s.textContent.length); return a < at + find.length && b > at; }); };
      const lit = why => { onTap = null; const gs = good(); gs.forEach(s => s.classList.add('hit')); gs[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' }); $('#m1').innerHTML = `<p class="${why === 'ok' ? 'yes' : 'mute'}">${why === 'ok' ? (tries ? 'İndi düz tapdın.' : 'Düz tapdın, birinci cəhddə.') : 'Sübut cümləsi mətndə işarələndi.'}</p>`; $$('button', s1).forEach(b => b.remove()); retry(); };
      const letter = 'ABCDEFGHIJ'[pi], par = r.tag === 'headings' ? 'Abzas sualda yazılıb.' : `Cavab ${letter} hərfli (${pi + 1}-ci) abzasdadır.`;
      let hints = 0;
      const hint = () => { hints++; const a = hintPP && hints === 1 ? `Sualdakı <span class="en"><b>"${esc(hintPP)}"</b></span> fikrinin mətndə başqa sözlərlə deyilişini axtar.` : par; $('#m1').innerHTML = `<p>${a}</p>`; if (hints > 1 || !hintPP) $$('p.en:not(.sub)', box())[pi].scrollIntoView({ block: 'center', behavior: 'smooth' }); };
      $('#h').onclick = hint;
      $('#sh').onclick = () => { wrong[k].seen = true; lit('show'); };
      onTap = s => {
        if (good().includes(s)) return lit('ok');
        tries++;
        s.classList.add('miss');
        const sameP = +s.closest('p').dataset.par === pi;
        if (tries >= 3) return lit('show');
        $('#m1').innerHTML = `<p>${sameP ? 'Abzas düzdür, amma cavab başqa cümlədədir.' : tries === 1 ? `Bu cümlə deyil. ${hintPP ? `Sualdakı <span class="en"><b>"${esc(hintPP)}"</b></span> sözlərinin sinonimini axtar.` : 'Açar sözü seç və yenidən bax.'}` : par}</p>`;
      };
    } else if (!read && li >= 0) {
      s1.innerHTML = `<h3>1. ${guide ? 'Oxu və dinlə' : 'Yenidən eşit'}</h3><p>${how(r)}</p><p>${guide ? 'Əvvəl sualı oxu və cavabın necə söz olacağını düşün. Sonra dinlə: danışan fikrini dəyişə bilər.' : 'Yalnız cavab olan hissə səslənəcək. Mətnə baxmadan tutmağa çalış.'}</p><p class="row"><button class="small" id="pl1">Hissəni dinlə</button><button class="ghost small" id="pl2">Yavaş dinlə</button></p>`;
      const go = v => { if (pl.audio) { pl.audio.playbackRate = v; const x = $('.sp', host); if (x) x.value = v; } pl.near(guide ? Math.min(li - 1, Math.max(heardTo, li - 6)) : li - 1, li + (guide || r.tag === 'mcq' ? 1 : 0)); };
      $('#pl1').onclick = () => go(1);
      $('#pl2').onclick = () => go(0.75);
      retry();
    } else { s1.innerHTML = `<h3>1. Necə yanaşmalı</h3><p>${how(r)}</p>`; retry(); }

    function retry() {
      const s2 = $('#c-2'), val = r.val ?? r.right;
      s2.innerHTML = `<h3>2. ${guide ? 'Cavab ver' : 'İndi cavab ver'}</h3>${r.o ? `<div class="seg pickers">${r.o.map(o => `<button class="ghost small en" data-v="${o[0]}">${r.o.every(x => !x[1] || x[1].length > 24) || r.o.some(x => x[1].length > 24) ? o[0] : esc(o[1] || o[0])}</button>`).join('')}</div>` : `<form class="row"><input type="text" style="max-width:260px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Yeni cavab"><button class="small">Yoxla</button></form>`}<p class="row"><button class="link" id="sk">Cavabı göstər</button></p>`;
      const say = v => (r.o ? (/ng$/.test(r.tag) ? r.o.find(x => x[0] === v)?.[1] : `${v} ${r.o.find(x => x[0] === v)?.[1] || ''}`.trim()) : v);
      /* a second chance with a hint before the answer is shown */
      const miss = v => {
        if (!guide) return false;
        if (!r.your) { r.your = say(v); onAnswer?.(n, v); }
        if (again) return false;
        again = true;
        $('.try', s2)?.remove();
        s2.insertAdjacentHTML('beforeend', `<p class="bad try">Hələ düz deyil. ${hintPP ? `Sualdakı <span class="en"><b>"${esc(hintPP)}"</b></span> ${read ? 'mətndə' : 'səsdə'} başqa sözlərlə deyilir.` : how(r)} Bir də yoxla.</p>`);
        return true;
      };
      const taken = () => (guide && r.tag === 'multi' ? wrong.filter(w => w !== wrong[k] && w.r.g === r.g).map(w => w.pick) : []);
      const done = ok => { $('.try', s2)?.remove(); if (ok && guide && !r.your) wrong[k].first = true; wrong[k].seen = true; if (ok) wrong[k].fixed = true; $$('button,input', s2).forEach(b => (b.disabled = true)); $('#sk')?.parentElement.remove(); s2.insertAdjacentHTML('beforeend', ok === null ? '' : `<p class="${ok ? 'yes' : 'bad'}">${ok ? 'Düzdür. Bu dəfə özün tapdın.' : 'Yenə düz deyil. Aşağıda birlikdə baxaq.'}</p>`); reveal(); };
      $$('[data-v]', s2).forEach(b => (b.onclick = () => { const v = b.dataset.v, ok = r.tag === 'multi' ? r.g.a.includes(v) && (guide ? !taken().includes(v) : v === r.right) : v === val; b.classList.remove('ghost'); if (!ok) { b.classList.add('rec'); b.disabled = true; if (miss(v)) return; } else if (guide) { if (!r.your) onAnswer?.(n, v); if (r.tag === 'multi') { wrong[k].pick = v; if (v !== r.right) { const x = r.g.a.indexOf(v); r.right = v; if (Array.isArray(r.g.loc)) r.loc = r.g.loc[x]; } } } done(ok); }));
      const f = $('form', s2);
      if (f) f.onsubmit = e => { e.preventDefault(); const v = $('input', f).value; if (!v.trim()) return; const ok = same(v, r.all || [r.right]); if (!ok && miss(v)) return; if (ok && guide && !r.your) onAnswer?.(n, v); done(ok); };
      $('#sk').onclick = () => { if (guide && !r.your) onAnswer?.(n, ''); done(null); };
    }

    function reveal() {
      heardTo = li;
      const good = wrong[k].first;
      const [why, text] = diagnose(r, src, read ? 'mətndə' : 'səsdə'), s3 = $('#c-3'), pick = wrong[k].why || why;
      const ev = read ? '' : li >= 0 ? `<div class="script">${[li - 1, li, li + 1].filter(x => ls[x]).map(x => `<p data-x="${x}" class="${x === li ? 'key' : ''}"><b>${esc(P.names?.[ls[x].who] || ls[x].who)}</b> <span class="en">${x === li ? esc(ls[x].t).replace(esc(find), `<mark>${esc(find)}</mark>`) : esc(ls[x].t)}</span></p>`).join('')}</div>` : '';
      s3.innerHTML = `<h3>3. Nə üçün belədir?</h3><p>Düzgün cavab: <b class="en ans">${esc(r.right)}</b></p>${ev}
        ${r.pp?.length ? `<table class="two pp"><tr><th>Sualda</th><th>${read ? 'Mətndə' : 'Səsdə'}</th></tr>${r.pp.map(([a, b]) => `<tr><td class="en">${esc(a)}</td><td class="en">${esc(b)}</td></tr>`).join('')}</table>` : ''}
        ${r.ex ? `<p>${esc(r.ex)}</p>` : ''}${text && !good && !(guide && !r.your) ? `<div class="trap"><b>Səhvin yeri.</b> ${esc(text)}</div>` : ''}
        ${good ? '' : `<p style="margin-bottom:6px"><b>${guide ? 'Nə çətin idi?' : 'Səhvin səbəbi nə idi?'}</b></p><div class="tags" id="wy">${Object.entries(WHY).map(([x, t]) => `<button data-w="${x}">${t}</button>`).join('')}</div><p id="fx"></p>`}
        <p class="row">${k + 1 < wrong.length ? `<button id="nx">${guide ? 'Növbəti sual' : 'Növbəti səhv'}</button>` : '<button id="nx">Yekuna bax</button>'}${r.pp?.length ? '<button class="ghost" id="pc">İfadələri kartlara at</button>' : ''}</p>
        <div class="askbox"><b>${guide ? 'Cavabı necə tapdın? Bir cümlə ilə yaz, AI məntiqini yoxlasın' : 'Hələ aydın deyil?'}</b><div class="tags">${[...(guide ? ['Burada tələ nə idi?', r.o ? 'Digər variantlar niyə olmur?' : 'Başqa söz niyə olmaz?'] : ['Daha sadə izah et', 'Mənim cavabım niyə olmur?']), 'Oxşar bir sual ver'].map(q => `<button data-ask="${q}">${q}</button>`).join('')}</div><form class="row"><input type="text" placeholder="${guide ? 'Mən belə düşündüm: ...' : 'Sualını yaz'}" aria-label="Köməkçiyə sual"><button class="small">${guide ? 'Göndər' : 'Soruş'}</button></form><div id="aa" aria-live="polite"></div></div>`;
      const set = w => { wrong[k].why = w; $$('[data-w]', s3).forEach(b => b.setAttribute('aria-pressed', b.dataset.w === w)); $('#fx').textContent = FIX[w]; const e = S.errors.find(x => x.src === `${T.id}:${n}`); if (e) { e.why = w; e.rule = FIX[w]; save(); } };
      if (!good) set(pick);
      $$('[data-w]', s3).forEach(b => (b.onclick = () => set(b.dataset.w)));
      $$('.script p', s3).forEach(p => (p.querySelector('b').onclick = () => pl?.near(+p.dataset.x, +p.dataset.x)));
      $('#pc')?.addEventListener('click', e => { const c = r.pp.filter(([a, b]) => addCard(b.slice(0, 60), `sinonimi: ${a}`, find || '', 'köməkçi')).length; e.target.disabled = true; e.target.textContent = c ? `${c} kart əlavə olundu` : 'Artıq kartlardadır'; });
      $('#nx').onclick = () => { pl?.audio?.pause(); open(k + 1); };
      const hist = [];
      const askAi = async q => {
        const out = $('#aa');
        out.insertAdjacentHTML('beforeend', `<p class="mute"><b>${esc(q)}</b></p><div class="wait mute">Düşünür</div>`);
        const w = out.lastElementChild;
        try {
          const a = await ai.tutor(q, hist, `${guide ? 'The student and you solve a test together. If the student explains how they found the answer, say honestly whether the reasoning is right, what they missed, and what to look for next time. The question is from' : 'The student reviews a mistake in'} IELTS ${T.skill}, question type ${TAGS[r.tag] || r.tag}.\nQuestion: ${r.q}\n${r.o ? `Options: ${r.o.map(o => o.join(' ')).join('; ')}\n` : ''}Student's answer: ${r.your || 'blank'}\nCorrect answer (this key is verified, never dispute it): ${r.right}\nEvidence: ${read ? P.paras[Math.max(0, pi)] : ls.slice(Math.max(0, li - 2), li + 3).map(l => l.t).join('\n')}`);
          hist.push({ role: 'user', parts: [{ text: q }] }, { role: 'model', parts: [{ text: a }] });
          w.className = 'answer';
          w.innerHTML = md(a);
          track('tutor');
        } catch (x) { w.className = 'bad'; w.innerHTML = `${esc(x.message)}${ai.ready() ? '' : ' <a href="#/settings">Ayarlar</a>'}`; }
      };
      $$('[data-ask]', s3).forEach(b => (b.onclick = () => askAi(b.dataset.ask)));
      $('form', $('.askbox', s3)).onsubmit = e => { e.preventDefault(); const i = $('input', e.target), v = i.value.trim(); if (v) { i.value = ''; askAi(v); } };
      s3.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    host.scrollTop = 0;
  }

  function end() {
    onTap = null;
    stop();
    if (guide) {
      const one = wrong.filter(w => w.first).length, two = wrong.filter(w => w.fixed && !w.first).length;
      host.innerHTML = `<div class="coach"><h2>Hissə bitdi</h2><div class="bands"><div class="all"><b>${one}/${wrong.length}</b>birinci cəhddə</div><div><b>${two}</b>ipucundan sonra</div><div><b>${wrong.length - one - two}</b>birlikdə</div></div>
        <p>${one / wrong.length >= 0.75 ? 'Üsul oturub. Növbəti hissəni köməksiz və vaxtla həll et.' : 'Bu sual növlərində bir hissə də birlikdə keç, sonra eyni növü tək yoxla.'}</p>
        <p class="row"><button id="gf">Bala və bütün cavablara bax</button><button class="ghost" id="ag">Yenidən keç</button></p></div>`;
      $('#gf').onclick = () => { kill(); close(true); };
      $('#ag').onclick = () => { wrong.forEach(w => { w.r.your = ''; w.first = w.fixed = w.seen = false; w.pick = ''; }); part = -1; heardTo = 0; open(0); };
      return;
    }
    const fixed = wrong.filter(w => w.fixed).length, by = {};
    wrong.forEach(w => { if (w.why) { by[w.why] = (by[w.why] || 0) + 1; } });
    const top = Object.entries(by).sort((a, b) => b[1] - a[1]), key = `${T.id}:${idx.join()}`;
    if (S.heard[key] !== 1) { top.forEach(([w, n]) => (S.why[w] = (S.why[w] || 0) + n)); S.heard[key] = 1; track('coach'); save(); }
    const tags = [...new Set(wrong.map(w => w.r.tag))];
    host.innerHTML = `<div class="coach"><h2>Yekun</h2><div class="bands"><div class="all"><b>${wrong.length}</b>səhvə baxdıq</div><div><b>${fixed}</b>ikinci cəhddə özün düzəltdin</div></div>
      <p>${fixed / wrong.length >= 0.6 ? 'Cavabların çoxunu özün tapa bilirsən. Deməli problem bilikdə yox, vaxt və diqqətdədir.' : 'Çoxu ikinci cəhddə də çətin idi. Əvvəl söz və ifadələri möhkəmlət, sonra sürətə keç.'}</p>
      ${top.length ? `<h3>Səbəblər</h3><ul class="bars">${top.map(([w, n]) => `<li><span>${WHY[w]}</span><div class="bar"><i style="width:${n / wrong.length * 100}%"></i></div><span class="n">${n}</span></li>`).join('')}</ul><div class="trap" style="background:var(--blue-soft)"><b>Növbəti testdə bir şeyə fikir ver.</b> ${FIX[top[0][0]]}</div>` : ''}
      <h3>Bu sual növlərinin üsulu</h3><ul>${tags.map(t => `<li><a href="${linkFor(`${T.skill}:${t}`)}">${TAGS[t] || t}</a></li>`).join('')}</ul>
      <p class="row"><button id="nt">Qeyd dəftərinə yaz</button><button class="ghost" id="ag">Yenidən keç</button><button class="ghost" id="bk">Suallara qayıt</button><a class="btn ghost" href="#/${T.skill}">Başqa test</a></p><p class="mute">Səhvlər səhv dəftərindədir və bir neçə gün sonra yenidən soruşulacaq.</p></div>`;
    $('#nt').onclick = e => {
      S.notes.unshift({ id: uid(), t: `${T.title}: səhvlərim`, d: day(), src: location.hash, b: wrong.map(w => `${w.n}. ${w.r.q}\nMənim cavabım: ${w.r.your || 'boş'}\nDüzgün: ${w.r.right}${w.r.loc ? `\nSübut: "${w.r.loc}"` : ''}${w.why ? `\nSəbəb: ${WHY[w.why]}` : ''}`).join('\n\n') + (top.length ? `\n\nQayda: ${FIX[top[0][0]]}` : '') });
      track('notes');
      save();
      e.target.disabled = true;
      toast('Qeyd dəftərinə yazıldı');
    };
    $('#ag').onclick = () => { part = -1; open(0); };
    $('#bk').onclick = leave;
  }
  function kill() { alive = false; onTap = null; stop(); document.removeEventListener('click', tap, true); }
  function leave() { kill(); close(); }
  await open(Math.max(0, wrong.findIndex(w => w.n === goal)));
  return kill;
}

/* guided correction for an essay or a recorded answer */
export function coachText(host, { errors = [], upgrade = [], text = '', rewrite, close, say }) {
  const list = errors.filter(e => e.wrong && e.right && e.wrong !== e.right), ups = upgrade.filter(u => u.from && u.to);
  const steps = [...list.map(e => ({ e })), ...ups.map(u => ({ u })), ...(rewrite ? [{ w: rewrite }] : [])];
  let i = 0, right = 0;
  const around = w => { const s = splitS(text).find(x => x.toLowerCase().includes(w.toLowerCase())) || w, k = s.toLowerCase().indexOf(w.toLowerCase()); return k < 0 ? esc(s) : `${esc(s.slice(0, k))}<mark>${esc(s.slice(k, k + w.length))}</mark>${esc(s.slice(k + w.length))}`; };
  const draw = () => {
    const x = steps[i];
    if (!x) {
      host.innerHTML = `<div class="coach"><h2>Yekun</h2><p>${list.length ? `${list.length} səhvdən ${right}-ni özün düzəltdin.` : ''} İndi eyni mövzunu bu düzəlişlərlə bir də ${say ? 'danış' : 'yaz'}: ikinci variant balı ən çox qaldıran məşqdir.</p><p class="row"><button id="bk">Nəticəyə qayıt</button></p></div>`;
      $('#bk').onclick = close;
      return;
    }
    const bar = `<div class="row between"><h2>${x.e ? `Səhv ${i + 1} / ${list.length}` : x.u ? 'Daha güclü ifadə' : 'Abzası yenidən yaz'}</h2><button class="ghost small" id="c-x">Nəticəyə qayıt</button></div><div class="prog"><i style="width:${i / steps.length * 100}%"></i></div>`;
    if (x.w) {
      host.innerHTML = `<div class="coach">${bar}<p>Ən zəif abzasını düzəlişləri nəzərə alıb yenidən yaz, sonra band 8 variantı ilə tutuşdur.</p><textarea rows="8" class="en" aria-label="Yeni abzas"></textarea><p class="row" style="margin-top:10px"><button id="ok">Müqayisə et</button></p><div id="o"></div></div>`;
      $('#ok').onclick = () => { $('#o').innerHTML = `<h3>Band 8 variantı</h3><p class="en essay">${esc(x.w)}</p><p>Üç şeyi müqayisə et: birinci cümlə fikri aydın deyirmi, nümunə konkretdirmi, cümlələr müxtəlif uzunluqdadırmı?</p><button id="nx">Yekun</button>`; $('#nx').onclick = () => { i++; draw(); }; };
    } else {
      const from = x.e ? x.e.wrong : x.u.from, to = x.e ? x.e.right : x.u.to;
      host.innerHTML = `<div class="coach">${bar}<div class="card"><p class="en big-q">${around(from)}</p></div><p>${x.e ? 'İşarələnən hissədə səhv var. Əvvəl özün düzəlt.' : 'Cümlə səhv deyil, amma sadədir. Daha dəqiq və ya akademik necə deyərsən?'}</p><form class="row"><input type="text" class="en" style="max-width:420px" value="${x.e ? esc(from) : ''}" autocomplete="off" spellcheck="false" aria-label="Düzəliş"><button class="small">Yoxla</button><button type="button" class="link" id="sh">Göstər</button></form><div id="o" aria-live="polite"></div></div>`;
      const fin = v => {
        const ok = v !== null && same(v, [to]);
        if (ok && x.e) right++;
        $$('form button, form input', host).forEach(b => (b.disabled = true));
        $('#o').innerHTML = `<p>${v === null ? '' : ok ? '<b class="yes">Düzdür.</b> ' : x.e ? '<b class="bad">Tam deyil.</b> ' : ''}<b class="en">${esc(to)}</b></p><p>${esc(x.e ? x.e.why : x.u.az)}</p><p class="row"><button id="nx">${i + 1 < steps.length ? 'Növbəti' : 'Yekun'}</button>${x.u ? '<button class="ghost" id="ac">Karta at</button>' : ''}${say ? '<button class="ghost" id="sy">Dinlə və təkrarla</button>' : ''}</p>`;
        $('#nx').onclick = () => { i++; draw(); };
        $('#nx').focus();
        $('#ac')?.addEventListener('click', e => { addCard(to, x.u.az, '', 'köməkçi'); e.target.disabled = true; });
        $('#sy')?.addEventListener('click', () => say(to));
      };
      $('form', host).onsubmit = e => { e.preventDefault(); const v = $('form input', host).value.trim(); if (v && (x.u || clean(v) !== clean(from))) fin(v); else toast('Əvvəl düzəliş et.'); };
      $('#sh').onclick = () => fin(null);
      $('form input', host).focus();
    }
    $('#c-x').onclick = close;
  };
  steps.length ? draw() : (host.innerHTML = '<div class="coach"><p>Düzəldiləsi səhv qeyd olunmayıb.</p><button id="bk">Qayıt</button></div>', ($('#bk').onclick = close));
}
