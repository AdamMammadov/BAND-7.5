import { S, save } from './store.js';
import * as ai from './ai.js';
import { gloss, search, loadDict } from './dict.js';

const device = {};
const soon = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(no, ms, new Error('timeout')))]);
async function onDevice(from, to) {
  if (!('Translator' in self)) return null;
  const k = from + to;
  if (k in device) return device[k];
  try {
    const a = await soon(Translator.availability({ sourceLanguage: from, targetLanguage: to }), 700);
    device[k] = a === 'available' ? await soon(Translator.create({ sourceLanguage: from, targetLanguage: to }), 4000) : null;
  } catch { device[k] = null; }
  return device[k];
}
async function memory(text, from, to) {
  const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 480))}&langpair=${from}|${to}`, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error('limit');
  const j = await r.json();
  const t = j.responseData?.translatedText || '';
  if (!t || /MYMEMORY WARNING/i.test(t)) throw new Error('limit');
  return t;
}
export async function translate(text, from = 'en', to = 'az') {
  text = text.trim();
  const k = `${to}:${text}`;
  if (S.tr[k]) return { t: S.tr[k], by: 'yaddaş' };
  const keep = (t, by) => {
    S.tr[k] = t;
    const ks = Object.keys(S.tr);
    if (ks.length > 3000) ks.slice(0, 500).forEach(x => delete S.tr[x]);
    save();
    return { t, by };
  };
  const d = await onDevice(from, to);
  if (d) try { return keep(await d.translate(text), 'cihaz'); } catch { /* next provider */ }
  if (navigator.onLine) {
    if (ai.ready()) try { return keep((await ai.translate(text, to)).trim(), 'Gemini'); } catch { /* next provider */ }
    try { return keep(await memory(text, from, to), 'MyMemory'); } catch { /* next provider */ }
  }
  if (from === 'en') return { t: await gloss(text), by: 'offline lüğət, sözbəsöz' };
  await loadDict();
  const out = [];
  for (const w of text.toLowerCase().match(/[a-zəğıöüçş]+/gi) || []) { const r = (await search(w, 1))[0]; out.push(r ? r.w : w); }
  return { t: out.join(' '), by: 'offline lüğət, sözbəsöz' };
}
