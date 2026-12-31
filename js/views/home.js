import { linked } from '../sync.js';
import { $, $$, esc, day, addDays } from '../util.js';
import { S, save, band, overall, streak, dueCards } from '../store.js';
import { TAGS } from '../quiz.js';
import { tests } from '../tests.js';
import { G } from '../grammar.js';
import { nextLesson } from './grammar.js';

const SK = [['listening', 'Listening'], ['reading', 'Reading'], ['writing', 'Writing'], ['speaking', 'Speaking']];
const DAYS = ['Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə'];
export const tagName = k => {
  const [a, b] = k.split(':');
  if (a === 'grammar') return `Qrammatika: ${G.find(g => g.id === b)?.t || b}`;
  if (a === 'error') return `Yazı/danışıq: ${ERR[b] || b}`;
  if (a === 'vocabulary') return 'Söz kartları';
  if (a === 'dictation') return 'Diktə';
  if (a === 'phrases') return { idioms: 'İdiomlar', phrasal: 'Phrasal verbs', colloc: 'Söz birləşmələri' }[b];
  if (a === 'speaking' || b === 'podcast') return { sounds: 'Tələffüz: səs cütləri', endings: 'Tələffüz: -ed və -s', stress: 'Tələffüz: vurğu', shadow: 'Tələffüz: təkrarlama', podcast: 'Podcast sualları' }[b] || b;
  return `${a[0].toUpperCase() + a.slice(1)}: ${TAGS[b] || b}`;
};
export const ERR = { article: 'artikl (a/an/the)', agreement: 'mübtəda-xəbər uzlaşması', tense: 'zamanlar', preposition: 'ön sözlər', plural: 'cəm forması', 'word-choice': 'söz seçimi', collocation: 'söz birləşmələri', spelling: 'yazılış', punctuation: 'durğu işarələri', 'word-order': 'söz sırası', sentence: 'cümlə quruluşu', register: 'üslub', pronunciation: 'tələffüz' };
/* which lessons repair which kind of writing or speaking mistake */
export const LESSONS = { article: ['n334', 'g19', 'g03'], agreement: ['g23', 'n511', 'n115', 'n215'], tense: ['g11', 'n417', 'n401', 'n203'], preposition: ['n335', 'g47', 'n415', 'g10'], plural: ['n332', 'n125', 'g07'], 'word-choice': ['n502', 'n514', 'g53'], collocation: ['g47', 'n335', 'n502'], spelling: ['n201', 'n125', 'n115'], punctuation: ['n512', 'g32', 'n232'], 'word-order': ['n101', 'g38', 'n315'], sentence: ['g52', 'n420', 'g18'], register: ['n514', 'g60', 'g29'] };
export const weakList = () => Object.entries(S.stats).filter(([k, s]) => s.n >= 3 && k !== 'vocabulary').map(([k, s]) => ({ k, n: s.n, p: s.last.reduce((a, b) => a + b, 0) / s.last.length })).sort((a, b) => a.p - b.p);
export const linkFor = k => {
  const [a, b] = k.split(':');
  if (a === 'grammar') return `#/grammar/${b}`;
  if (a === 'phrases') return `#/phrases/${b}/all/play`;
  if (a === 'dictation') return '#/dictation';
  if (a === 'speaking') return { sounds: '#/pron/pairs', endings: '#/pron/ends', stress: '#/pron/stress', shadow: '#/pron/shadow' }[b] || '#/speaking';
  if (b === 'podcast') return '#/media';
  return `#/weak/fix/${encodeURIComponent(k)}`;
};

