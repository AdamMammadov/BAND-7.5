import { $, $$, esc } from '../util.js';
import { S, save, track } from '../store.js';
import V from '../../data/videos.js';
import G from '../../data/grammar-videos.js';

const LV = { E: 'A1-A2', I: 'B1-B2', C: 'B2-C1' };
const M = Object.entries(G).map(([k, [id, title]]) => ({ id, title, ch: 'MyECO', len: LV[k[0]], lvl: '', skill: 'myeco', g: k[0], az: 'My English Classes Online kanalının qrammatika dərsi.' }));

const SK = { all: 'Hamısı', exam: 'İmtahan', listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', pronunciation: 'Tələffüz', grammar: 'Qrammatika', myeco: 'MyECO: tam qrammatika kursu', general: 'Ümumi ingilis dili' };
const seen = v => S.seen[`v:${v.id}`];
const card = v => `<a href="#/videos/${v.id}">${navigator.onLine ? `<img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph'}))">` : '<div class="ph"></div>'}<b>${esc(v.title)}</b><small>${esc(v.ch)}, ${v.len}${v.lvl && `, ${v.lvl}`}${seen(v) ? ', baxılıb' : ''}</small></a>`;

export default function (el, [id]) {
  const v = V.find(x => x.id === id) || M.find(x => x.id === id);
  if (v) {
    el.innerHTML = `<header class="top"><p><a href="#/videos">Videolar</a></p><h1 style="font-size:28px">${esc(v.title)}</h1><p>${esc(v.ch)}, ${v.len}. ${esc(v.az)}</p></header><div style="max-width:900px">${navigator.onLine ? `<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?cc_load_policy=1&cc_lang_pref=en&rel=0" title="${esc(v.title)}" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : '<p class="trap">Video üçün internet lazımdır. Offline olanda səsli testlər, kitablar və kartlar işləyir.</p>'}
    <p class="row"><button id="ok">${seen(v) ? 'Baxılmamış kimi qeyd et' : 'Baxdım'}</button><a class="btn ghost" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">YouTube-da aç</a></p>
    <label class="f" style="margin-top:18px"><span>Bu video haqqında qeydlərin</span><textarea id="n" rows="6">${esc(S.draft[`v:${id}`]?.text || '')}</textarea></label></div><h2 style="margin-top:30px">${v.skill === 'myeco' ? 'Növbəti dərslər' : 'Oxşar videolar'}</h2><div class="vids">${(v.skill === 'myeco' ? M.slice(M.indexOf(v) + 1) : V.filter(x => x.skill === v.skill && x !== v)).slice(0, 4).map(card).join('')}</div>`;
    $('#ok').onclick = () => { if (seen(v)) delete S.seen[`v:${id}`]; else { S.seen[`v:${id}`] = 1; track('video'); } save(); $('#ok').textContent = seen(v) ? 'Baxılmamış kimi qeyd et' : 'Baxdım'; };
    $('#n').oninput = e => { S.draft[`v:${id}`] = { text: e.target.value }; save(); };
    return;
  }
  el.innerHTML = `<header class="top"><h1>Videolar</h1><p>${V.length + M.length} dərs. Kanallar: IELTS-in rəsmi kanalları, British Council, BBC Learning English və tanınmış müəllimlər.${navigator.onLine ? '' : ' Hazırda offline-san, videolar açılmayacaq.'}</p></header><div class="tags">${Object.entries(SK).map(([k, t]) => `<button data-s="${k}">${t}</button>`).join('')}</div><div id="vb"></div>`;
  const draw = s => { $$('[data-s]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s)); $('#vb').innerHTML = s === 'myeco' ? Object.entries(LV).map(([g, l]) => { const x = M.filter(m => m.g === g); return `<h2 style="margin-top:26px">${l} <small class="mute">${x.filter(seen).length}/${x.length} baxılıb</small></h2><div class="vids">${x.map(card).join('')}</div>`; }).join('') : `<div class="vids">${V.filter(x => s === 'all' || x.skill === s).map(card).join('')}</div>`; };
  $$('[data-s]', el).forEach(b => (b.onclick = () => draw(b.dataset.s)));
  draw(SK[id] ? id : 'all');
}
