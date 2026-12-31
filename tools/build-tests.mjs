/* Turns the plain-text test sources in src/ into data/l/*.json and data/r/*.json.
   Notes added by enrich (explanations, paraphrase pairs) live in src/notes/*.json and are merged here. */
import zlib from 'node:zlib';
import fs from 'node:fs';

/* whole files only: the recorder reads them while this runs */
function put(f, text) {
  if (fs.existsSync(f) && fs.readFileSync(f, 'utf8') === text) return;
  fs.writeFileSync(f + '.tmp', text);
  fs.renameSync(f + '.tmp', f);
}
const root = new URL('../', import.meta.url).pathname;
const V = { em: 'bf_emma', is: 'bf_isabella', al: 'bf_alice', li: 'bf_lily', ge: 'bm_george', le: 'bm_lewis', da: 'bm_daniel', fa: 'bm_fable', he: 'af_heart', be: 'af_bella', sa: 'af_sarah', ae: 'af_aoede', ko: 'af_kore', no: 'af_nova', mi: 'am_michael', fe: 'am_fenrir', pu: 'am_puck', er: 'am_eric', li2: 'am_liam' };
const ROM = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi'];
const LET = 'ABCDEFGHIJKLM';
const WORD = ['', 'one', 'two', 'three', 'four'];
export const norm = s => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s*[–—]\s*/g, ', ').replace(/[ \t]+/g, ' ').trim();
let seed = 1;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let problems = [];
const bad = m => problems.push(m);

function locator(src, listening) {
  const units = src.map(norm);
  const sentence = (u, k) => { const s = u.slice(0, k).search(/[^.!?]*$/), e = u.slice(k).search(/[.!?](\s|$)/); return u.slice(s, e < 0 ? undefined : k + e).trim(); };
  return {
    snip(s) {
      const x = norm(s);
      for (let i = 0; i < units.length; i++) { const k = units[i].toLowerCase().indexOf(x.toLowerCase()); if (k >= 0) return { u: i, k, loc: units[i].slice(k, k + x.length) }; }
      return null;
    },
    word(a, after) {
      const re = new RegExp('(?<![\\w-])' + esc(norm(a)) + '(?![\\w-])', 'gi'), hits = [];
      units.forEach((u, i) => { for (const m of u.matchAll(re)) hits.push({ u: i, k: m.index, loc: listening ? u : sentence(u, m.index) }); });
      if (!hits.length) return null;
      return hits.length === 1 ? hits[0] : Object.assign(hits.find(h => h.u * 1e5 + h.k >= after) || hits[0], { many: hits.length });
    }
  };
}