async function plan() {
  const d = day();
  if (S.plan.d === d) return S.plan.list;
  const n = Math.floor(Date.now() / 864e5), all = await tests();
  const topic = nextLesson(), low = weakList().find(w => w.p < 0.8 && !w.k.startsWith('grammar:'));
  const skill = n % 2 ? 'reading' : 'listening';
  const open = all.filter(t => t.skill === skill).flatMap(t => t.parts.map((p, i) => ({ t, i }))).filter(x => !S.seen[`${x.t.id}:${x.i}`]);
  const pick = open.find(x => x.t.kind === 'full') || open[0];
  const list = [
    { k: 'words', h: '#/vocab/review', t: 'Söz kartları', s: `${S.set.newWords} yeni söz və vaxtı çatmış təkrarlar`, need: 10 },
    { k: 'grammar', h: `#/grammar/${topic.id}`, t: topic.t, s: `Qrammatika, ${topic.lvl}`, need: 1 },
    pick ? { k: skill, h: `#/test/${pick.t.id}/${pick.i + 1}`, t: `${pick.t.title}, hissə ${pick.i + 1}`, s: `${skill === 'reading' ? 'Reading' : 'Listening'}, təxminən 20 dəqiqə`, need: 1 } : { k: skill, h: `#/${skill}`, t: 'AI ilə yeni test yarat', s: 'Hazır testlərin hamısını bitirmisən', need: 1 },
    n % 2 ? { k: 'writing', h: '#/writing/pair', t: 'AI ilə birlikdə bir esse yaz', s: 'Cümlə-cümlə, sonra birini tək və vaxtla', need: 1 } : { k: 'speaking', h: '#/speaking', t: 'Bir cue card danış', s: '1 dəqiqə hazırlıq, 2 dəqiqə danışıq', need: 1 },
    [{ k: 'phrases', h: '#/phrases/idioms/all/play', t: 'İdiom məşqi', s: '10 ifadə, üç mərhələ', need: 1 }, { k: 'pron', h: '#/pron/shadow', t: 'Cümlə təkrarı', s: 'Səsi dinlə, eyni ritmlə təkrarla', need: 1 }, { k: 'phrases', h: '#/phrases/colloc/all/play', t: 'Söz birləşmələri', s: 'Esse və Speaking üçün', need: 1 }, { k: 'podcast', h: '#/media', t: 'Bir podcast dinlə', s: 'Əvvəl mətnsiz, sonra mətnlə', need: 1 }][n % 4],
    ...(low ? [{ k: 'fix', h: linkFor(low.k), t: `Düzəlt: ${tagName(low.k)}`, s: 'Ən zəif nöqtən, beş ardıcıl düz cavaba qədər', need: 1 }] : []),
    { k: 'errors', h: '#/weak/errors', t: 'Səhv dəftəri', s: 'Köhnə səhvləri yenidən həll et', need: 3 }
  ];
  S.plan = { d, list };
  save();
  return list;
}

export function ruler() {
  const pos = b => (Math.max(4, Math.min(9, b)) - 4) / 5 * 94 + 3;
  const at = {}, near = innerWidth < 820 ? 20 : 8;
  SK.forEach(([k, t]) => { const b = band(k); if (b) (at[b] ||= []).push(t); });
  const pins = Object.keys(at).map(Number).sort((x, y) => x - y).map(b => ({ b, t: at[b], x: pos(b), h: 26 + at[b].length * 17 }));
  pins.forEach((p, i) => { const q = pins[i - 1]; p.up = q && p.x - q.x < near ? q.up + q.h : 10; });
  const top = 26 + Math.max(20, ...pins.map(p => p.up + p.h));
  const ticks = Array.from({ length: 51 }, (_, i) => {
    const v = 4 + i / 10, whole = i % 10 === 0;
    return `<i class="tick ${whole ? 'big' : ''}" style="left:${pos(v)}%${whole || i % 5 === 0 ? '' : ';height:9px'}">${whole ? `<b>${v}</b>` : ''}</i>`;
  });
  return `<div class="rule" role="img" aria-label="Bal şkalası. ${pins.map(p => `${p.t.join(', ')} ${p.b}`).join('; ')}. Hədəf ${S.set.target}" style="margin-top:${top}px">
    ${pins.map(p => `<div class="pin" style="left:${p.x}%;--h:${p.up}px"><b>${p.b.toFixed(1)}</b>${p.t.join('<br>')}</div>`).join('')}${ticks.join('')}
    <div class="goal" style="left:${pos(S.set.target)}%"><span>Hədəf ${S.set.target}</span></div></div>`;
}

/* next unsolved part of a skill, opened in the guided mode */
const next = (all, skill) => { for (const t of all) if (t.skill === skill && t.kind === 'full') for (let i = 0; i < t.parts.length; i++) if (!S.seen[`${t.id}:${i}`]) return `#/test/${t.id}/${i + 1}/with`; return `#/${skill}`; };

