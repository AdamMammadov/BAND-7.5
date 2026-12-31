import { S, save, addCard, mark, track } from './store.js';
import { all, loadDict } from './dict.js';
import topics from '../data/topics.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const THEMES = ['Hisslər', 'Fikir və rəy', 'Ünsiyyət', 'Təbiət', 'Sağlamlıq', 'Cəmiyyət', 'Vaxt', 'Gündəlik hərəkətlər', 'İncəsənət', 'Təhsil', 'Yemək', 'Ev', 'Xüsusiyyətlər', 'Elm', 'Biznes', 'İş', 'Bağlayıcı sözlər', 'Miqdar', 'İnsanlar', 'Siyasət', 'Texnologiya', 'Hərəkət', 'Qanun', 'Nəqliyyat', 'Xarakter', 'İdman', 'Pul', 'Heyvanlar', 'Geyim', 'Bədən', 'Səyahət', 'Şəhər', 'Ailə', 'Media', 'Hava', 'Ətraf mühit'];
const POSN = [['n', 'İsimlər'], ['v', 'Fellər'], ['adj', 'Sifətlər'], ['adv', 'Zərflər'], ['', 'Digər sözlər']];
const SIZE = 20;

let course, groups;
export const key = w => w.toLowerCase().trim();
/* 1 meaning, 2 hearing and spelling, 4 use */
export const bits = w => S.voc[key(w)] ?? ((S.cards[key(w)]?.box || 0) >= 4 ? 7 : 0);
const count = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);
export const known = w => bits(w) === 7;
export const share = list => (list.length ? list.reduce((s, e) => s + count(bits(e.w)), 0) / (list.length * 3) : 0);

function cut(list) {
  const out = [];
  for (let i = 0; i < list.length; i += SIZE) out.push(list.slice(i, i + SIZE));
  if (out.length > 1 && out.at(-1).length < 8) { const x = out.pop(); out.at(-1).push(...x); }
  return out;
}
const part = (id, t, list) => ({ id, t, words: list, sets: cut(list) });
const byPos = p => (p.startsWith('n') ? 0 : p.startsWith('v') ? 1 : p.startsWith('adj') ? 2 : p.startsWith('adv') ? 3 : 4);

export async function loadCourse() {
  await loadDict();
  if (groups) return;
  course = all().filter(e => e.th !== undefined);
  groups = {};
  for (const l of LEVELS) {
    const w = course.filter(e => e.lvl === l), rest = POSN.map(() => []);
    const parts = [];
    THEMES.forEach((t, i) => { const x = w.filter(e => e.th === i); if (x.length >= 8) parts.push(part(`${l}-t${i}`, t, x)); else x.forEach(e => rest[byPos(e.pos)].push(e)); });
    w.filter(e => e.th < 0).forEach(e => rest[byPos(e.pos)].push(e));
    rest.forEach((x, i) => { if (x.length) parts.push(part(`${l}-p${i}`, POSN[i][1], x.sort((a, b) => a.w.localeCompare(b.w)))); });
    groups[l] = parts;
  }
  groups.academic = LEVELS.slice(1).map(l => part(`academic-${l}`, `${l} səviyyəli akademik sözlər`, course.filter(e => e.ac && e.lvl === l))).filter(p => p.words.length);
  groups.ielts = topics.map(t => part(`ielts-${t.id}`, t.az, t.words));
}
export const group = id => groups[id];
export const wordsOf = id => groups[id].flatMap(p => p.words);
export const total = () => course.length;
export const courseWords = () => course;
export const themeParts = i => LEVELS.map(l => ({ l, p: groups[l].find(p => p.id === `${l}-t${i}`) })).filter(x => x.p);
export function findSet(id) {
  const m = id?.match(/^(.+)-(\d+)$/);
  if (!m) return null;
  for (const g in groups) {
    const parts = groups[g], i = parts.findIndex(p => p.id === m[1]);
    if (i < 0) continue;
    const p = parts[i], k = +m[2] - 1;
    if (!p.sets[k]) return null;
    const next = p.sets[k + 1] ? `${p.id}-${k + 2}` : parts[i + 1] ? `${parts[i + 1].id}-1` : '';
    return { g, part: p, n: k + 1, words: p.sets[k], next, id };
  }
  return null;
}
/* the first set of the level that is started and not finished, or else the first new one */
export function nextSet(l) {
  const ids = groups[l].flatMap(p => p.sets.map((s, i) => ({ id: `${p.id}-${i + 1}`, t: `${p.t}${p.sets.length > 1 ? ` ${i + 1}` : ''}`, p: share(s) })));
  return ids.find(x => x.p > 0 && x.p < 1) || ids.find(x => !x.p) || null;
}
export function learn(e, bit, ok) {
  const k = key(e.w), was = bits(e.w);
  S.voc[k] = ok ? was | bit : was & ~bit;
  mark('vocabulary', ok ? 1 : 0);
  track('words');
  if (!was && !S.cards[k]) { addCard(e.w, e.az, e.ex, 'dəst'); track('newc'); }
  save();
}
export function setKnown(e, on = true) { S.voc[key(e.w)] = on ? 7 : 0; save(); }
export const first = s => String(s).split(/[,;(]/)[0].trim();
const safe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* the example sentence with the word taken out, in whatever form it stands there */
export function gap(e) {
  if (!e.ex) return null;
  const w = e.w, stem = w.length > 4 && !/[ -]/.test(w) ? (/[ey]$/.test(w) ? w.slice(0, -1) : w) : w;
  const m = e.ex.match(new RegExp(`\\b${safe(w)}\\b`, 'i')) || e.ex.match(new RegExp(`\\b${safe(stem)}[a-z]{0,5}\\b`, 'i'));
  return m ? { before: e.ex.slice(0, m.index), after: e.ex.slice(m.index + m[0].length), form: m[0] } : null;
}