function groups(blocks, first, src, id, listening) {
  const find = locator(src, listening), out = [];
  let n = first, at = 0;
  const cite = (s, what) => { const h = find.snip(s); if (!h) { bad(`${id} no snippet: ${s} (${what})`); return { loc: '', u: 0, k: 0 }; } return h; };
  const cut = l => { const m = l.match(/^(.*?)\s*>>\s*(.*?)(?:\s*\/\/\s*(.*))?$/); if (!m) { bad(`${id} no evidence: ${l}`); return [l, '', '']; } return [m[1], m[2], m[3]]; };
  const order = (hits, tag) => { let p = -1; for (const h of hits) { const c = h.u * 1e5 + h.k; if (c < p - (listening ? 0 : 0)) bad(`${id} ${tag} not in order: ${h.loc.slice(0, 60)}`); p = c; } };
  for (const b of blocks) {
    const [head, ...rest] = b.trim().split('\n');
    const [h1, title = '', fig] = head.split('|').map(x => x.trim());
    const [kind, ...lim_] = h1.split(' ');
    const lim = lim_.join(' '), L = rest.filter(l => l.trim());
    const start = n;
    if (['form', 'notes', 'summary', 'flow', 'sentence', 'table', 'wordbank', 'diagram'].includes(kind)) {
      const extra = L.filter(l => l.startsWith('x:')).flatMap(l => l.slice(2).split(',').map(s => s.trim()));
      const body = L.filter(l => !l.startsWith('x:')).join('\n');
      const a = {}, loc = {}, ex = {}, hits = [];
      const text = body.replace(/\[\[(.+?)\]\]/g, (_, full) => {
        const [raw, note = ''] = full.split('#'), [w, snip] = raw.split('@'), alts = w.split('/').map(s => s.trim());
        let h;
        if (snip) h = cite(snip, w); else { h = find.word(alts[0], at); if (!h) { bad(`${id} answer not in text: ${w}`); h = { loc: '', u: 0, k: 0 }; } else if (h.many > 1 && !listening) bad(`${id} answer "${w}" occurs ${h.many} times, add @snippet`); }
        if (kind !== 'wordbank') { const max = /ONE/.test(lim) ? 1 : /TWO/.test(lim) ? 2 : 3; if (alts[0].split(' ').filter(x => !/^[\d£$€]/.test(x)).length > max) bad(`${id} over limit: ${w}`); }
        at = h.u * 1e5 + h.k; hits.push(h);
        a[n] = alts; loc[n] = h.loc; if (note) ex[n] = note.trim();
        return `[[${n++}]]`;
      });
      order(hits, kind);
      if (kind === 'wordbank') {
        const opts = [...Object.values(a).map(x => x[0]), ...extra].sort((x, y) => x.localeCompare(y)).map((o, i) => [LET[i], o]);
        out.push({ t: 'match', tag: 'wordbank', reuse: false, title, lead: `Complete the summary using the list of words, A-${LET[opts.length - 1]}, below.`, summary: text, opts, items: Object.keys(a).map(k => ({ n: +k, q: '', a: opts.find(o => o[1] === a[k][0])[0], loc: loc[k], ex: ex[k] })) });
      } else out.push({ t: 'gap', tag: kind === 'table' ? 'notes' : kind, look: kind, fig, lim, title, text, a, ex, loc });
    } else if (['tfng', 'ynng'].includes(kind)) {
      const hits = [], items = L.map(l => { const m = l.match(/^(T|F|NG|Y|N)\s+(.*)$/), [q, s, x] = cut(m[2]), h = cite(s, q); hits.push(h); return { n: n++, q, a: m[1], loc: h.loc, ex: x }; });
      order(hits, kind);
      out.push({ t: kind, tag: kind, lead: kind === 'tfng' ? 'Do the following statements agree with the information given in the passage?' : 'Do the following statements agree with the claims of the writer?', items });
    } else if (kind === 'short') {
      const hits = [], items = L.map(l => { const [line, ex] = l.split(' // '), [q, ans] = line.split(' = '), [w, s] = ans.split('@'), alts = w.split('/').map(x => x.trim()), h = s ? cite(s, q) : find.word(alts[0], at) || (bad(`${id} short ${w}`), { loc: '', u: 0, k: 0 }); if (!s && h.many > 1 && !listening) bad(`${id} short "${w}" ${h.many} times`); at = h.u * 1e5 + h.k; hits.push(h); return { n: n++, q, a: alts, loc: h.loc, ex }; });
      order(hits, kind);
      out.push({ t: 'short', tag: 'short', lim: lim || 'NO MORE THAN TWO WORDS AND/OR A NUMBER', items });
    } else if (kind === 'mcq' || kind === 'multi') {
      const qs = []; for (const l of L) { if (/^Q /.test(l)) { const [q, s, x] = cut(l.slice(2)); qs.push({ q, h: cite(s, q), ex: x, o: [] }); } else { const [o, s] = l.slice(1).split('>>').map(x => x.trim()); qs.at(-1).o.push([l[0] === '+', o, s && cite(s, o).loc]); } }
      if (kind === 'mcq') {
        order(qs.map(q => q.h), kind);
        let last = '';
        out.push({ t: 'mcq', tag: 'mcq', items: qs.map(q => { let a; for (let k = 0; k < 6; k++) { shuffle(q.o); a = LET[q.o.findIndex(o => o[0])]; if (a !== last) break; } last = a; if (q.o.filter(o => o[0]).length !== 1 || q.o.length !== (listening ? 3 : 4)) bad(`${id} mcq options: ${q.q}`); return { n: n++, q: q.q, o: q.o.map(o => o[1]), a, loc: q.h.loc, ex: q.ex }; }) });
      } else for (const q of qs) { shuffle(q.o); const a = q.o.flatMap((o, i) => o[0] ? [LET[i]] : []); if (q.o.length !== 5 || a.length !== 2) bad(`${id} multi options ${q.q}`); out.push({ t: 'multi', tag: 'multi', n: [n++, n++], q: q.q, o: q.o.map(o => o[1]), a, loc: q.o.filter(o => o[0]).map(o => o[2] || (bad(`${id} multi without evidence: ${o[1]}`), '')), ex: q.ex }); }
    } else if (kind === 'headings') {
      const it = [], opts = []; for (const l of L) { if (l.startsWith('x:')) { opts.push(l.slice(2).trim()); continue; } const [, p, r] = l.match(/^([A-H]):\s*(.*)$/), [h, s, x] = cut(r), c = cite(s, h); if (LET[c.u] !== p) bad(`${id} heading ${p} evidence in ${LET[c.u]}`); opts.push(h); it.push({ p, h, loc: c.loc, ex: x }); }
      shuffle(opts);
      out.push({ t: 'match', tag: 'headings', reuse: false, lead: `The passage has ${src.length} paragraphs, A-${LET[src.length - 1]}. Choose the correct heading for ${it.length === src.length ? 'each paragraph' : `paragraphs ${it[0].p}-${it.at(-1).p}`} from the list of headings below.`, opts: opts.map((o, i) => [ROM[i], o]), items: it.map(q => ({ n: n++, q: `Paragraph ${q.p}`, a: ROM[opts.indexOf(q.h)], loc: q.loc, ex: q.ex })) });
    } else if (kind === 'paragraph') {
      const items = L.map(l => { const [q, s, x] = cut(l), c = cite(s, q); return { n: n++, q, a: LET[c.u], loc: c.loc, ex: x }; });
      const dup = new Set(items.map(i => i.a)).size < items.length;
      out.push({ t: 'match', tag: 'paragraph', reuse: dup, lead: `The passage has ${src.length} paragraphs, A-${LET[src.length - 1]}. Which paragraph contains the following information?${dup ? ' You may choose any letter more than once.' : ''}`, opts: src.map((_, i) => [LET[i], '']), items });
    } else if (['features', 'endings', 'match', 'map'].includes(kind)) {
      const it = [], opts = []; for (const l of L) { if (l.startsWith('x:')) { opts.push(l.slice(2).trim()); continue; } const [r, s, x] = cut(l), i = r.indexOf(' = '), [q, o] = kind === 'features' ? [r.slice(i + 3), r.slice(0, i)] : [r.slice(0, i), r.slice(i + 3)], c = cite(s, q); it.push({ q, o, loc: c.loc, ex: x, c }); if (!opts.includes(o)) opts.push(o); }
      if (kind === 'endings' || listening) order(it.map(i => i.c), kind);
      if (kind === 'map') out.push({ t: 'match', tag: 'map', reuse: false, map: lim, lead: title || 'Label the map below. Choose the correct letter, A-H.', opts: LET.slice(0, 8).split('').map(l => [l, '']), items: it.map(q => ({ n: n++, q: q.q, a: q.o, loc: q.loc, ex: q.ex })) });
      else {
        kind === 'features' && !listening ? opts.sort((a, b) => a.localeCompare(b)) : shuffle(opts);
        const reuse = new Set(it.map(i => i.o)).size < it.length, last = LET[opts.length - 1];
        const lead = title || (kind === 'endings' ? `Complete each sentence with the correct ending, A-${last}, below.` : `Look at the following statements and the list below. Match each statement with the correct ${lim || 'option'}, A-${last}.`);
        out.push({ t: 'match', tag: kind === 'match' ? 'features' : kind, reuse, lead: lead + (reuse ? ' You may use any letter more than once.' : ''), opts: opts.map((o, i) => [LET[i], o]), items: it.map(q => ({ n: n++, q: q.q, a: LET[opts.indexOf(q.o)], loc: q.loc, ex: q.ex })) });
      }
    } else bad(`${id} unknown block ${kind}`);
    if (n === start) bad(`${id} empty block ${kind}`);
  }
  return [out, n];
}

