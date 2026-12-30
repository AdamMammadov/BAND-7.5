import { $, $$, esc, uid, day, ask, debounce, icon } from '../util.js';
import { S, save, track } from '../store.js';

export default function (el, [id]) {
  let cur = S.notes.find(n => n.id === id) || S.notes[0], q = '';
  el.innerHTML = `<header class="top"><h1>Qeyd dəftəri</h1><p>Mətndə #teq yazsan, qeydləri həmin teqlə tapa bilərsən. Avtomatik saxlanılır.</p></header><div class="notes"><div><p class="row"><button id="new">Yeni qeyd</button><button class="ghost" id="dl">Hamısını yüklə</button></p><input type="search" id="q" placeholder="Axtar" aria-label="Qeydlərdə axtar"><div class="tags" id="tg" style="margin:10px 0"></div><div id="l"></div></div><div id="e"></div></div>`;
  const tags = n => (n.b.match(/#[\p{L}\d_-]+/gu) || []).map(x => x.toLowerCase());
  const list = () => {
    const all = [...new Set(S.notes.flatMap(tags))];
    $('#tg').innerHTML = all.slice(0, 20).map(t => `<button data-t="${esc(t)}" aria-pressed="${q === t}">${esc(t)}</button>`).join('');
    const f = S.notes.filter(n => !q || `${n.t} ${n.b}`.toLowerCase().includes(q));
    $('#l').innerHTML = f.map(n => `<button class="n" data-n="${n.id}" ${n === cur ? 'aria-current="true"' : ''}>${esc(n.t || 'Adsız')}<small>${n.d}, ${esc(n.b.replace(/\s+/g, ' ').slice(0, 50))}</small></button>`).join('') || '<p class="mute">Qeyd yoxdur.</p>';
    $$('[data-n]', el).forEach(b => (b.onclick = () => { cur = S.notes.find(n => n.id === b.dataset.n); list(); edit(); if (innerWidth < 820) $('#e').scrollIntoView(); }));
    $$('[data-t]', el).forEach(b => (b.onclick = () => { q = q === b.dataset.t ? '' : b.dataset.t; $('#q').value = q; list(); }));
  };
  const edit = () => {
    if (!cur) { $('#e').innerHTML = '<p class="mute">Yeni qeyd yarat və ya istənilən mətndə cümləni seçib "Qeyd et" bas.</p>'; return; }
    $('#e').innerHTML = `<label class="f"><span>Başlıq</span><input type="text" id="t" value="${esc(cur.t)}"></label><textarea id="b" style="min-height:52vh;font-size:17px" aria-label="Qeydin mətni">${esc(cur.b)}</textarea><p class="row" style="margin-top:10px">${cur.src ? `<a class="btn ghost small" href="${esc(cur.src)}">Götürüldüyü səhifə</a>` : ''}<button class="ghost small" id="del">Sil</button></p>`;
    const soon = debounce(list, 400);
    $('#t').oninput = e => { cur.t = e.target.value; save(); soon(); };
    $('#b').oninput = e => { cur.b = e.target.value; cur.d = day(); save(); soon(); };
    $('#del').onclick = async () => { if (!await ask('Qeyd silinsin?', 'Sil')) return; S.notes = S.notes.filter(n => n !== cur); cur = S.notes[0]; save(); list(); edit(); };
  };
  $('#new').onclick = () => { cur = { id: uid(), t: '', b: '', d: day() }; S.notes.unshift(cur); q = $('#q').value = ''; track('notes'); list(); edit(); $('#t').focus(); };
  $('#q').oninput = e => { q = e.target.value.toLowerCase().trim(); list(); };
  $('#dl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([S.notes.map(n => `# ${n.t || 'Adsız'}\n${n.d}\n\n${n.b}`).join('\n\n\n')], { type: 'text/markdown' })); a.download = `band75-qeydler-${day()}.md`; a.click(); };
  list();
  edit();
}
