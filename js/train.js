import { $, $$, esc, shuffle } from './util.js';
import { S, addCard } from './store.js';
import { TAGS, grade, same } from './quiz.js';
import { tests, byId, lines, lineTimes } from './tests.js';
import { player, reader } from './player.js';
import { diagnose } from './coach.js';
import { openDock } from './dock.js';
import { maps } from './charts.js';

const LET = 'ABCDEFGHIJ';
const place = (T, p, r) => {
  const P = T.parts[p];
  if (T.skill === 'reading') return r.loc ? P.paras.findIndex(x => x.toLowerCase().includes(r.loc.toLowerCase())) : -1;
  const f = r.loc || (r.o ? '' : String(r.right));
  return f ? lines(P).findIndex(l => l.t.toLowerCase().includes(f.toLowerCase())) : -1;
};
const inPart = (T, p, tag) => Object.entries(grade(T.parts[p], {})).filter(([, r]) => (!tag || r.tag === tag) && place(T, p, r) >= 0).map(([n, r]) => ({ T, p, n: +n, r }));

/* questions of one type: first the parts already done, so that new full tests stay new */
export async function pick(skill, tag, count = 12) {
  const all = (await tests()).filter(t => t.skill === skill && t.kind !== undefined || t.skill === skill && !t.ai);
  const parts = all.flatMap(t => t.parts.map((x, p) => ({ t, p, x }))).filter(z => z.x.tags.includes(tag));
  const seen = z => !!S.seen[`${z.t.id}:${z.p}`], order = [...shuffle(parts.filter(seen)), ...shuffle(parts.filter(z => !seen(z)).reverse().slice(0, 24))];
  const out = [];
  for (const z of order) {
    if (out.length >= count) break;
    const T = await byId(z.t.id).catch(() => null);
    if (T) out.push(...shuffle(inPart(T, z.p, tag)).slice(0, 3));
  }
  return out;
}
export async function fromError(e) {
  const m = String(e.src).match(/^(.+):(\d+)$/);
  if (!m || !/^(reading|listening)$/.test(e.kind)) return null;
  const T = await byId(m[1]).catch(() => null);
  if (!T) return null;
  for (let p = 0; p < T.parts.length; p++) { const x = inPart(T, p).find(z => z.n === +m[2]); if (x) return x; }
  return null;
}

