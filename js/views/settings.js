import { $, $$, esc, toast, ask, day } from '../util.js';
import { S, save, backup, restore, wipe } from '../store.js';
import { theme, refresh } from '../app.js';
import * as ai from '../ai.js';
import { speak, hush } from '../speech.js';

const sel = (id, v, o) => `<select id="${id}">${o.map(([k, t]) => `<option value="${k}" ${String(k) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
export default async function (el) {
  const s = S.set;
  el.innerHTML = `<header class="top"><h1>Ayarlar</h1></header><div class="grid2"><div>
  <section class="blk"><h2>AI müəllim</h2><p>Google-un pulsuz Gemini açarı lazımdır. <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> ünvanında "Create API key" bas, açarı kopyala və bura yapışdır. Açar yalnız bu cihazda saxlanılır, sorğular birbaşa Google-a gedir.</p>
    <label class="f"><span>Gemini açarı</span><input type="password" id="key" value="${esc(s.key)}" autocomplete="off" spellcheck="false"></label><label class="f"><span>Model</span><select id="model"><option value="">Avtomatik (tövsiyə olunur)</option>${s.model ? `<option selected>${esc(s.model)}</option>` : ''}</select></label><p class="row"><button id="test">Saxla və yoxla</button><span id="km" aria-live="polite"></span></p></section>
  <section class="blk"><h2>Hədəf</h2><label class="f"><span>Hədəf bal</span>${sel('target', s.target, [6, 6.5, 7, 7.5, 8, 8.5, 9].map(x => [x, x.toFixed(1)]))}</label><label class="f"><span>İmtahan tarixi</span><input type="date" id="exam" value="${esc(s.exam)}" style="max-width:220px"></label><label class="f"><span>Gündə yeni söz</span>${sel('newWords', s.newWords, [5, 10, 15, 20, 30, 40].map(x => [x, x]))}</label><label class="f"><span>Səviyyən</span>${sel('lvl', S.level, [['', 'Bilmirəm'], ...['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(x => [x, x])])}</label><p><a href="#/level">Səviyyə testini keç</a></p></section></div><div>
  <section class="blk"><h2>Offline</h2><p>Proqram, lüğət və testlər özü yüklənir. Səsləri və kitabları da internetsiz istifadə etmək üçün bir dəfə yüklə (təxminən 20 MB).</p><p class="row"><button id="off">Hər şeyi offline üçün yüklə</button><span id="om" aria-live="polite"></span></p></section>
  <section class="blk"><h2>Görünüş və səs</h2><label class="f"><span>Tema</span>${sel('theme', s.theme, [['auto', 'Cihazın teması'], ['light', 'Açıq'], ['dark', 'Tünd']])}</label><label class="f"><span>Mətn ölçüsü</span>${sel('size', s.size, [15, 16, 17, 18, 20, 22, 24, 26].map(x => [x, `${x} px`]))}</label><label class="f"><span>Tələffüz</span>${sel('voice', s.voice, [['en-GB', 'Britaniya'], ['en-US', 'Amerika'], ['en-AU', 'Avstraliya']])}</label><label class="f"><span>Oxuma sürəti</span>${sel('rate', s.rate, [0.7, 0.8, 0.9, 1, 1.1, 1.2].map(x => [x, `${x}x`]))}</label><button class="ghost small" id="vt">Səsi yoxla</button></section>
  <section class="blk"><h2>Ehtiyat nüsxə</h2><p>Nəticələrin bu brauzerdə saxlanılır. Başqa cihaza keçmək üçün faylı yüklə və orada bərpa et. Gemini açarı, səs yazıları və öz faylların nüsxəyə düşmür.</p><p class="row"><button id="ex">Nüsxəni yüklə</button><label class="btn ghost">Bərpa et<input type="file" id="im" accept=".json" hidden></label><button class="ghost" id="wipe">Nəticələri sil</button></p></section></div></div>`;
  ['target', 'exam', 'newWords', 'theme', 'size', 'voice', 'rate'].forEach(k => ($(`#${k}`).onchange = e => { s[k] = /target|newWords|size|rate/.test(k) ? +e.target.value : e.target.value; save(); theme(); }));
  $('#lvl').onchange = e => { S.level = e.target.value; S.plan = {}; save(); };
  const fill = async () => { const l = await ai.models(); $('#model').innerHTML = `<option value="">Avtomatik (tövsiyə olunur)</option>${l.map(m => `<option ${m === s.model ? 'selected' : ''}>${esc(m)}</option>`).join('')}`; };
  $('#model').onchange = e => { s.model = e.target.value; save(); };
  $('#test').onclick = async e => {
    s.key = $('#key').value.trim();
    save();
    const m = $('#km');
    m.className = 'mute';
    if (!s.key) { m.textContent = 'Açar silindi'; return; }
    e.target.disabled = true;
    m.textContent = 'Yoxlanılır';
    try { await fill(); await ai.gemini('Say OK.', { fast: true }); m.textContent = 'Açar işləyir'; } catch (x) { m.className = 'bad'; m.textContent = x.message; }
    e.target.disabled = false;
  };
  $('#vt').onclick = () => { hush(); speak('This is the voice you will hear in the speaking test.'); };
  $('#off').onclick = async e => {
    const b = e.target, m = $('#om');
    if (!('caches' in window)) { m.textContent = 'Bu brauzer offline saxlamanı dəstəkləmir (sayt https ilə açılmalıdır).'; return; }
    b.disabled = true;
    try {
      const books = await fetch('books/index.json').then(r => r.json()), aud = Object.keys(await fetch('audio/times.json').then(r => r.json()));
      const list = [...aud.map(a => `audio/${a}.mp3`), ...books.map(k => `books/${k.slug}.json`)], c = await caches.open('media');
      let n = 0;
      for (const u of list) { if (!await c.match(u)) { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(u); await c.put(u, r); } m.textContent = `${++n} / ${list.length}`; }
      m.textContent = 'Hazırdır, hər şey offline işləyir';
    } catch { m.textContent = 'Yükləmə yarımçıq qaldı. İnterneti yoxla və yenidən bas, qaldığı yerdən davam edəcək.'; }
    b.disabled = false;
  };
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([backup()], { type: 'application/json' })); a.download = `band75-${day()}.json`; a.click(); };
  $('#im').onchange = async e => { const f = e.target.files[0]; if (!f || !await ask('Bu cihazdakı nəticələr fayldakılarla əvəz olunacaq.', 'Bərpa et')) return; try { restore(await f.text()); theme(); refresh(); toast('Nüsxə bərpa olundu'); } catch (x) { toast(x instanceof SyntaxError ? 'Fayl oxunmadı.' : x.message); } };
  $('#wipe').onclick = async () => { if (await ask('Bütün ballar, kartlar, qeydlər və esselər silinsin? Bunu geri qaytarmaq olmur.', 'Hamısını sil')) { wipe(); theme(); refresh(); toast('Silindi'); } };
}
