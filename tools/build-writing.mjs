/* Turns src/writing/*.txt into data/writing-bank.json (prompts) and data/essays.json (model answers). */
import fs from 'node:fs';
const root = new URL('../', import.meta.url).pathname;
const read = f => fs.readFileSync(`${root}src/writing/${f}.txt`, 'utf8').trim().split(/\n(?=# )/);
const SUM = ' Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';
const nums = s => s.split(',').map(x => x.trim());
const problems = [];

function chart(kind, unit, lines) {
  if (kind === 'table') { const rows = lines.map(l => l.split('|').map(x => x.trim())); if (rows.some(r => r.length !== rows[0].length)) problems.push('table ' + lines[0]); return { head: rows[0], rows: rows.slice(1) }; }
  if (kind === 'process') { const steps = lines.filter(l => l !== 'loop'); return { steps, loop: lines.includes('loop') }; }
  const d = { unit, x: [], series: {} };
  for (const l of lines) { const i = l.indexOf(':'), k = l.slice(0, i).trim(), v = nums(l.slice(i + 1)); if (k === 'x') d.x = v; else d.series[k] = v.map(Number); }
  for (const [k, v] of Object.entries(d.series)) {
    if (v.length !== d.x.length || v.some(isNaN)) problems.push(`${k}: ${v}`);
    if (kind === 'pie' && Math.round(v.reduce((a, b) => a + b, 0)) !== 100) problems.push(`pie ${k} adds up to ${v.reduce((a, b) => a + b, 0)}`);
  }
  return d;
}
function split(block) {
  const L = block.split('\n').map(l => l.trimEnd()).filter(Boolean), m = L.findIndex(l => l.startsWith('= '));
  const rest = m < 0 ? [] : L.slice(m), notes = rest.filter(l => l.startsWith('* ')).map(l => l.slice(2));
  const model = rest.filter(l => !l.startsWith('* ')).join('\n\n').slice(2);
  return { head: L[0].slice(2).split('|').map(x => x.trim()), body: L.slice(1, m < 0 ? undefined : m), model, notes };
}
const w1 = [], w2 = [], essays = {};
const keep = (id, s, min) => { if (!s.model) return {}; const n = s.model.split(/\s+/).length; if (n < min) problems.push(`${id} model ${n} words`); if (s.notes.length < 3) problems.push(`${id} notes`); essays[id] = { model: s.model, notes: s.notes, n }; return { has: 1 }; };

read('task1').forEach((b, i) => {
  const s = split(b), kind = s.head[0], id = `t1-${i + 1}`, [q, ...lines] = s.body;
  const [unit, t] = s.head.length === 3 ? s.head.slice(1) : ['', s.head[1]];
  let data;
  if (kind === 'mixed') { data = []; for (const l of lines) l.startsWith('+ ') ? data.push({ head: l.slice(2).split('|').map(x => x.trim()), lines: [] }) : data.at(-1).lines.push(l); data = data.map(d => ({ kind: d.head[0], title: d.head.at(-1), data: chart(d.head[0], d.head[1], d.lines) })); }
  else data = chart(kind, unit, lines);
  w1.push({ id, kind, t, q: q + SUM, data, ...keep(id, s, 150) });
});
read('maps').forEach((b, i) => {
  const s = split(b), id = `map-${i + 1}`, [q, ...lines] = s.body, maps = [];
  for (const l of lines) l.startsWith('@ ') ? maps.push({ t: l.slice(2), items: [] }) : maps.at(-1).items.push(l);
  if (maps.length !== 2) problems.push(id);
  w1.push({ id, kind: 'map', t: s.head[1], q: q + SUM, data: { maps }, ...keep(id, s, 150) });
});
read('task2').forEach((b, i) => { const s = split(b), id = `t2-${i + 1}`; if (s.body.length !== 1) problems.push(id); w2.push({ id, kind: s.head[0], topic: s.head[1], q: s.body[0], ...keep(id, s, 255) }); });
fs.writeFileSync(`${root}data/writing-bank.json`, JSON.stringify({ w1, w2 }));
fs.writeFileSync(`${root}data/essays.json`, JSON.stringify(essays));
problems.forEach(p => console.log('ERR', p));
console.log(w1.length, 'task 1,', w2.length, 'task 2,', Object.keys(essays).length, 'models', Object.values(essays).map(e => e.n).join(' '));
process.exitCode = problems.length ? 1 : 0;
