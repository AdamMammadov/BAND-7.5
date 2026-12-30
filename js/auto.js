import { S, save, track, addCard } from './store.js';
import { day, uid } from './util.js';

export function addToNote(key, title, text) {
  let n = S.notes.find(x => x.auto === key);
  if (!n) S.notes.unshift((n = { id: uid(), auto: key, t: title, b: '', d: day(), src: location.hash }));
  if (!n.b.includes(text)) n.b = `${n.b}${n.b ? '\n\n' : ''}${text}`;
  n.d = day();
  save();
}
/* a word that was looked up goes to the cards and to the note of the day */
export function autoWord(w, az, ex) {
  if (S.set.auto === false || !az || /\s.*\s.*\s/.test(w)) return false;
  const key = `w:${day()}`, line = `${w} = ${az}`;
  if (!S.notes.find(x => x.auto === key)?.b.includes(line)) addToNote(key, `Baxdığım sözlər, ${day()}`, line);
  return addCard(w, az, ex, 'mətn');
}
/* notes that the site writes itself: one note per test or lesson, new mistakes are added to it */
export function autoNote(key, title, items, { rule = '', src = location.hash, tag = 'səhvlərim' } = {}) {
  if (S.set.auto === false || !items.length) return;
  let n = S.notes.find(x => x.auto === key);
  if (!n) S.notes.unshift((n = { id: uid(), auto: key, t: title, b: '', d: day(), src }));
  const text = x => [`• ${x.q}`, x.your !== undefined ? `Mənim cavabım: ${x.your || 'boş'}` : '', `Düzgün: ${x.right}`, x.loc ? `Yeri: "${x.loc}"` : '', x.pp?.length ? `Eyni məna: ${x.pp.map(p => p.join(' = ')).join('; ')}` : '', x.ex ? `Niyə: ${x.ex}` : ''].filter(Boolean).join('\n');
  const fresh = items.filter(x => !n.b.includes(`• ${x.q}\n`)).map(text);
  if (fresh.length) n.b = [`${fresh.join('\n\n')}`, n.b.replace(/\n\n(Yadda saxla: [\s\S]*|#\S+)$/, '').trim(), rule ? `Yadda saxla: ${rule.replace(/\*\*/g, '')}` : '', `#${tag}`].filter((x, i, a) => x && a.indexOf(x) === i).join('\n\n');
  n.d = day();
  S.notes = [n, ...S.notes.filter(x => x !== n)];
  track('notes');
  save();
  return n;
}
