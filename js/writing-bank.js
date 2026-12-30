import { task1, task2, letters } from '../data/writing.js';

/* every writing task: the first set lives in the core, the big bank loads on demand */
let all, models;
export const tasks = async () => (all ||= await fetch('data/writing-bank.json').then(r => (r.ok ? r.json() : { w1: [], w2: [] })).catch(() => ({ w1: [], w2: [] })).then(b => {
  const l = [...task2.map(t => ({ ...t, n: 2, has: !!t.model })), ...b.w2.map(t => ({ ...t, n: 2 })), ...task1.map(t => ({ ...t, n: 1, has: !!t.model })), ...b.w1.map(t => ({ ...t, n: 1 })), ...letters.map(t => ({ ...t, n: 3, has: !!t.model }))];
  if (!b.w2.length) setTimeout(() => (all = null));
  return l;
}));
export const taskBy = async id => (await tasks()).find(t => t.id === id);
export async function modelOf(t) {
  if (!t?.has) return null;
  if (t.model) return { model: t.model, notes: t.notes || [] };
  models ||= await fetch('data/essays.json').then(r => { if (!r.ok) throw new Error('Model cavab yüklənmədi. İnterneti yoxla.'); return r.json(); });
  return models[t.id];
}
export const KIND = { line: 'Xətt qrafiki', bar: 'Sütun diaqram', pie: 'Dairəvi diaqram', table: 'Cədvəl', process: 'Proses', map: 'Xəritə', mixed: 'İki diaqram' };
export const TYPE = { Opinion: 'Opinion: razısan ya yox', Discussion: 'Discussion: iki fikir', 'Two-part': 'Two-part: iki sual', Advantages: 'Advantages: üstünlük və çatışmazlıq', Problem: 'Problem və həll' };
export const TOPIC = { edu: 'Təhsil', society: 'Cəmiyyət', env: 'Ətraf mühit', work: 'İş', tech: 'Texnologiya', culture: 'Mədəniyyət', health: 'Sağlamlıq', city: 'Şəhər', media: 'Media', crime: 'Cinayət', food: 'Qida', family: 'Ailə', money: 'Pul', life: 'Həyat tərzi', sport: 'İdman', science: 'Elm' };
