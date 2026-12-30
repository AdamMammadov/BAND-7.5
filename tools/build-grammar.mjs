import { readFileSync, writeFileSync } from 'node:fs';

/* src/grammar/*.txt -> data/grammar4.js, checks the format of every lesson and question */
const root = new URL('../', import.meta.url), text = f => readFileSync(new URL(`src/grammar/${f}.txt`, root), 'utf8');
const V = JSON.parse(readFileSync(new URL('src/grammar/videos.json', root), 'utf8'));
const bad = [], seen = new Set();
const cut = (s, sep) => s.split(sep).map(x => x.trim());

function question(kind, s, at) {
  if (kind === 'X') {
    const [a, why] = cut(s, ' | '), [wrong, right] = cut(a, ' = ');
    if (!wrong || !right || !why) bad.push(`${at}: X ${s}`);
    return ['x', wrong, right, why];
  }
  const [q, o, why] = cut(s, ' | ');
  if (!q || !o || !why || !q.includes('___')) { bad.push(`${at}: ${kind} ${s}`); return []; }
  if (kind === 'T') return [q, o.replaceAll(' ~ ', '|'), why];
  const opts = cut(o, ' / '), a = opts.findIndex(x => x.endsWith('*'));
  if (a < 0 || opts.filter(x => x.endsWith('*')).length > 1 || opts.length < 3 || new Set(opts.map(x => x.replace('*', ''))).size < opts.length) bad.push(`${at}: options ${s}`);
  return [q, opts.map(x => x.replace(/\*$/, '')), a, why];
}

const films = s => (s.match(/[EIC]\d+/g) || []).filter(k => V[k] || (bad.push(`no video ${k}`), 0));
const lessons = [], more = {};
let cur;
for (const f of ['a1', 'a2', 'b1', 'b2', 'c1', 'more']) {
  for (const l of text(f).split('\n')) {
    const at = cur?.id;
    if (l.startsWith('# ')) {
      const h = cut(l.slice(2), '|');
      if (seen.has(h[0])) bad.push(`twice ${h[0]}`);
      seen.add(h[0]);
      cur = f === 'more' ? (more[h[0]] = { v: films(h[1]), q: [] }) : { id: h[0], lvl: h[1], t: h[2], v: films(h[3] || ''), exp: '', s: [], trap: '', q: [] };
      cur.id = h[0];
      if (f !== 'more') lessons.push(cur);
    } else if (/^[QTX] /.test(l)) cur.q.push(question(l[0], l.slice(2), at));
    else if (l.startsWith('> ')) { const p = cut(l.slice(2), ' = '); if (p.length !== 2) bad.push(`${at}: ${l}`); cur.s.push(p); }
    else if (l.startsWith('! ')) cur.trap = l.slice(2);
    else if (l.trim()) cur.exp += l + '\n';
  }
}
for (const g of lessons) if (g.s.length < 4 || g.q.length < 5 || !g.trap || !g.exp) bad.push(`${g.id}: s ${g.s.length} q ${g.q.length}`);
for (const g of lessons) g.exp = g.exp.trim();
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
for (const k in more) delete more[k].id;
writeFileSync(new URL('data/grammar4.js', root), `export default ${JSON.stringify(lessons)};\nexport const more = ${JSON.stringify(more)};\n`);
writeFileSync(new URL('data/grammar-videos.js', root), `export default ${JSON.stringify(V)};\n`);
console.log(lessons.length, 'lessons', lessons.reduce((n, g) => n + g.q.length, 0), 'questions,', Object.keys(more).length, 'older lessons get', Object.values(more).reduce((n, g) => n + g.q.length, 0), 'more');
