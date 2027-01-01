import { S, DEF, flush, kv, onSave } from './store.js';

/* One progress on every device. The state is packed, encrypted with a key made from the
   user's GitHub code and kept in a secret gist of the user's own account. */
const API = 'https://api.github.com/gists', FILE = 'band75.txt';
const LOCAL = ['theme', 'size', 'split'];
const link = { token: '', gist: '', ver: '', base: null, at: 0 };
export const info = { state: 'off', msg: '', at: 0 };
const heard = new Set();
export const onChange = f => { heard.add(f); return () => heard.delete(f); };
const tell = (state, msg = '') => { Object.assign(info, { state, msg, at: link.at }); heard.forEach(f => f()); };

class SyncError extends Error { constructor(code, msg) { super(msg); this.code = code; } }

/* three-way merge: what changed on one side wins, what changed on both is joined */
const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const when = x => (typeof x?.at === 'number' ? x.at : Date.parse(x?.last || x?.date || x?.d || x?.added || '') || 0);
const keyed = l => {
  const m = new Map();
  for (const x of l || []) { const k = String(isObj(x) ? x.id ?? x.at ?? JSON.stringify(x) : JSON.stringify(x)); let n = 0; while (m.has(`${k}#${n}`)) n++; m.set(`${k}#${n}`, x); }
  return m;
};
const SUM = /^(log|stats|why)\b/, WHOLE = /^(done|draft|cards)\.[^.]+$/;
export function blend(base, mine, theirs, prefer = 'mine', path = '') {
  if (same(mine, theirs) || same(base, theirs)) return mine;
  if (same(base, mine)) return theirs;
  if (mine === undefined) return theirs;
  if (theirs === undefined) return mine;
  if (typeof mine === 'number' && typeof theirs === 'number' && SUM.test(path)) return prefer === 'theirs' ? Math.max(mine, theirs) : Math.max(0, mine + theirs - (typeof base === 'number' ? base : 0));
  if (isObj(mine) && isObj(theirs)) {
    if (WHOLE.test(path) && when(mine) !== when(theirs)) return when(mine) > when(theirs) ? mine : theirs;
    const out = {}, b = isObj(base) ? base : {};
    for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) {
      const v = blend(b[k], mine[k], theirs[k], prefer, path ? `${path}.${k}` : k);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  if (Array.isArray(mine) && Array.isArray(theirs) && !/^(stats|draft|done)\b/.test(path)) {
    const B = keyed(base), M = keyed(mine), T = keyed(theirs), out = [];
    for (const [k, x] of M) if (T.has(k)) out.push(blend(B.get(k), x, T.get(k), prefer, `${path}[]`)); else if (!B.has(k) || !same(B.get(k), x)) out.push(x);
    const add = [...T].filter(([k, x]) => !M.has(k) && (!B.has(k) || !same(B.get(k), x))).map(x => x[1]);
    if (!add.length) return out;
    const long = mine.length > theirs.length ? mine : theirs, up = path === 'chat' || path === 'hist' || path === 'vsize' || (long.length > 1 && when(long[0]) < when(long.at(-1)));
    const all = up ? [...out, ...add] : [...add, ...out];
    return all.every(when) ? all.map((x, i) => [x, i]).sort((a, c) => (up ? when(a[0]) - when(c[0]) : when(c[0]) - when(a[0])) || a[1] - c[1]).map(x => x[0]) : all;
  }
  return prefer === 'mine' ? mine : theirs;
}

/* what travels: everything except the cache of translations and the look of this screen */
function mineNow() {
  const s = structuredClone(S);
  delete s.tr;
  LOCAL.forEach(k => delete s.set[k]);
  return s;
}
const blank = () => { const s = structuredClone(DEF); delete s.tr; LOCAL.forEach(k => delete s.set[k]); return s; };

const secret = async token => crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`band75:${token}`)), 'AES-GCM', false, ['encrypt', 'decrypt']);
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
const to64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
export async function pack(state, token) {
  const raw = new TextEncoder().encode(JSON.stringify(state)), zip = typeof CompressionStream === 'function', iv = crypto.getRandomValues(new Uint8Array(12));
  const box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await secret(token), zip ? await through(raw, new CompressionStream('gzip')) : raw));
  const out = new Uint8Array(13 + box.length);
  out[0] = zip ? 1 : 0;
  out.set(iv, 1);
  out.set(box, 13);
  return to64(out);
}
export async function unpack(txt, token) {
  const u = Uint8Array.from(atob(txt.trim()), c => c.charCodeAt(0));
  let raw;
  try { raw = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(1, 13) }, await secret(token), u.slice(13))); } catch { throw new SyncError('locked', 'Hesabdakı nüsxə başqa kodla şifrələnib. Bütün cihazlarda eyni kod olmalıdır.'); }
  return JSON.parse(new TextDecoder().decode(u[0] ? await through(raw, new DecompressionStream('gzip')) : raw));
}

