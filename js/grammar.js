import g1 from '../data/grammar1.js';
import g2 from '../data/grammar2.js';
import g3 from '../data/grammar3.js';
import g4, { more } from '../data/grammar4.js';
import videos from '../data/grammar-videos.js';
import { S, save } from './store.js';
import { day, addDays } from './util.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const PLAN = {
  A1: [['Be və ilk cümlələr', 'n101 g01 n102 n103 n105 n106 n107 n108 n109 n112 n111 n113 n134'], ['İndiki zaman', 'g02 n115 n116 n117 n114 n118 n119 n120'], ['İsim, artikl, əvəzlik', 'n125 g03 g36 n110 n133 n127 n136 n137 g04 n123'], ['Hər gün lazım olan quruluşlar', 'n128 n129 n130 n121 n122 n135 n131 n132']],
  A2: [['Keçmiş və Present Perfect', 'g05 n201 n202 n203 g06 n204 n224'], ['Gələcək və vaxt', 'g09 n206 n207 n208 n205 n209 g10'], ['Modal fellər', 'n210 n211 n213 n222 n223'], ['İsim, miqdar, əvəzlik', 'g07 n215 n228 n229 n230 n214 n216'], ['Sifət, zərf, müqayisə', 'g08 n218 n219 n212 g39 n220 n221'], ['Cümlə və sual', 'g37 n227 g38 n226 n225 n217 n231 n232']],
  B1: [['Zamanlar', 'n301 n302 g11 n303 n304 g12 n305 n306 g40 n307 n308'], ['Modal fellər', 'g14 n309 n310 n311'], ['Passive', 'g17 n312 n313 n314'], ['Cümlə içində cümlə, reported speech', 'g42 n315 n316 n317 n318'], ['Relative clauses', 'g16 n319 n320'], ['Bağlayıcılar və şərt', 'g18 n321 n322 g44 n323 n324 g13 n325 n326 g45 n331'], ['Gerund və infinitive', 'g15 n327 n328 n329 n330'], ['İsim, artikl, ön söz, sifət', 'n334 n332 g41 n333 n335 g43 n336']],
  B2: [['Zamanlar', 'n401 g21 n402 g25 g46'], ['Modal, şərt, arzu', 'g26 n403 n404 g20 n409 g49 n410'], ['Passive, causative, reported', 'g48 n411 n413 g22'], ['Cümləni böyütmək', 'n405 n406 n407 n408 g52 n418 n419 n420'], ['İsim, artikl, uyğunluq', 'g19 g23 g47 g53 n412 n421'], ['Writing Task 1 və Speaking', 'g24 g50 g51 n414 n415 n416 n417 n422']],
  C1: [['Vurğu və söz sırası', 'g27 n504 n515 g31 n505 g58 n506'], ['Cümləni sıxlaşdırmaq', 'g28 g29 n508 n516 g54 g57 g56 n509'], ['Modal, vaxt, ziddiyyət', 'n501 g30 n510 n503 n507'], ['Dəqiqlik və üslub', 'n511 n502 g59 g32 n512 g55 n513 n514']],
  C2: [['Band 8 üslubu', 'g33 g34 n602 n601 n603 g35 n604 g60']]
};

const byId = Object.fromEntries([...g1, ...g2, ...g3, ...g4].map(g => [g.id, g]));
const item = (id, q) => (q[0] === 'x' ? { s: q[1], fix: q[2], why: q[3], id } : Array.isArray(q[1]) ? { s: q[0], o: q[1], a: q[2], why: q[3], id } : { s: q[0], a: q[1], why: q[2], id });
export const SECTIONS = LEVELS.map(lvl => ({ lvl, parts: PLAN[lvl].map(([t, ids]) => ({ t, list: ids.split(' ').map(id => byId[id]) })) }));
export const G = SECTIONS.flatMap(l => l.parts.flatMap(p => p.list));
for (const g of G) {
  const m = more[g.id];
  g.v = (g.v || m?.v || []).map(k => ({ id: videos[k][0], t: videos[k][1] }));
  g.pool = [...g.q, ...(m?.q || [])].map(q => item(g.id, q)).concat(g.s.filter(([a]) => a.split(' ').length > 3 && a.split(' ').length < 15).map(([a, b]) => ({ s: b, order: a, why: '', id: g.id })));
}
export const lesson = id => byId[id];
export const qkey = q => (q.order || q.s).slice(0, 80);

/* mastery: the share of the lesson's own questions whose latest answer was right */
export function progress(g) {
  const m = S.gram[g.id];
  if (!m) return { n: g.pool.length, right: 0, wrong: 0, p: 0, seen: false };
  const right = g.pool.filter(q => m.q[qkey(q)] === 1).length, wrong = g.pool.filter(q => m.q[qkey(q)] === 0).length;
  return { n: g.pool.length, right, wrong, p: right / g.pool.length, seen: true, due: m.due && m.due <= day() };
}
const GAPS = [3, 10, 30, 90];
export function keep(q, ok) {
  const g = byId[q.id];
  if (!g?.pool.includes(q)) return;
  const m = (S.gram[g.id] ||= { q: {}, box: 0 });
  m.q[qkey(q)] = ok ? 1 : 0;
  m.at = day();
  if (progress(g).p === 1 && (!m.due || m.due <= day())) { m.due = addDays(GAPS[Math.min(m.box, 3)]); m.box++; }
  save();
}
