import fs from 'node:fs';
import { lemmas } from '../js/lemma.js';
const root = new URL('../data/', import.meta.url);
const dict = new Map(JSON.parse(fs.readFileSync(new URL('dict.json', root))).map(r => [r[0], r]));
const miss = new Map();
let all = 0, ok = 0;
for (const f of fs.readdirSync(root).filter(f => /^(reading|listening)/.test(f))) {
  for (const t of [(await import(new URL(f, root))).default].flat()) for (const p of t.parts) {
    for (const w of (p.paras ? p.paras.join(' ') : p.script).match(/[A-Za-z][A-Za-z'’-]+/g)) {
      all++;
      if (lemmas(w).some(l => dict.has(l))) ok++;
      else if (w === w.toLowerCase()) miss.set(w, (miss.get(w) || 0) + 1);
    }
  }
}
console.log((100 * ok / all).toFixed(1) + '%', [...miss.keys()].join(' '));
