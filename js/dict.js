import { lemmas } from './lemma.js';
import { esc } from './util.js';

let map, loading;
export const POS = { n: 'isim', v: 'fel', adj: 'sifət', adv: 'zərf', prep: 'ön söz', conj: 'bağlayıcı', pron: 'əvəzlik', det: 'təyinedici', num: 'say', intj: 'nida' };
export const posName = p => p.split('/').map(x => POS[x] || x).join(', ');
export const loadDict = () => (loading ||= fetch('data/dict.json').then(r => r.json()).then(a => (map = new Map(a.map(r => [r[0].toLowerCase(), { w: r[0], pos: r[1], lvl: r[2], az: r[3], ex: r[4] || '', ipa: r[5] || '', exaz: r[6] || '', col: r[7] || '', th: r[8], ac: r[9] }])))));
export const all = () => [...map.values()];

export async function lookup(word) {
  await loadDict();
  const w = word.toLowerCase().trim().replace(/^[^a-z]+|[^a-z]+$/g, '');
  if (map.has(w)) return map.get(w);
  for (const l of lemmas(w)) if (map.has(l)) return map.get(l);
  if (w.includes('-')) {
    const p = await Promise.all(w.split('-').filter(Boolean).map(lookup));
    if (p.length && p.every(Boolean)) return { w, pos: '', lvl: '', az: p.map(x => x.az.split(',')[0]).join(' + '), ex: '' };
  }
  return null;
}
export async function search(q, limit = 40) {
  await loadDict();
  q = q.toLowerCase().trim();
  if (!q) return [];
  const a = [], b = [];
  for (const e of map.values()) {
    if (e.w === q) a.unshift(e);
    else if (e.w.startsWith(q)) a.push(e);
    else if (e.az.split(/,\s*/).some(x => x === q)) b.unshift(e);
    else if (e.az.includes(q)) b.push(e);
    if (a.length + b.length > 400) break;
  }
  return [...a.slice(0, limit), ...b.slice(0, limit)].slice(0, limit);
}
export async function gloss(text) {
  await loadDict();
  const out = [];
  for (const p of text.split(/([A-Za-z][A-Za-z'’-]*)/)) {
    if (!/[A-Za-z]/.test(p)) { out.push(p); continue; }
    const e = await lookup(p);
    out.push(e ? e.az.split(',')[0] : p);
  }
  return out.join('').replace(/\s+/g, ' ').trim();
}
let phon = {};
export async function online(word) {
  const w = word.toLowerCase();
  if (phon[w]) return phon[w];
  const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w), { signal: AbortSignal.timeout(8000) });
  if (!r.ok) return null;
  const j = await r.json();
  return (phon[w] = {
    ipa: j.map(x => x.phonetic || x.phonetics?.find(p => p.text)?.text).find(Boolean) || '',
    defs: j.flatMap(x => x.meanings).slice(0, 4).map(m => ({ pos: m.partOfSpeech, d: m.definitions[0]?.definition, ex: m.definitions.find(d => d.example)?.example, syn: (m.synonyms || []).slice(0, 5) }))
  });
}
export const entryHtml = e => `<b class="en">${esc(e.w)}</b> ${e.ipa ? `<span class="mute">/${esc(e.ipa)}/</span> ` : ''}${e.pos ? `<i class="pos">${posName(e.pos)}</i>` : ''} ${e.lvl ? `<span class="lvl">${e.lvl}</span>` : ''}<div class="az">${esc(e.az)}</div>${e.ex ? `<div class="ex en">${esc(e.ex)}</div>` : ''}`;