export default async function (el) {
  const p = await plan(), all = await tests(), log = S.log[day()] || {};
  const pair = [['Writing', 'cümlə-cümlə yaz', '#/writing/pair'], ['Speaking', 'cavab-cavab danış', '#/speaking/with'], ['Reading', 'sual-sual həll et', next(all, 'reading')], ['Listening', 'sual-sual dinlə', next(all, 'listening')]];
  const bs = SK.map(([k]) => band(k)), full = bs.every(Boolean);
  const left = S.set.exam ? Math.ceil((new Date(S.set.exam + 'T09:00') - Date.now()) / 864e5) : null;
  const weak = weakList().filter(w => w.p < 0.8).slice(0, 4);
  const known = bs.some(Boolean);
  el.innerHTML = `
  <header class="top"><h1>${full ? `Təxmini ümumi balın: ${overall(bs).toFixed(1)}` : known ? 'Davam edək' : 'Haradan başlayaq?'}</h1>
    <p>${full ? 'Son nəticələrinə əsasən. Rəsmi bal deyil, istiqamət üçündür.' : known ? 'Şkalada hələ görünməyən bölmələrdən bir test həll et, ümumi bal hesablansın.' : 'Əvvəl 30 suallıq səviyyə testini keç, sonra bir reading və bir listening hissəsi həll et. Balların bu şkalada görünəcək.'}</p>${linked() ? '' : `<p><a href="#/settings">${known ? 'Telefonda və planşetdə də buradan davam et' : 'Başqa cihazda işləmisən? Nəticələrini bura gətir'}</a></p>`}
    ${known || S.level ? '' : '<p class="row"><a class="btn" href="#/level">Səviyyə testi</a><a class="btn ghost" href="#/strategy/s-plan">12 həftəlik plan</a></p>'}</header>
  ${ruler()}
  <div class="figs"><div><b>${streak()}</b>gün ardıcıl</div><div><b>${log.min || 0}</b>dəqiqə bu gün</div><div><b>${dueCards().length}</b>söz təkrar gözləyir</div>${left !== null && left >= 0 ? `<div><b>${left}</b>gün imtahana qalıb</div>` : `<div><a href="#/settings">İmtahan tarixini yaz</a></div>`}</div>
  <section class="blk"><h2>AI ilə birlikdə işlə</h2><ul class="secs pairs">${pair.map(([a, b, h]) => `<li><a href="${h}"><b>${a}</b><small>${b}</small></a></li>`).join('')}</ul></section>
  <div class="grid2">
    <section class="blk"><h2>Bugünkü plan</h2><ul class="list">${p.map(x => `<li class="${(log[x.k] || 0) >= x.need ? 'done' : ''}"><a class="item" href="${x.h}"><span class="check"></span><span class="t"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></a></li>`).join('')}</ul></section>
    <section class="blk"><h2>Ən çox itirdiyin yerlər</h2>${weak.length ? `<ul class="bars">${weak.map(w => `<li class="${w.p < 0.6 ? 'low' : ''}"><a href="${linkFor(w.k)}">${esc(tagName(w.k))}</a><div class="bar"><i style="width:${Math.max(3, w.p * 100)}%"></i></div><span class="n">${Math.round(w.p * 100)}%</span></li>`).join('')}</ul><p><a href="#/weak">Hamısına bax</a></p>` : '<p class="mute">Hələ kifayət qədər cavab yoxdur. Bir test həll edəndən sonra hansı sual növündə bal itirdiyin burada görünəcək.</p>'}
    <h2 style="margin-top:32px">Son 7 gün</h2><ul class="bars">${[6, 5, 4, 3, 2, 1, 0].map(i => { const d = addDays(-i), m = S.log[d]?.min || 0; return `<li><span>${i ? DAYS[new Date(d + 'T12:00').getDay()] : 'Bu gün'}</span><div class="bar"><i style="width:${Math.min(100, m / 1.2)}%"></i></div><span class="n">${m}</span></li>`; }).join('')}</ul></section>
  </div>`;
}