/* one question with only the paragraph or the piece of audio that holds its answer */
export async function ask(host, { T, p, n, r }, end) {
  const read = T.skill === 'reading', P = T.parts[p], at = place(T, p, r), ls = read ? null : lines(P), g = r.g, para = r.tag === 'paragraph' || r.tag === 'headings';
  let show = [at], opts = r.o;
  if (read && r.tag === 'paragraph') { show = shuffle([at, ...shuffle(P.paras.map((_, i) => i).filter(i => i !== at)).slice(0, 2)]).sort((a, b) => a - b); opts = show.map(i => [LET[i], '']); }
  else if (r.o?.length > 6 && r.val) opts = r.o.filter(o => o[0] === r.val || shuffle(r.o.filter(x => x[0] !== r.val)).slice(0, 4).includes(o));
  const q = r.tag === 'headings' ? 'Bu abzasın əsas fikri hansıdır?' : r.q, okLetter = r.tag === 'paragraph' ? LET[at] : r.val;
  host.innerHTML = `<div class="tr">${read ? `<div class="passage mini en" data-exam>${show.map(i => `<p>${para || show.length > 1 ? `<b class="par">${LET[i]}</b>` : ''}${esc(P.paras[i])}</p>`).join('')}</div>` : `<div id="tp"></div><p class="row"><button id="a1">Hissəni dinlə</button><button class="ghost" id="a2">Yavaş dinlə</button></p>`}
    ${g?.map || g?.fig ? `<div class="viz">${maps[g.map || g.fig]()}</div>` : ''}<p class="${r.tag === 'headings' ? '' : 'en'} big-q">${esc(q)}</p>${r.lim ? `<p class="mute en">${esc(r.lim)}</p>` : ''}
    ${opts ? `<div class="choices">${opts.map(o => `<button class="en" data-v="${o[0]}">${/ng$/.test(r.tag) ? esc(o[1]) : `<b>${o[0]}</b> ${esc(o[1] || (r.tag === 'paragraph' ? 'abzası' : ''))}`}</button>`).join('')}</div>` : '<form class="row"><input type="text" class="en" style="max-width:300px" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cavab"><button>Yoxla</button></form>'}<div class="out" aria-live="polite"></div></div>`;
  let pl = null;
  if (!read) {
    const t = T.ai ? null : await lineTimes(`${T.id}-${p + 1}`).catch(() => null), a = Math.max(0, at - 2), b = Math.min(ls.length - 1, at + 1);
    pl = T.ai || !t ? reader($('#tp', host), P, ls) : player($('#tp', host), `audio/${T.id}-${p + 1}.mp3`);
    const go = v => { if (pl.audio) pl.audio.playbackRate = v; t ? pl.seg(t[a][0], t[b][1]) : pl.seg(a); };
    $('#a1', host).onclick = () => go(1);
    $('#a2', host).onclick = () => go(0.75);
  }
  const close = (ok, your) => {
    $$('.choices button, form button, form input', host).forEach(b => { b.disabled = true; if (b.dataset.v) b.classList.toggle('ok', r.tag === 'multi' ? r.g.a.includes(b.dataset.v) : b.dataset.v === okLetter); });
    const y = opts ? (opts.find(o => o[0] === your)?.[1] || your) : your, tip = ok ? '' : diagnose({ ...r, your: y }, read ? P.paras.join('\n') : P.script, read ? 'mətndə' : 'səsdə')[1];
    if (r.loc && read) $$('.mini p', host).forEach(x => { x.innerHTML = x.innerHTML.replace(esc(r.loc), m => `<mark>${m}</mark>`); });
    const ev = read ? '' : `<div class="script">${[at - 1, at, at + 1].filter(i => ls[i]).map(i => `<p class="${i === at ? 'key' : ''}"><b>${esc(P.names?.[ls[i].who] || ls[i].who)}</b> <span class="en">${esc(ls[i].t)}</span></p>`).join('')}</div>`;
    $('.out', host).innerHTML = `<div class="verdict ${ok ? 'good' : 'bad'}"><b>${ok ? 'Düz.' : 'Səhv.'}</b> ${r.tag === 'paragraph' ? `${LET[at]} abzası.` : `Cavab: <span class="en">${esc(r.right)}</span>.`} ${esc(r.ex || '')}</div>${ev}${tip ? `<p>${esc(tip)}</p>` : ''}${r.pp?.length ? `<table class="two pp"><tr><th>Sualda</th><th>${read ? 'Mətndə' : 'Səsdə'}</th></tr>${r.pp.map(([a, b]) => `<tr><td class="en">${esc(a)}</td><td class="en">${esc(b)}</td></tr>`).join('')}</table>` : ''}<p class="row"><button id="nx">Davam</button>${ok ? '' : '<button class="ghost small" id="ai">AI ilə izah</button>'}${r.pp?.length ? '<button class="ghost small" id="pc">İfadələri kartlara at</button>' : ''}</p>`;
    $('#nx', host).onclick = () => { pl?.stop(); end(ok, y); };
    $('#ai', host)?.addEventListener('click', () => openDock(`IELTS ${T.skill} sualında səhv etdim (${TAGS[r.tag]}). Sual: "${r.q}". Cavabım: "${y || 'boş'}". Düzgün: "${r.right}". ${read ? 'Mətn' : 'Səsdə deyilən'}: "${read ? P.paras[at] : ls.slice(Math.max(0, at - 1), at + 2).map(l => l.t).join(' ')}". Cavabı necə tapmalı idim? Addım-addım göstər.`));
    $('#pc', host)?.addEventListener('click', e => { r.pp.forEach(([a, b]) => addCard(b.slice(0, 60), `sinonimi: ${a}`, r.loc || '', 'məşq')); e.target.disabled = true; });
    $('#nx', host).focus({ preventScroll: true });
    $('.out', host).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  $$('[data-v]', host).forEach(b => (b.onclick = () => { const v = b.dataset.v, ok = r.tag === 'multi' ? r.g.a.includes(v) : v === okLetter; if (!ok) b.classList.add('no'); close(ok, v); }));
  const f = $('form', host);
  if (f) f.onsubmit = e => { e.preventDefault(); const v = $('input', f).value.trim(); if (v) close(same(v, r.all || [r.right]), v); };
  return () => pl?.stop();
}
