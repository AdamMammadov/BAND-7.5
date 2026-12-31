import fs from 'node:fs';
const root = new URL('../data/', import.meta.url), audio = new URL('../audio/', import.meta.url);
const listed = new Set(JSON.parse(fs.readFileSync(new URL('bank.json', root))).map(t => t.id));
let bad = 0;
const err = (...a) => { bad++; console.log('ERR', ...a); };
const json = f => JSON.parse(fs.readFileSync(new URL(f, root)));
const flat = x => [x].flat();
const LETTERS = 'ABCDEFGHIJ';

/* one full or short test: numbering, answers, evidence in the text, explanations, official counts */
function test(t) {
  const nums = [], full = t.kind === 'full', read = t.skill === 'reading' || !!t.parts[0].paras;
  t.parts.forEach((p, i) => {
    const src = (p.paras ? p.paras.join('\n') : p.script).toLowerCase(), has = s => !!s && src.includes(s.toLowerCase()), at = nums.length;
    const need = (n, loc, ex) => {
      if (!ex) err(t.id, n, 'no explanation');
      if (/(^| )~ /.test(ex)) err(t.id, n, 'raw note in explanation');
      if ((p.paras || loc) && flat(loc || '~').some(l => !has(l))) err(t.id, n, 'evidence not in text', loc);
    };
    for (const g of p.groups) {
      if (g.t === 'gap') {
        const inText = [...g.text.matchAll(/\[\[(\d+)\]\]/g)].map(m => +m[1]).sort((a, b) => a - b), keys = Object.keys(g.a).map(Number).sort((a, b) => a - b);
        if (inText.join() !== keys.join()) err(t.id, i + 1, 'gap numbers', inText, keys);
        nums.push(...keys);
        const lim = /ONE WORD/.test(g.lim) ? 1 : /TWO/.test(g.lim) ? 2 : 3, extra = /NUMBER/.test(g.lim) ? 1 : 0;
        for (const k of keys) {
          if (g.a[k][0].split(' ').length > lim + extra) err(t.id, k, 'over word limit', g.a[k][0]);
          if (p.paras && !has(g.a[k][0])) err(t.id, k, 'answer not in text', g.a[k][0]);
          need(k, g.loc?.[k], g.ex?.[k]);
        }
      } else if (g.t === 'multi') {
        nums.push(...g.n);
        if (g.a.length !== g.n.length || g.a.some(a => !LETTERS.slice(0, g.o.length).includes(a))) err(t.id, g.n, 'bad answer', g.a);
        need(g.n, g.loc, g.ex);
      } else for (const q of g.items) {
        nums.push(q.n);
        need(q.n, q.loc, q.ex);
        const ok = { mcq: () => LETTERS.slice(0, q.o.length).includes(q.a), match: () => g.opts.some(o => o[0] === q.a), tfng: () => ['T', 'F', 'NG'].includes(q.a), ynng: () => ['Y', 'N', 'NG'].includes(q.a), short: () => q.a.length > 0 }[g.t]();
        if (!ok) err(t.id, q.n, 'bad answer', q.a);
      }
    }
    if (full && !read && nums.length - at !== 10) err(t.id, i + 1, 'part has', nums.length - at);
    if (!read && t.id !== 'demo' && listed.has(t.id) && !fs.existsSync(new URL(`${t.id}-${i + 1}.mp3`, audio))) err(t.id, i + 1, 'no audio');
  });
  nums.sort((a, b) => a - b);
  if (nums.some((n, i) => n !== i + 1)) err(t.id, 'numbering', nums.join());
  if (full && (nums.length !== 40 || t.parts.length !== (read ? 3 : 4))) err(t.id, 'has', nums.length, 'questions in', t.parts.length, 'parts');
  const words = t.parts.map(p => (p.paras ? p.paras.join(' ') : p.script).split(/\s+/).length);
  if (full && read && t.id.length > 2 && (words.reduce((a, b) => a + b) < 2100 || words.reduce((a, b) => a + b) > 2950)) err(t.id, 'passage length', words.join('/'));
  return nums.length;
}
const sum = {}, add = (k, n) => { (sum[k] ||= [0, 0])[0]++; sum[k][1] += n; };
for (const f of fs.readdirSync(root).filter(f => /^(reading|listening)/.test(f))) for (const t of flat((await import(new URL(f, root))).default)) add(`${f.startsWith('r') ? 'reading' : 'listening'} ${t.kind === 'full' ? 'full' : 'short'}`, test(t));
for (const d of ['l', 'r']) for (const f of fs.readdirSync(new URL(`${d}/`, root))) { const t = json(`${d}/${f}`); add(`${t.skill} ${t.kind === 'full' ? 'full' : 'short'}`, test(t)); }

/* writing bank */
const bank = json('writing-bank.json'), models = json('essays.json'), ids = new Set();
const series = (id, d) => { for (const [k, v] of Object.entries(d.series)) if (v.length !== d.x.length || v.some(n => typeof n !== 'number')) err(id, 'series', k); };
const KIND = {
  line: series, bar: series,
  pie: (id, d) => { series(id, d); for (const [k, v] of Object.entries(d.series)) if (d.unit === '%' && Math.abs(v.reduce((a, b) => a + b) - 100) > 1.01) err(id, 'pie adds up to', v.reduce((a, b) => a + b), k); },
  table: (id, d) => { if (d.rows.some(r => r.length !== d.head.length)) err(id, 'table columns'); },
  process: (id, d) => { if (d.steps.length < 5) err(id, 'few steps'); },
  map: (id, d) => { if (!d.maps && !d.map) err(id, 'no map'); }
};
for (const t of [...bank.w1, ...bank.w2]) { if (ids.has(t.id)) err(t.id, 'twice'); ids.add(t.id); if (!t.q || t.q.length < 60) err(t.id, 'short prompt'); }
for (const t of bank.w1) for (const x of t.kind === 'mixed' ? t.data : [t]) KIND[x.kind](t.id, x.data);
for (const [id, m] of Object.entries(models)) { const n = m.model.split(/\s+/).length; if (n < (id.startsWith('t2') ? 250 : 150)) err(id, 'model has', n, 'words'); }

/* phrases, podcasts */
const ph = json('phrases.json'), seen = new Set();
let phrases = 0;
for (const [k, g] of Object.entries(ph)) for (const x of g) for (const [en, az, ex] of x.items) { phrases++; if (!az || !ex) err(k, en, 'incomplete'); if (seen.has(k + en)) err(k, en, 'twice'); seen.add(k + en); }
let pods = 0;
for (const f of fs.readdirSync(new URL('pod/', root))) { const p = json(`pod/${f}`); pods++; if (p.kind === 'pod' && (!p.quiz?.length || p.quiz.some(q => !(q.o?.[q.a])))) err(p.id, 'quiz', JSON.stringify(p.quiz?.[0])?.slice(0, 90)); }

for (const [k, [t, q]] of Object.entries(sum)) console.log(k, t, 'tests', q, 'questions');
console.log('writing', bank.w1.length, '+', bank.w2.length, 'tasks', Object.keys(models).length, 'models');
console.log('phrases', phrases, 'pods', pods);
console.log(bad ? `${bad} problems` : 'all good');
process.exit(bad ? 1 : 0);
