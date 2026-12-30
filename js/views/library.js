import { $, $$, esc, toast, ask, uid } from '../util.js';
import { S, save, files, track } from '../store.js';
import { speak, hush } from '../speech.js';
import { epub, plain } from '../epub.js';

const json = u => fetch(u).then(r => { if (!r.ok) throw new Error('Kitab yüklənmədi.'); return r.json(); });
export default async function (el, [a, b, c]) {
  if (a === 'file') return own(el, b, c);
  if (a) return book(el, a, await json(`books/${a}.json`), b, `#/library/${a}`);
  const list = await json('books/index.json'), mine = (S.read.own ||= []);
  el.innerHTML = `<header class="top"><h1>Kitablar</h1><p>Sadədən çətinə 14 klassik kitab. Sözə toxun, tərcüməsi açılır, qaldığın yer yadda qalır.</p></header>
  <div class="grid2"><section class="blk"><h2>Oxu siyahısı</h2><ul class="list">${list.map(k => { const r = S.read[k.slug]; return `<li class="${r?.end ? 'done' : ''}"><a class="item" href="#/library/${k.slug}${r ? `/${r.ch + 1}` : ''}"><span class="lvl">${k.lvl}</span><span class="t"><b class="en">${esc(k.title)}</b><small>${esc(k.author)}, ${Math.round(k.words / 1000) || 1} min söz</small></span>${r ? `<span class="mute">${Math.round((r.ch + 1) / k.ch * 100)}%</span>` : ''}</a></li>`; }).join('')}</ul></section>
  <section class="blk"><h2>Öz faylların</h2><p>PDF, EPUB, TXT və ya audio (MP3) əlavə et. Fayllar yalnız bu cihazda qalır və offline açılır.</p><p><label class="btn">Fayl seç<input type="file" id="f" accept=".pdf,.epub,.txt,.mp3,.m4a,.wav,.ogg" multiple hidden></label></p>${mine.length ? `<ul class="list">${mine.map(m => `<li class="item"><a class="t" href="#/library/file/${m.id}${m.kind === 'book' && S.read[m.id] ? `/${S.read[m.id].ch + 1}` : ''}"><b>${esc(m.name)}</b><small>${{ pdf: 'PDF', book: 'Mətn', audio: 'Audio' }[m.kind]}, ${(m.size / 1048576).toFixed(1)} MB</small></a><button class="link" data-d="${m.id}">Sil</button></li>`).join('')}</ul>` : ''}</section></div>`;
  $('#f').onchange = async e => {
    for (const f of e.target.files) {
      const x = f.name.split('.').pop().toLowerCase(), id = uid();
      try {
        let v = f, kind = 'audio';
        if (x === 'pdf') kind = 'pdf';
        if (x === 'epub') { v = await epub(f); kind = 'book'; }
        if (x === 'txt') { v = plain(await f.text(), f.name); kind = 'book'; }
        await files.put(`own-${id}`, v);
        mine.unshift({ id, name: v.title || f.name, kind, size: f.size });
        save();
      } catch (err) { toast(err.name === 'QuotaExceededError' ? 'Cihazda yer çatmır.' : `${f.name}: ${err.message}`); }
    }
    dispatchEvent(new HashChangeEvent('hashchange'));
  };
  $$('[data-d]', el).forEach(x => (x.onclick = async () => { if (!await ask('Fayl bu cihazdan silinsin?', 'Sil')) return; await files.del(`own-${x.dataset.d}`); S.read.own = mine.filter(m => m.id !== x.dataset.d); save(); x.closest('li').remove(); }));
}
async function own(el, id, ch) {
  const m = S.read.own?.find(x => x.id === id), v = await files.get(`own-${id}`);
  if (!m || !v) throw new Error('Fayl bu cihazda tapılmadı.');
  if (m.kind === 'book') return book(el, id, v, ch, `#/library/file/${id}`);
  const u = URL.createObjectURL(v);
  el.innerHTML = `<header class="top"><p><a href="#/library">Kitablar</a></p><h1 style="font-size:28px">${esc(m.name)}</h1></header>${m.kind === 'pdf' ? `<p><a class="btn ghost small" href="${u}" target="_blank">Ayrı pəncərədə aç</a></p><iframe src="${u}" title="${esc(m.name)}" style="width:100%;height:78vh;border:1.5px solid var(--line);border-radius:6px"></iframe><p class="mute">PDF içində toxunaraq tərcümə işləmir. Cümləni kopyalayıb Tərcümə bölməsinə yapışdır.</p>` : `<audio controls src="${u}" style="width:100%"></audio><label class="f" style="margin-top:18px"><span>Eşitdiklərini yaz</span><textarea id="n" rows="10">${esc(S.draft[`f:${id}`]?.text || '')}</textarea></label>`}`;
  $('#n')?.addEventListener('input', e => { S.draft[`f:${id}`] = { text: e.target.value }; save(); });
  return () => URL.revokeObjectURL(u);
}
function book(el, key, B, n, base) {
  const last = B.ch.length - 1;
  if (!n && B.ch.length > 1) {
    const r = S.read[key];
    el.innerHTML = `<header class="top"><p><a href="#/library">Kitablar</a></p><h1 class="en">${esc(B.title)}</h1><p>${esc(B.author)}</p>${r ? `<p><a class="btn" href="${base}/${r.ch + 1}">Davam et</a></p>` : ''}</header><ul class="list" style="max-width:720px">${B.ch.map((c, k) => `<li><a class="item" href="${base}/${k + 1}"><span class="t en">${esc(c.t)}</span></a></li>`).join('')}</ul>`;
    return;
  }
  const i = Math.max(0, Math.min(last, (+n || 1) - 1)), c = B.ch[i], old = S.read[key], y = old?.ch === i ? old.y || 0 : 0;
  let stop = false, on = false;
  el.innerHTML = `<div class="reader"><p class="row between"><a href="${B.ch.length > 1 ? base : '#/library'}">${B.ch.length > 1 ? 'Fəsillər' : 'Kitablar'}</a><span class="row"><button class="ghost small" id="sz-">A-</button><button class="ghost small" id="sz+">A+</button><button class="ghost small" id="rd">Oxut</button></span></p><h1 class="en" style="margin:14px 0 24px">${esc(c.t)}</h1>${c.p.map(p => `<p class="en">${esc(p)}</p>`).join('')}<p class="row between" style="margin-top:34px">${i ? `<a class="btn ghost" href="${base}/${i}">Əvvəlki</a>` : '<span></span>'}${i < last ? `<a class="btn" id="nx" href="${base}/${i + 2}">Növbəti fəsil</a>` : '<button id="end">Kitabı bitirdim</button>'}</p></div>`;
  S.read[key] = { ...old, ch: i, y };
  save();
  const ps = $$('.reader > p.en', el);
  requestAnimationFrame(() => y && ps[y]?.scrollIntoView());
  const onS = () => { const k = ps.findIndex(p => p.getBoundingClientRect().bottom > 80); if (k >= 0) { S.read[key].y = k; save(); } };
  let t;
  const sc = () => { clearTimeout(t); t = setTimeout(onS, 300); };
  addEventListener('scroll', sc, { passive: true });
  const size = d => { S.set.size = Math.max(15, Math.min(28, S.set.size + d)); document.documentElement.style.setProperty('--read', `${S.set.size}px`); save(); };
  $('#sz-').onclick = () => size(-1);
  $('#sz\\+').onclick = () => size(1);
  $('#rd').onclick = async () => {
    if (on) { stop = true; hush(); return; }
    on = true;
    stop = false;
    $('#rd').textContent = 'Dayandır';
    for (let k = Math.max(0, ps.findIndex(p => p.getBoundingClientRect().bottom > 80)); k < ps.length && !stop; k++) {
      ps[k].style.background = 'var(--blue-soft)';
      ps[k].scrollIntoView({ block: 'center' });
      for (const s of ps[k].textContent.match(/[^.!?]+[.!?]*["”’]?\s*/g) || []) { if (stop) break; await speak(s); }
      ps[k].style.background = '';
    }
    on = false;
    if ($('#rd')) $('#rd').textContent = 'Oxut';
  };
  $('#end')?.addEventListener('click', () => { S.read[key].end = true; track('book'); save(); location.hash = '#/library'; });
  $('#nx')?.addEventListener('click', () => track('book'));
  return () => { stop = true; hush(); removeEventListener('scroll', sc); clearTimeout(t); };
}