function notes(id, gs) {
  const f = `${root}src/notes/${id}.json`, N = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : {};
  const get = n => N[n] || {};
  /* a note written in the source itself: "text ~ word in question = word in passage; ..." */
  const own = x => { const [ex, p] = (x || '').split(/(?:^| )~ /); return [ex, p?.split('; ').map(s => s.split(' = ').map(y => y.trim())).filter(y => y.length === 2)]; };
  const same = p => (p?.length ? `Sualdakı ${p.map(([a, b]) => `"${a}" burada "${b}"`).join(', ')} kimi verilib.` : '');
  for (const g of gs) {
    if (g.t === 'gap') { g.pp = {}; for (const n in g.a) { const [ex, pp] = own(g.ex[n]), p = pp || get(n).pp; g.ex[n] = ex || get(n).ex || same(p); if (p?.length) g.pp[n] = p; } }
    else if (g.t === 'multi') { const [ex, pp] = own(g.ex), p = pp || get(g.n[0]).pp; g.ex = ex || get(g.n[0]).ex || same(p); if (p?.length) g.pp = p; }
    else for (const q of g.items) { const [ex, pp] = own(q.ex), p = pp || get(q.n).pp; q.ex = ex || get(q.n).ex || same(p); if (p?.length) q.pp = p; }
  }
  return gs;
}
const NEED_R = [13, 26, 40], NEED_L = [10, 20, 30, 40];

