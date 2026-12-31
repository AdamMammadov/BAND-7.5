import { speak, hush } from './speech.js';

/* short recordings kept in one file; falls back to the voice of the device */
const idx = {}, au = {};
let stopAt = 0, cur = null, done = null;
const load = n => (idx[n] ||= fetch(`audio/t/${n}.json`).then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export async function say(name, key, text = key, rate = 1) {
  quiet();
  const all = await load(name), t = all[key];
  if (!t) return speak(text, { rate });
  if (!au[name]) {
    const a = (au[name] = new Audio(`audio/${name}.mp3`));
    a.preload = 'auto';
    a.addEventListener('timeupdate', () => { if (stopAt && a.currentTime >= stopAt) { stopAt = 0; a.pause(); done?.(); done = null; } });
  }
  const a = (cur = au[name]);
  a.playbackRate = all._v ? rate : rate * 0.85;
  return new Promise(ok => {
    done = ok;
    const go = () => { a.currentTime = Math.max(0, t[0] - 0.08); stopAt = t[1] + 0.12; a.play().catch(() => { ok(speak(text, { rate })); }); };
    a.readyState ? go() : a.addEventListener('loadedmetadata', go, { once: true });
    a.onerror = () => { delete au[name]; ok(speak(text, { rate })); };
  });
}
export function quiet() { hush(); cur?.pause(); stopAt = 0; done?.(); done = null; }
