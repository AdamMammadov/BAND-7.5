import { S, save } from './store.js';

const get = u => fetch(u).then(r => { if (!r.ok) throw new Error('Test yüklənmədi. İnterneti yoxla və ya Ayarlardan offline üçün yüklə.'); return r.json(); });
const once = f => { let p; return () => (p ||= f().catch(e => { p = null; throw e; })); };
const count = g => (g.t === 'gap' ? Object.keys(g.a).length : g.t === 'multi' ? g.n.length : g.items.length);
const old = once(async () => {
  const [r1, r2, l1, l2, rl, ll] = await Promise.all(['reading1', 'reading2', 'listening1', 'listening2', 'reading-levels', 'listening-levels'].map(f => import(`../data/${f}.js`).then(m => m.default)));
  return [r1, r2, ...rl].map(t => ({ ...t, skill: 'reading' })).concat([l1, l2, ...ll].map(t => ({ ...t, skill: 'listening' })));
});
const bank = once(() => get('data/bank.json').then(renew));
/* answers saved for the earlier questions of a rewritten test no longer fit; the score stays in the history */
function renew(list) {
  const rev = (S.rev ||= {}), news = list.filter(t => t.rev && rev[t.id] !== t.rev);
  for (const t of news) {
    const own = [t.id, t.id.replace('L0', 'L')];
    for (const box of [S.done, S.draft, S.seen]) for (const k of Object.keys(box)) if (own.includes(k.split(':')[0])) delete box[k];
    rev[t.id] = t.rev;
  }
  if (news.length) save();
  return list;
}
const light = t => ({ ...t, parts: t.parts.map(p => ({ title: p.title, tags: [...new Set(p.groups.map(g => g.tag || g.t))], n: p.groups.reduce((s, g) => s + count(g), 0) })) });

/* list of every test without the texts; byId loads one test in full */
export const tests = async () => { const b = await bank(); return [...(await old()).filter(t => !b.some(x => x.id === t.id.replace(/^L([12])$/, 'L0$1'))).map(light), ...b, ...S.gen.filter(g => g.parts).map(light)]; };
export async function byId(id) {
  const list = await bank().catch(() => []), now = id.replace(/^L([12])$/, 'L0$1');
  if (list.some(t => t.id === now)) id = now;
  const t = [...await old(), ...S.gen].find(x => x.id === id);
  if (t || !/^[LR]\d\d$/.test(id)) return t;
  return get(`data/${id[0].toLowerCase()}/${id}.json`);
}
export const lineTimes = key => get(`audio/t/${key}.json`).then(j => j.t);

export function lines(part) {
  return part.script.trim().split('\n').map(l => l.trim()).filter(l => l && !/^\[p\d+\]$/.test(l)).map(l => { const i = l.indexOf(': '); return { who: l.slice(0, i), t: l.slice(i + 2) }; });
}

const LET = 'ABCDEFGH';
export function fromAi(j, skill, lvl) {
  const id = 'AI' + Date.now().toString(36), groups = [];
  let n = 1;
  const paras = j.paras, src = (paras ? paras.join('\n') : j.lines.map(l => l[1]).join('\n')).toLowerCase();
  const loc = s => (paras && s && src.includes(s.toLowerCase()) ? s : undefined);
  if (j.tf?.length) groups.push({ t: 'tfng', tag: 'tfng', lead: 'Do the following statements agree with the information given in the passage?', items: j.tf.filter(q => ['T', 'F', 'NG'].includes(q.a)).map(q => ({ n: n++, q: q.q, a: q.a, loc: loc(q.loc), ex: q.ex || '' })) });
  if (j.mcq?.length) groups.push({ t: 'mcq', tag: 'mcq', items: j.mcq.filter(q => q.o?.length >= 3 && q.a && LET.slice(0, q.o.length).includes(q.a[0])).map(q => ({ n: n++, q: q.q, o: q.o.slice(0, 4).map(o => o.replace(/^[A-D][.)]\s*/, '')), a: q.a[0], loc: loc(q.loc), ex: q.ex || '' })) });
  if (j.gap?.lines?.length) {
    const g = { t: 'gap', tag: 'summary', lim: 'ONE WORD AND/OR A NUMBER', title: j.gap.title || '', a: {}, ex: {}, loc: {} };
    const lines_ = [];
    for (const l of j.gap.lines) {
      const ns = [...l.matchAll(/\[\[(\d+)\]\]/g)].map(m => +m[1]);
      if (ns.some(k => !j.gap.a[k - 1] || !src.includes(String(j.gap.a[k - 1]).toLowerCase()))) continue;
      lines_.push('- ' + l.replace(/\[\[(\d+)\]\]/g, (_, k) => { const a = String(j.gap.a[k - 1]); g.a[n] = [a]; g.ex[n] = j.gap.ex?.[k - 1] || `Cavab: ${a}.`; g.loc[n] = loc(a); return `[[${n++}]]`; }));
    }
    g.text = lines_.join('\n');
    if (lines_.length) groups.push(g);
  }
  if (n < 5) throw new Error('AI natamam test qaytardı. Yenidən yoxla.');
  const part = { title: j.title, groups };
  if (paras) part.paras = paras;
  else { part.script = j.lines.map(([a, t]) => `${a}: ${t}`).join('\n'); part.voices = j.voices; part.names = j.names; }
  return { id, title: j.title, level: lvl, skill, ai: true, parts: [part] };
}
