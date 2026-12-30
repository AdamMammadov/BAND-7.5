/* writes the list of words and example sentences that tools/sprite.py speaks */
import fs from 'node:fs';
import * as P from '../data/pron.js';
const out = process.argv[2], root = new URL('../', import.meta.url).pathname;
const words = new Set(), add = w => { w = String(w).replace(/[↘↗]/g, '').replace(/_/g, ' ').trim(); if (w) words.add(w); };
[...P.vowels, ...P.consonants].forEach(r => r[1].split(',').forEach(add));
P.contrasts.forEach(c => c[2].forEach(p => p.forEach(add)));
Object.values(P.endings).forEach(e => e.w.forEach(w => add(w[0])));
P.stressRules.forEach(r => r.w.forEach(add));
P.stressQuiz.forEach(q => add(q.w.join('')));
P.silent.forEach(r => (Array.isArray(r[1]) ? r[1] : r[1].split(',')).forEach(add));
P.tricky.forEach(r => add(r[0]));
P.linking.forEach(l => l.ex.forEach(e => add(e[1])));
P.intonation.forEach(l => l.ex.forEach(add));
fs.writeFileSync(`${out}/pron.json`, JSON.stringify([...words].map(w => [w, w.replace(/ \(.*/, '').replace(/[A-Za-z']+/g, t => (/.[A-Z]/.test(t) ? t.toLowerCase() : t)).replace(/ \/ /g, ', ')])));
const ph = JSON.parse(fs.readFileSync(`${root}data/phrases.json`));
for (const k in ph) fs.writeFileSync(`${out}/${k}.json`, JSON.stringify(ph[k].flatMap(g => g.items.map(i => [i[0], i[2].replace(/\*/g, '')]))));
const b = [...words];
console.log(b.length, 'words', b.slice(0, 6), b.slice(-4));
