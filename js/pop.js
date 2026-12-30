import { $, esc, icon, toast, md, day, uid } from './util.js';
import { S, save, addCard, track } from './store.js';
import { autoWord } from './auto.js';
import { lookup, entryHtml, online } from './dict.js';
import { translate } from './translate.js';
import { speak } from './speech.js';
import * as ai from './ai.js';

const box = $('#pop');
let range = null;

function wordAt(x, y) {
  let node, off;
  if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); node = p?.offsetNode; off = p?.offset; }
  else { const r = document.caretRangeFromPoint?.(x, y); node = r?.startContainer; off = r?.startOffset; }
  if (node?.nodeType !== 3) return null;
  const t = node.data, ok = c => c && /[A-Za-z'’-]/.test(c);
  let a = off, b = off;
  while (ok(t[a - 1])) a--;
  while (ok(t[b])) b++;
  if (b - a < 1 || !/[A-Za-z]/.test(t.slice(a, b))) return null;
  const r = document.createRange();
  r.setStart(node, a);
  r.setEnd(node, b);
  const q = r.getBoundingClientRect();
  if (x < q.left - 4 || x > q.right + 4 || y < q.top - 4 || y > q.bottom + 4) return null;
  return { word: t.slice(a, b).replace(/^['’-]+|['’-]+$/g, ''), r };
}
function sentence(r) {
  const el = r.startContainer.parentElement?.closest('p, li, td, .en, div') || r.startContainer.parentElement;
  const t = el.textContent, w = r.toString();
  return (t.match(/[^.!?]+[.!?]+["”’']?|[^.!?]+$/g) || [t]).find(s => s.includes(w))?.trim().slice(0, 300) || '';
}
function place(q) {
  box.hidden = false;
  if (innerWidth < 640) { box.className = 'sheet'; box.style = ''; return; }
  box.className = '';
  const w = box.offsetWidth, h = box.offsetHeight;
  const left = Math.max(innerWidth > 820 ? 242 : 10, Math.min(innerWidth - w - 10, q.left + q.width / 2 - w / 2));
  const top = q.bottom + 8 + h < innerHeight ? q.bottom + 8 : Math.max(10, q.top - h - 8);
  box.style.left = left + 'px';
  box.style.top = top + 'px';
}
export const hide = () => { box.hidden = true; range = null; CSS.highlights?.delete('pick'); };

function paint() {
  if (!range || !CSS.highlights) return;
  CSS.highlights.set('pick', new Highlight(range));
}
function markRange(r) {
  const root = r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentNode : r.commonAncestorContainer;
  const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (it.nextNode()) if (r.intersectsNode(it.currentNode)) nodes.push(it.currentNode);
  for (const n of nodes) {
    const a = n === r.startContainer ? r.startOffset : 0, b = n === r.endContainer ? r.endOffset : n.length;
    if (b <= a || !n.data.slice(a, b).trim()) continue;
    const m = document.createElement('mark');
    const x = document.createRange();
    x.setStart(n, a);
    x.setEnd(n, b);
    x.surroundContents(m);
  }
  document.dispatchEvent(new Event('marked'));
}

async function showWord({ word, r }) {
  range = r;
  paint();
  const q = r.getBoundingClientRect(), ctx = sentence(r);
  box.innerHTML = `<div class="entry"><b class="en">${esc(word)}</b> <span class="mute">axtarılır</span></div>`;
  place(q);
  const e = await lookup(word);
  if (range !== r) return;
  const key = (e?.w || word).toLowerCase();
  let az = e?.az;
  const draw = () => {
    box.innerHTML = `<div class="entry">${e ? entryHtml({ ...e, ex: '' }) : `<b class="en">${esc(word)}</b><div class="az">${esc(az || 'Lüğətdə yoxdur')}</div>`}<div id="more"></div></div>
      <div class="acts"><button data-a="say" aria-label="Səsləndir">${icon('sound')}</button><button data-a="save">${S.cards[key] ? 'Saxlanılıb' : 'Sözü saxla'}</button><button data-a="sent">Cümlə</button><button data-a="more">Ətraflı</button><button data-a="mark">İşarələ</button></div>`;
    place(q);
  };
  draw();
  if (!e) { az = (await translate(word)).t; if (range !== r) return; draw(); }
  if (autoWord(e?.w || word, az, ctx)) draw();
  box.onclick = async ev => {
    const a = ev.target.closest('button')?.dataset.a;
    if (!a) return;
    const more = $('#more', box);
    if (a === 'say') speak(word, { rate: 0.9 });
    if (a === 'save') { toast(addCard(e?.w || word, az || '', ctx, 'mətn') ? `"${e?.w || word}" söz kartlarına əlavə olundu` : 'Bu söz artıq kartlardadır'); ev.target.textContent = 'Saxlanılıb'; }
    if (a === 'sent') { more.innerHTML = '<p class="mute">Tərcümə olunur</p>'; const t = await translate(ctx); more.innerHTML = `<p class="en">${esc(ctx)}</p><p>${esc(t.t)}</p><p class="mute">${esc(t.by)}</p>`; place(q); }
    if (a === 'mark') { markRange(r); hide(); }
    if (a === 'more') {
      more.innerHTML = '<p class="mute">Yüklənir</p>';
      if (ai.ready() && navigator.onLine) {
        try { more.innerHTML = md(await ai.explain(word, ctx)); } catch (x) { more.innerHTML = `<p class="bad">${esc(x.message)}</p>`; }
      } else {
        const o = await online(e?.w || word).catch(() => null);
        more.innerHTML = o ? `<p class="en">${esc(o.ipa)}</p>` + o.defs.map(d => `<p class="en"><i>${esc(d.pos)}</i>: ${esc(d.d)}${d.ex ? ` <em>${esc(d.ex)}</em>` : ''}</p>`).join('') : `<p class="mute">${e?.ex ? esc(e.ex) : 'Ətraflı məlumat üçün internet lazımdır.'}</p>`;
      }
      place(q);
    }
  };
}
function showText(sel, r, exam) {
  range = r;
  const q = r.getBoundingClientRect();
  box.innerHTML = `<div id="more" class="entry"></div><div class="acts">${exam ? '' : '<button data-a="tr">Tərcümə</button>'}<button data-a="mark">İşarələ</button><button data-a="note">Qeyd et</button>${exam ? '' : `<button data-a="ai">AI izah</button><button data-a="say" aria-label="Səsləndir">${icon('sound')}</button>`}</div>`;
  place(q);
  box.onclick = async ev => {
    const a = ev.target.closest('button')?.dataset.a, more = $('#more', box);
    if (a === 'say') speak(sel);
    if (a === 'mark') { markRange(r); getSelection().removeAllRanges(); hide(); }
    if (a === 'tr') { more.innerHTML = '<p class="mute">Tərcümə olunur</p>'; const t = await translate(sel); more.innerHTML = `<p>${esc(t.t)}</p><p class="mute">${esc(t.by)}</p>`; place(q); }
    if (a === 'ai') { more.innerHTML = '<p class="mute">AI düşünür</p>'; try { more.innerHTML = md(await ai.explain(sel)); } catch (x) { more.innerHTML = `<p class="bad">${esc(x.message)}</p>`; } place(q); }
    if (a === 'note') {
      S.notes.unshift({ id: uid(), t: document.title.split(' | ')[0], b: `"${sel}"\n\n`, d: day(), src: location.hash });
      track('notes');
      save();
      toast('Qeyd dəftərinə əlavə olundu');
      hide();
    }
  };
}

document.addEventListener('click', e => {
  if (box.contains(e.target)) return;
  const en = e.target.closest('.en');
  if (!en || e.target.closest('button, a, input, textarea, select, label, summary, [data-exam]')) { if (!getSelection().toString().trim()) hide(); return; }
  if (getSelection().toString().trim().length > 1) return;
  const w = wordAt(e.clientX, e.clientY);
  w ? showWord(w) : hide();
});
const onSel = () => setTimeout(() => {
  const s = getSelection(), t = s.toString().trim();
  if (t.length < 2 || !s.rangeCount) return;
  const r = s.getRangeAt(0);
  const host = (r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentElement : r.commonAncestorContainer);
  if (box.contains(host) || !host.closest?.('.en, .reader, .passage')) return;
  showText(t.slice(0, 1500), r.cloneRange(), !!host.closest('[data-exam]'));
}, 10);
document.addEventListener('mouseup', e => { if (!box.contains(e.target)) onSel(); });
document.addEventListener('touchend', e => { if (!box.contains(e.target)) onSel(); });
document.addEventListener('keydown', e => e.key === 'Escape' && hide());