export function reading(txt) {
  const [head, ...parts] = txt.trim().split(/\n@@ /), [id, title, hard] = head.replace(/^# /, '').split('|').map(s => s.trim());
  let n = 1; seed = hash(id);
  const ps = parts.map((p, i) => {
    const [body, ...blocks] = p.split(/\n== /), [t, ...paras] = body.split('\n').map(l => l.trim()).filter(Boolean);
    const [name, sub = ''] = t.split('|').map(s => s.trim()), src = paras.map(norm);
    const w = src.join(' ').split(/\s+/).length;
    if (w < 640 || w > 1000) bad(`${id}-${i + 1} has ${w} words`);
    const [gs, next] = groups(blocks, n, src, `${id}-${i + 1}`);
    if (next - 1 !== NEED_R[i]) bad(`${id}-${i + 1} ends at question ${next - 1}`);
    n = next;
    const lettered = src.every((x, k) => x.startsWith(`${LET[k]} `)), cutL = l => (lettered && src.some(x => x.startsWith(l)) && /^[A-J] /.test(l) ? l.slice(2) : l);
    for (const g of gs) { if (g.t === 'gap') Object.keys(g.loc).forEach(k => (g.loc[k] = cutL(g.loc[k]))); else if (g.t === 'multi') g.loc = g.loc.map(cutL); else g.items.forEach(q => (q.loc = cutL(q.loc))); }
    return { title: name, sub, words: w, paras: lettered ? src.map(x => x.slice(2)) : src, groups: notes(`${id}-${i + 1}`, gs) };
  });
  const w = ps.reduce((s, p) => s + p.words, 0);
  if (ps.length !== 3 || w < 2100 || w > 2800) bad(`${id} total ${w} words, ${ps.length} passages`);
  return { id, title, kind: 'full', skill: 'reading', level: hard ? 'C1' : 'B2-C1', ...(hard ? { hard: true } : {}), parts: ps };
}

export function listening(txt) {
  const [head, ...parts] = txt.trim().split(/\n@@ /), [id, title, kind] = head.replace(/^# /, '').split('|').map(s => s.trim()), hard = kind === 'hard', rev = +(kind || '').replace('rev', '') || 0;
  let n = 1; seed = hash(id);
  const ps = parts.map((p, i) => {
    const [body, ...blocks] = p.split(/\n== /), [t, who, intro, ...lines] = body.split('\n').map(l => l.trim()).filter(Boolean);
    const voices = { N: 'bm_lewis' }, names = { N: 'Narrator' };
    for (const m of who.matchAll(/(\w)=(\w+):([^,]+)/g)) { voices[m[1]] = V[m[2]]; names[m[1]] = m[3].trim(); if (!V[m[2]]) bad(`${id} voice ${m[2]}`); }
    const first = n, last = NEED_L[i], what = i % 2 ? (i === 1 ? 'talk' : 'talk') : i === 2 ? 'discussion' : 'conversation';
    const cutAt = lines.findIndex(l => /^---/.test(l)), mid = cutAt < 0 ? 0 : +lines[cutAt].slice(3);
    const s = [`N: Part ${WORD[i + 1]}. ${intro}`, `N: First, you have some time to look at questions ${first} to ${mid ? mid - 1 : last}.`, `[p${mid ? 35 : 60}]`, `N: Now listen carefully, and answer questions ${first} to ${mid ? mid - 1 : last}.`];
    for (const l of lines) {
      if (/^---/.test(l)) s.push(`N: Before you hear the rest of the ${what}, you have some time to look at questions ${mid} to ${last}.`, '[p30]', `N: Now listen, and answer questions ${mid} to ${last}.`);
      else { if (!voices[l[0]] || l[1] !== ':') bad(`${id}-${i + 1} line: ${l.slice(0, 50)}`); s.push(norm(l)); }
    }
    s.push(`N: That is the end of part ${WORD[i + 1]}. You now have half a minute to check your answers.`, '[p30]');
    const script = s.join('\n'), src = s.filter(l => !/^\[p/.test(l)).map(l => l.slice(3)), w = src.join(' ').split(/\s+/).length;
    if (w < 480 || w > (hard || rev ? 1130 : 1050) || (rev && w < 780)) bad(`${id}-${i + 1} has ${w} words`);
    const [gs, next] = groups(blocks, n, src, `${id}-${i + 1}`, true);
    if (next - 1 !== last) bad(`${id}-${i + 1} ends at question ${next - 1}`);
    n = next;
    return { title: t, voices, names, words: w, script, groups: notes(`${id}-${i + 1}`, gs) };
  });
  if (ps.length !== 4) bad(`${id} has ${ps.length} parts`);
  return { id, title, kind: 'full', skill: 'listening', level: hard ? 'C1' : 'B2-C1', ...(hard ? { hard: true } : {}), ...(rev ? { rev } : {}), parts: ps };
}

const only = process.argv.slice(2);
const index = [];
const wait = [];
for (const [dir, out, fn] of [['listening', 'l', listening], ['reading', 'r', reading]]) for (const f of fs.readdirSync(`${root}src/${dir}`).sort()) {
  problems = [];
  let t;
  try { t = fn(fs.readFileSync(`${root}src/${dir}/${f}`, 'utf8')); } catch (e) { console.log(f, 'CRASH', e.stack.split('\n').slice(0, 3).join(' ')); process.exitCode = 1; continue; }
  if (!only.length || only.includes(t.id)) for (const p of problems) { console.log('ERR', p); process.exitCode = 1; }
  if (dir === 'listening') t = ready(t);
  if (!t) continue;
  put(`${root}data/${out}/${t.id}.json`, JSON.stringify(t));
  const tags = p => [...new Set(p.groups.map(g => g.tag))];
  const min = t.skill === 'listening' && Math.round((t.parts.reduce((s, p, i) => { const { v = 1, t: x } = JSON.parse(fs.readFileSync(`${root}audio/t/${t.id}-${i + 1}.json`)); return s + (x.at(-1)[1] + 31) / [0.9, 1.12, 1][v - 1]; }, 0) + 45 + 3 * 70 + 120) / 60);
  index.push({ id: t.id, title: t.title, skill: t.skill, kind: 'full', level: t.level, ...(t.hard ? { hard: true } : {}), ...(t.rev ? { rev: t.rev } : {}), ...(min ? { min } : {}), parts: t.parts.map(p => ({ title: p.title, words: p.words, tags: tags(p), n: p.groups.reduce((s, g) => s + (g.t === 'gap' ? Object.keys(g.a).length : g.t === 'multi' ? 2 : g.items.length), 0) })) });
}

/* A listening test is published together with its recordings. Until all four parts of a new
   script are recorded, it waits in next/ and the earlier version of the test stays in place. */
function ready(t) {
  const now = `${root}data/l/${t.id}.json`, next = `${root}next/${t.id}.json`, all = f => t.parts.every((p, i) => f(p, i + 1));
  const fits = (mp3, json) => (p, i) => { try { const j = JSON.parse(fs.readFileSync(json(i))); return fs.existsSync(mp3(i)) && (!t.rev || j.h === zlib.crc32(p.script)); } catch { return false; } };
  const mp3 = i => `${root}audio/${t.id}-${i}.mp3`, times = i => `${root}audio/t/${t.id}-${i}.json`, mp3n = i => `${root}next/${t.id}-${i}.mp3`, timesn = i => `${root}next/${t.id}-${i}.json`;
  if (all(fits(mp3, times))) return t;
  if (t.rev && all(fits(mp3n, timesn))) {
    t.parts.forEach((p, i) => { fs.renameSync(mp3n(i + 1), mp3(i + 1)); fs.renameSync(timesn(i + 1), times(i + 1)); });
    fs.rmSync(next, { force: true });
    console.log('published', t.id);
    return t;
  }
  fs.mkdirSync(`${root}next`, { recursive: true });
  put(next, JSON.stringify(t));
  wait.push(t.id);
  try { const old = JSON.parse(fs.readFileSync(now)); return old.parts.every((p, i) => fs.existsSync(mp3(i + 1))) ? old : null; } catch { return null; }
}
put(`${root}data/bank.json`, JSON.stringify(index));
if (wait.length) console.log('no audio yet:', wait.join(' '));
console.log(index.length, 'tests,', index.reduce((s, t) => s + t.parts.length, 0), 'parts');
