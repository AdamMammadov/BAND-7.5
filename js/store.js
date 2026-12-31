import { day, addDays, uid } from './util.js';

export const DEF = {
  set: { key: '', key2: '', model: '', theme: 'auto', target: 7.5, exam: '', name: '', newWords: 15, voice: 'en-GB', rate: 1, size: 18 },
  hist: [], stats: {}, errors: [], cards: {}, notes: [], draft: {}, log: {}, essays: [], talks: [], chat: [], gen: [], tr: {}, seen: {}, read: {}, done: {}, why: {}, heard: {}, level: '', mock: null, plan: {}, gram: {}, voc: {}, vsize: [], rev: {}
};
export const S = structuredClone(DEF);

let db;
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open('band75', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('files'); };
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
const req = (store, mode, fn) => new Promise((ok, no) => {
  const q = fn(db.transaction(store, mode).objectStore(store));
  q.onsuccess = () => ok(q.result);
  q.onerror = () => no(q.error);
});

export async function load() {
  try {
    db = await open();
    const s = await req('kv', 'readonly', o => o.get('state'));
    if (s) merge(s);
    const x = localStorage.getItem('band75-tail');
    if (x) { merge(JSON.parse(x)); save(); }
    navigator.storage?.persist?.();
  } catch (e) {
    console.warn('IndexedDB', e);
  }
}
function merge(s) {
  for (const k in DEF) if (s[k] !== undefined) S[k] = k === 'set' ? { ...DEF.set, ...s.set } : s[k];
}

let t;
export const flush = () => { clearTimeout(t); t = 0; localStorage.removeItem('band75-tail'); return db ? req('kv', 'readwrite', o => o.put(structuredClone(S), 'state')).catch(console.warn) : null; };
let told = () => 0;
export const onSave = f => (told = f);
export function save() { told(); if (!t) t = setTimeout(flush, 250); }
export const kv = {
  get: k => req('kv', 'readonly', o => o.get(k)),
  put: (k, v) => req('kv', 'readwrite', o => o.put(v, k)),
  del: k => req('kv', 'readwrite', o => o.delete(k))
};
/* a write to IndexedDB can be cut when the page closes, so the last change also goes to localStorage */
const bye = () => {
  if (!t) return;
  flush();
  for (const x of [S, { draft: S.draft, mock: S.mock }]) try { localStorage.setItem('band75-tail', JSON.stringify(x)); return; } catch { /* too big, keep only the drafts */ }
};
addEventListener('pagehide', bye);
document.addEventListener('visibilitychange', () => document.hidden && bye());

export const files = {
  put: (id, v) => req('files', 'readwrite', o => o.put(v, id)),
  get: id => req('files', 'readonly', o => o.get(id)),
  del: id => req('files', 'readwrite', o => o.delete(id)),
  keys: () => req('files', 'readonly', o => o.getAllKeys())
};

export function backup() {
  const s = structuredClone(S);
  s.set.key = s.set.key2 = '';
  return JSON.stringify({ app: 'band75', v: 1, date: day(), state: s });
}
export function restore(txt) {
  const j = JSON.parse(txt);
  if (j.app !== 'band75' || !j.state) throw new Error('Bu fayl Band 7.5 ehtiyat nüsxəsi deyil.');
  const { key, key2 } = S.set;
  merge(j.state);
  S.set.key ||= key;
  S.set.key2 ||= key2;
  told();
  flush();
}
export function wipe() {
  const { key, key2 } = S.set;
  Object.assign(S, structuredClone(DEF));
  Object.assign(S.set, { key, key2 });
  told();
  flush();
}

export function track(what, n = 1) {
  const d = (S.log[day()] ||= {});
  d[what] = (d[what] || 0) + n;
  save();
}
export function streak() {
  let n = 0;
  const active = d => S.log[d] && Object.values(S.log[d]).some(v => v > 0);
  for (let i = active(day()) ? 0 : 1; active(addDays(-i)); i++) n++;
  return n;
}

export function mark(tag, right, total = 1) {
  const s = (S.stats[tag] ||= { r: 0, n: 0, last: [] });
  s.r += right;
  s.n += total;
  for (let i = 0; i < total; i++) s.last.push(i < right ? 1 : 0);
  s.last = s.last.slice(-30);
  save();
}
export function addError(e) {
  const old = S.errors.find(x => x.q === e.q && x.src === e.src);
  if (old) Object.assign(old, { ...e, box: 0, due: day(), date: day(), times: (old.times || 1) + 1 });
  else S.errors.unshift({ id: uid(), box: 0, due: day(), date: day(), times: 1, ...e });
  S.errors = S.errors.slice(0, 600);
  save();
}
export function result(skill, band, extra = {}) {
  S.hist.push({ skill, band, date: day(), at: Date.now(), ...extra });
  save();
}
export function band(skill) {
  const h = S.hist.filter(x => x.skill === skill && x.band).slice(-3);
  if (!h.length) return null;
  let w = 0, s = 0;
  h.forEach((x, i) => { const k = (i + 1) * (x.full ? 2 : 1); w += k; s += k * x.band; });
  return Math.round(s / w * 2) / 2;
}
export const overall = a => { const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.floor(m * 2 + 0.5) / 2; };

export const STEP = [1, 3, 7, 16, 35, 80];
export function addCard(w, az, ex = '', src = '') {
  const k = w.toLowerCase().trim();
  if (S.cards[k]) return false;
  S.cards[k] = { w: w.trim(), az, ex, src, box: 0, due: day(), added: day() };
  track('saved');
  return true;
}
export function review(k, ok) {
  const c = S.cards[k];
  c.box = ok === 2 ? Math.min(c.box + 1, STEP.length) : ok === 1 ? Math.max(c.box, 1) : 0;
  c.due = addDays(ok === 2 ? STEP[c.box - 1] : ok === 1 ? 1 : 0);
  c.seen = (c.seen || 0) + 1;
  c.last = day();
  mark('vocabulary', ok ? 1 : 0);
  track('words');
}
export const dueCards = () => Object.keys(S.cards).filter(k => S.cards[k].due <= day());
