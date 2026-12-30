import fs from 'node:fs';
const root = new URL('../data/', import.meta.url);
let bad = 0;
const err = (...a) => { bad++; console.log('ERR', ...a); };
for (const f of fs.readdirSync(root).filter(f => /^(reading|listening)/.test(f))) {
  const d = [(await import(new URL(f, root))).default].flat();
  for (const t of d) {
    const nums = [];
    t.parts.forEach((p, i) => {
      const src = p.paras ? p.paras.join('\n') : p.script;
      const has = s => src.toLowerCase().includes(s.toLowerCase());
      for (const g of p.groups) {
        if (g.t === 'gap') {
          const inText = [...g.text.matchAll(/\[\[(\d+)\]\]/g)].map(m => +m[1]);
          const keys = Object.keys(g.a).map(Number);
          if (inText.sort((a, b) => a - b).join() !== keys.sort((a, b) => a - b).join()) err(t.id, i + 1, 'gap numbers', inText, keys);
          nums.push(...keys);
          const lim = /ONE WORD/.test(g.lim) ? 1 : /TWO/.test(g.lim) ? 2 : 3;
          for (const k of keys) {
            if (g.a[k][0].split(' ').length > lim) err(t.id, k, 'over word limit');
            if (p.paras && !has(g.a[k][0])) err(t.id, k, 'answer not in text', g.a[k][0]);
            if (!g.ex?.[k]) err(t.id, k, 'no explanation');
            if (p.paras && !has(g.loc?.[k] || '~')) err(t.id, k, 'loc missing', g.loc?.[k]);
          }
        } else if (g.t === 'multi') { nums.push(...g.n); if (!g.ex) err(t.id, g.n, 'no ex'); }
        else for (const q of g.items) {
          nums.push(q.n);
          if (!q.ex) err(t.id, q.n, 'no ex');
          if (p.paras && !has(q.loc || '~')) err(t.id, q.n, 'loc missing', q.loc);
          const ok = { mcq: () => 'ABCD'.slice(0, q.o.length).includes(q.a), match: () => g.opts.some(o => o[0] === q.a), tfng: () => ['T', 'F', 'NG'].includes(q.a), ynng: () => ['Y', 'N', 'NG'].includes(q.a), short: () => q.a.length > 0 }[g.t]();
          if (!ok) err(t.id, q.n, 'bad answer', q.a);
        }
      }
    });
    nums.sort((a, b) => a - b);
    if (nums.some((n, i) => n !== i + 1)) err(t.id, 'numbering', nums.join());
    if (t.kind === 'full' && nums.length !== 40) err(t.id, 'has', nums.length);
    console.log(t.id, nums.length, 'questions', t.parts.map(p => (p.paras ? p.paras.join(' ') : p.script).split(/\s+/).length).join('/'), 'words');
  }
}
process.exit(bad ? 1 : 0);