async function call(path, opt = {}) {
  let r;
  try {
    r = await fetch(path.startsWith('http') ? path : API + path, { cache: 'no-store', ...opt, headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${link.token}`, ...opt.headers }, signal: AbortSignal.timeout?.(30000) });
  } catch { throw new SyncError('net', 'İnternet yoxdur. Qoşulanda özü yenilənəcək.'); }
  if (r.status === 304) return null;
  if (r.ok) { if (opt.tag) etag = r.headers.get('etag') || ''; return r.json(); }
  if (r.status === 401) throw new SyncError('token', 'Kod işləmir: səhv yazılıb, vaxtı bitib və ya silinib. Yenisini yarat.');
  if (r.status === 404 && !opt.method) throw new SyncError('gone', 'Nüsxə tapılmadı.');
  if (r.status === 403 || r.status === 404 || r.status === 422) throw new SyncError('scope', 'Kodun "gist" icazəsi yoxdur və ya limit dolub. Kodu yaradanda "gist" qutusu seçilməlidir.');
  throw new SyncError('net', `GitHub cavab vermədi (${r.status}). Bir azdan yenidən yoxlanılacaq.`);
}
const text = async g => { const f = g.files[FILE]; if (!f) throw new SyncError('gone', 'Nüsxə tapılmadı.'); return f.truncated ? (await fetch(f.raw_url)).text() : f.content; };
const keep = () => kv.put('sync', structuredClone(link));

let etag = '', running = null, timer = 0, pushed = 0, inbox = null, dirty = true;
/* a test or a text that is open must not change under the user's hands */
const busy = () => /^#\/(test|mock|writing|speaking|notes|check|grammar|vocab|phrases|pron|dictation|level|library|media|weak|strategy|videos|translate|reading|listening)\b/.test(location.hash);

function take({ state, ver, real = state }) {
  const now = mineNow(), fresh = !link.base, out = blend(link.base || blank(), now, state, fresh ? 'theirs' : 'mine');
  const look = Object.fromEntries(LOCAL.map(k => [k, S.set[k]]));
  for (const k of Object.keys(DEF)) if (k !== 'tr' && out[k] !== undefined) S[k] = out[k];
  S.set = { ...DEF.set, ...S.set, ...look };
  Object.assign(link, { base: structuredClone(real), ver, at: Date.now() });
  inbox = null;
  dirty = !same(mineNow(), real);
  flush();
  keep();
  return !same(now, mineNow());
}
/* called between two pages: news from another device is put in place here */
export function settle() { if (!inbox) return false; const c = take(inbox); if (dirty) later(3000); return c; }

async function look() {
  const g = await call(`/${link.gist}`, { tag: 1, headers: etag ? { 'If-None-Match': etag } : {} });
  if (!g) return;
  const ver = g.history[0].version;
  if (ver !== link.ver) inbox = { state: await unpack(await text(g), link.token), ver };
}
async function send() {
  const state = mineNow();
  if (link.base && same(state, link.base)) { dirty = false; return; }
  const body = JSON.stringify({ description: 'Band 7.5: nəticələrin şifrələnmiş nüsxəsi', files: { [FILE]: { content: await pack(state, link.token) } } });
  const g = await call(`/${link.gist}`, { method: 'PATCH', body }), [mine, before] = g.history;
  pushed = Date.now();
  /* another device wrote in the same second: join its version, too */
  if (link.ver && before && before.version !== link.ver) {
    const lost = await call(`/${link.gist}/${before.version}`), other = await unpack(await text(lost), link.token);
    inbox = { state: blend(link.base, state, other), ver: mine.version, real: state };
    link.base = state;
    return;
  }
  Object.assign(link, { base: state, ver: mine.version, at: Date.now() });
  dirty = !same(mineNow(), state);
  await keep();
}

export function sync(render) {
  if (!link.token) return Promise.resolve(false);
  return (running ||= (async () => {
    let changed = false;
    try {
      tell('work');
      await look();
      if (inbox && !busy()) { changed = settle(); if (changed) render?.(); }
      if (!inbox) { link.at = Date.now(); await send(); if (inbox && !busy()) { changed = settle() || changed; if (changed) render?.(); } }
      tell('on');
    } catch (e) {
      if (!(e instanceof SyncError)) console.warn(e);
      tell(e.code === 'net' ? 'wait' : 'bad', e instanceof SyncError ? e.message : 'Yenilənmə alınmadı.');
    } finally { running = null; }
    return changed;
  })());
}
let draw = () => 0;
function later(ms) { clearTimeout(timer); timer = setTimeout(() => { timer = 0; if (dirty) sync(draw); }, ms); }

/* a state that has a copy is joined with it, otherwise the copy is made from this device */
export async function join(token) {
  /* the whole link of the QR code may be pasted, too */
  token = /(?:gh[pousr]_|github_pat_)\w{20,}/.exec(token)?.[0];
  if (!token) throw new SyncError('token', 'Bu, GitHub koduna oxşamır. Kod ghp_ ilə başlayır.');
  const was = { ...link };
  Object.assign(link, { token, gist: '', ver: '', base: null, at: 0 });
  etag = ''; inbox = null; dirty = true;
  try {
    const list = await call('?per_page=100'), have = list.find(g => g.files[FILE]);
    if (have) link.gist = have.id;
    else {
      const state = mineNow(), g = await call('', { method: 'POST', body: JSON.stringify({ public: false, description: 'Band 7.5: nəticələrin şifrələnmiş nüsxəsi', files: { [FILE]: { content: await pack(state, token) } } }) });
      Object.assign(link, { gist: g.id, ver: g.history[0].version, base: state, at: Date.now() });
      await keep();
      tell('on');
      return 'new';
    }
    await look();
    if (inbox) take(inbox);
    await keep();
    await send();
    tell('on');
    return 'joined';
  } catch (e) { Object.assign(link, was); tell(link.token ? 'on' : 'off'); throw e; }
}
export async function part() { Object.assign(link, { token: '', gist: '', ver: '', base: null, at: 0 }); inbox = null; clearTimeout(timer); timer = 0; await kv.del('sync'); tell('off'); }
export const linked = () => !!link.token;
export const pairUrl = () => `${location.origin}${location.pathname}#/sync/${link.token}`;

export async function start(render) {
  draw = render;
  const l = await kv.get('sync').catch(() => null);
  if (l?.token) Object.assign(link, l);
  onSave(() => { dirty = true; if (link.token && !timer) later(Math.max(15000, 180000 - (Date.now() - pushed))); });
  addEventListener('online', () => sync(draw));
  document.addEventListener('visibilitychange', () => { if (document.hidden ? dirty : Date.now() - link.at > 20000) sync(draw); });
  setInterval(() => { if (!document.hidden && link.token && Date.now() - link.at > 300000) sync(draw); }, 60000);
  if (!link.token) return;
  info.at = link.at;
  await Promise.race([sync(), new Promise(ok => setTimeout(ok, 2500))]);
}
