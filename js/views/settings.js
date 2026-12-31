import { $, $$, esc, toast, ask, day } from '../util.js';
import { S, save, backup, restore, wipe } from '../store.js';
import { theme, refresh } from '../app.js';
import * as ai from '../ai.js';
import { offline } from '../offline.js';
import { speak, hush } from '../speech.js';
import * as cloud from '../sync.js';

const sel = (id, v, o) => `<select id="${id}">${o.map(([k, t]) => `<option value="${k}" ${String(k) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
export default async function (el) {
  const s = S.set;
  el.innerHTML = `<header class="top"><h1>Ayarlar</h1></header><div class="grid2"><div>
  <section class="blk" id="cl"></section>
  <section class="blk"><h2>AI müəllim</h2><ol class="steps"><li><a href="https://aistudio.google.com/api-keys" target="_blank" rel="noopener">AI Studio</a> səhifəsini Google hesabınla aç və "Create API key" bas.</li><li>Açarı kopyala düyməsi ilə götür. Yeni açarlar <b>AQ.</b> ilə başlayır.</li><li>Bura yapışdır və "Saxla və yoxla" bas. Nəsə alınmasa, səbəbi aşağıda yazılacaq.</li></ol>
    <label class="f"><span>Gemini açarı</span><input type="password" id="key" value="${esc(s.key)}" autocomplete="off" spellcheck="false"></label><label class="f"><span>Model</span><select id="model"><option value="">Avtomatik (tövsiyə olunur)</option>${s.model ? `<option selected>${esc(s.model)}</option>` : ''}</select></label>
    <details ${s.key2 ? 'open' : ''}><summary>Ehtiyat açar</summary><p>Gemini cavab verməyəndə bu işləyir. <a href="https://console.groq.com/keys" target="_blank" rel="noopener">Groq</a> pulsuzdur və kart istəmir, açarı <b>gsk_</b> ilə başlayır. OpenRouter açarı da olar.</p><label class="f"><span>Groq və ya OpenRouter açarı</span><input type="password" id="key2" value="${esc(s.key2)}" autocomplete="off" spellcheck="false"></label></details>
    <p class="row"><button id="test">Saxla və yoxla</button><button class="ghost" id="eye">Açarı göstər</button></p><div id="km" aria-live="polite"></div><p class="mute">Açarlar bu cihazda, cihazları qoşsan həm də sənin GitHub hesabında şifrələnmiş saxlanılır. Sorğular birbaşa serverə gedir. Açarı heç kimə göndərmə.</p></section>
  <section class="blk"><h2>Hədəf</h2><label class="f"><span>Hədəf bal</span>${sel('target', s.target, [6, 6.5, 7, 7.5, 8, 8.5, 9].map(x => [x, x.toFixed(1)]))}</label><label class="f"><span>İmtahan tarixi</span><input type="date" id="exam" value="${esc(s.exam)}" style="max-width:220px"></label><label class="f"><span>Gündə yeni söz</span>${sel('newWords', s.newWords, [5, 10, 15, 20, 30, 40].map(x => [x, x]))}</label><label class="f"><span>Səviyyən</span>${sel('lvl', S.level, [['', 'Bilmirəm'], ...['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(x => [x, x])])}</label><p><a href="#/level">Səviyyə testini keç</a></p></section>
  <section class="blk"><h2>Avtomatik qeydlər</h2><label class="tick"><input type="checkbox" id="auto" ${s.auto === false ? '' : 'checked'}> <span>Səhvlərimi, onların səbəbini və baxdığım sözləri qeyd dəftərinə özün yaz</span></label></section></div><div>
  <section class="blk"><h2>Offline</h2><p>Proqram, lüğət, bütün testlərin mətni və kartlar özü yüklənir. Səs və kitablar böyükdür, ona görə lazım olanı özün seç.</p><ul class="list" id="ofl"></ul><p id="om" class="mute" aria-live="polite"></p></section>
  <section class="blk"><h2>Görünüş və səs</h2><label class="f"><span>Tema</span>${sel('theme', s.theme, [['auto', 'Cihazın teması'], ['light', 'Açıq'], ['dark', 'Tünd']])}</label><label class="f"><span>Mətn ölçüsü</span>${sel('size', s.size, [15, 16, 17, 18, 20, 22, 24, 26].map(x => [x, `${x} px`]))}</label><label class="f"><span>Tələffüz</span>${sel('voice', s.voice, [['en-GB', 'Britaniya'], ['en-US', 'Amerika'], ['en-AU', 'Avstraliya']])}</label><label class="f"><span>Oxuma sürəti</span>${sel('rate', s.rate, [0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.5].map(x => [x, x === 1 ? '1x (imtahan tempi)' : `${x}x`]))}</label><button class="ghost small" id="vt">Səsi yoxla</button></section>
  <section class="blk"><h2>Ehtiyat nüsxə</h2><p>Bütün nəticələrini bir fayla yığır. Sonra həmin faylı istənilən cihazda bərpa edə bilərsən. Gemini açarı, səs yazıları və öz faylların nüsxəyə düşmür.</p><p class="row"><button id="ex">Nüsxəni yüklə</button><label class="btn ghost">Bərpa et<input type="file" id="im" accept=".json" hidden></label><button class="ghost" id="wipe">Nəticələri sil</button></p><p class="mute" id="ver"></p></section></div></div>`;
  ['target', 'exam', 'newWords', 'theme', 'size', 'voice', 'rate'].forEach(k => ($(`#${k}`).onchange = e => { s[k] = /target|newWords|size|rate/.test(k) ? +e.target.value : e.target.value; save(); theme(); }));
  const off = devices($('#cl', el));
  $('#auto').onchange = e => { s.auto = e.target.checked; save(); };
  $('#lvl').onchange = e => { S.level = e.target.value; S.plan = {}; save(); };
  const fill = async () => { const l = await ai.models(); $('#model').innerHTML = `<option value="">Avtomatik (tövsiyə olunur)</option>${l.map(m => `<option ${m === s.model ? 'selected' : ''}>${esc(m)}</option>`).join('')}`; };
  $('#model').onchange = e => { s.model = e.target.value; save(); };
  $('#eye').onclick = e => { const on = $('#key').type === 'password'; $('#key').type = $('#key2').type = on ? 'text' : 'password'; e.target.textContent = on ? 'Açarı gizlət' : 'Açarı göstər'; };
  $('#test').onclick = async e => {
    s.key = $('#key').value = ai.cleanKey($('#key').value);
    s.key2 = $('#key2').value = ai.cleanKey($('#key2').value);
    save();
    const m = $('#km'), say = t => { m.innerHTML = `<p class="mute">${esc(t)}</p>`; };
    if (!s.key && !s.key2) { say('Açar silindi'); return; }
    e.target.disabled = true;
    say('Yoxlanılır');
    const out = [];
    for (const [name, key] of [['Gemini', s.key], ['Ehtiyat', s.key2]]) {
      if (!key) continue;
      const k = ai.kind(key);
      if (name === 'Ehtiyat' && !/groq|router/.test(k)) { out.push('<p class="bad"><b>Ehtiyat açar.</b> Groq açarı gsk_, OpenRouter açarı sk-or- ilə başlayır.</p>'); continue; }
      try {
        const got = await ai.probe(key, say);
        out.push(`<p class="ok"><b>${name === 'Gemini' ? 'AI müəllim işləyir.' : 'Ehtiyat açar işləyir.'}</b> Cavab verən model: ${esc(got)}</p>`);
      } catch (x) {
        out.push(`<div class="trap"><p><b>${name === 'Gemini' ? 'Gemini' : 'Ehtiyat açar'}.</b> ${esc(k ? x.message : 'Bu mətn açara oxşamır. Gemini açarı AQ. və ya AIza ilə başlayır.')}</p>${x.link ? `<p><a class="btn small" href="${esc(x.link)}" target="_blank" rel="noopener">${x.code === 'verify' ? 'Layihəni təsdiqlə' : 'AI Studio-nu aç'}</a></p>` : ''}${x.raw ? `<details><summary>Serverin cavabı</summary><p class="en">${esc(x.raw)}</p></details>` : ''}</div>`);
      }
    }
    m.innerHTML = out.join('');
    fill().catch(() => 0);
    e.target.disabled = false;
  };
  $('#vt').onclick = () => { hush(); speak('This is the voice you will hear in the speaking test.'); };
  self.caches?.keys().then(k => { const v = k.find(x => x.startsWith('core-')); if (v && $('#ver')) $('#ver').textContent = `Versiya ${v.slice(5)}`; }).catch(() => 0);
  offline($('#ofl'), $('#om')).catch(() => ($('#om').textContent = 'Siyahı yüklənmədi. İnterneti yoxla.'));
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([backup()], { type: 'application/json' })); a.download = `band75-${day()}.json`; a.click(); };
  $('#im').onchange = async e => { const f = e.target.files[0]; if (!f || !await ask('Bu cihazdakı nəticələr fayldakılarla əvəz olunacaq.', 'Bərpa et')) return; try { restore(await f.text()); theme(); refresh(); toast('Nüsxə bərpa olundu'); } catch (x) { toast(x instanceof SyntaxError ? 'Fayl oxunmadı.' : x.message); } };
  $('#wipe').onclick = async () => { if (await ask(`Bütün ballar, kartlar, qeydlər və esselər silinsin?${cloud.linked() ? ' Qoşulmuş digər cihazlarda da silinəcək.' : ''} Bunu geri qaytarmaq olmur.`, 'Hamısını sil')) { wipe(); theme(); refresh(); toast('Silindi'); } };
  return off;
}

/* one progress on the computer, the phone and the tablet */
function devices(box) {
  const NEW = 'https://github.com/settings/tokens/new?scopes=gist&description=Band%207.5';
  let qr = false;
  const clock = at => { const d = new Date(at), t = x => String(x).padStart(2, '0'); return `${t(d.getDate())}.${t(d.getMonth() + 1)}, saat ${t(d.getHours())}:${t(d.getMinutes())}`; };
  async function paint() {
    if (!box.isConnected) return;
    const { state, msg, at } = cloud.info;
    if (!cloud.linked()) {
      box.innerHTML = `<h2>Bütün cihazlarda eyni hesab</h2><p>Ballar, səhvlər, sözlər, esselər və yarımçıq testlər kompüterdə, telefonda və planşetdə eyni olur.</p>
        <ol class="steps"><li>İşlədiyin kompüterdə <a href="${NEW}" target="_blank" rel="noopener">GitHub-da kod yarat</a>. "Expiration" yerində <b>No expiration</b> seç, aşağıdakı yaşıl <b>Generate token</b> düyməsini bas.</li><li>Çıxan kodu (ghp_ ilə başlayır) kopyala, bura yapışdır və "Qoş" bas.</li><li>Burada QR kod çıxacaq. Telefonun və planşetin kamerası ilə onu skan et, vəssalam.</li></ol>
        <label class="f"><span>GitHub kodu</span><input type="password" id="gt" autocomplete="off" spellcheck="false" placeholder="ghp_"></label><p class="row"><button id="gj">Qoş</button></p><div id="gm" aria-live="polite"></div><p class="mute">Nəticələr sənin öz GitHub hesabında, gizli və şifrələnmiş faylda saxlanılır. Kodu heç kimə göndərmə.</p>`;
      $('#gj', box).onclick = async e => {
        const m = $('#gm', box), v = $('#gt', box).value;
        e.target.disabled = true;
        m.innerHTML = '<p class="mute">Qoşulur</p>';
        try { const how = await cloud.join(v); theme(); toast(how === 'new' ? 'Qoşuldu. İndi telefonla QR kodu skan et' : 'Qoşuldu, nəticələr birləşdi'); if (how === 'new') { qr = true; paint(); } else refresh(); } catch (x) { m.innerHTML = `<p class="bad">${esc(x.message)}</p>`; e.target.disabled = false; }
      };
      return;
    }
    box.innerHTML = `<h2>Bütün cihazlarda eyni hesab</h2><p class="${state === 'bad' ? 'bad' : 'ok'}"><b>${state === 'bad' ? 'Yenilənmədi.' : 'Bu cihaz qoşulub.'}</b> ${esc(msg || (state === 'work' ? 'Yenilənir' : `Son yenilənmə: ${clock(at)}`))}</p>
      <div id="qr">${qr ? '' : '<p>Telefon və ya planşet əlavə etmək üçün QR kodu aç və kamera ilə skan et.</p>'}</div>
      <p class="row"><button id="gq">${qr ? 'QR kodu gizlət' : 'QR kodu göstər'}</button><button class="ghost" id="gn">İndi yenilə</button><button class="link" id="gx">Bu cihazı ayır</button></p><p class="mute">Yazdıqların bir neçə dəqiqədən bir və səhifəni bağlayanda özü göndərilir. Səs yazıları və öz faylların yalnız həmin cihazda qalır.</p>`;
    if (qr) {
      const { qrcode } = await import('../qrcode.js'), q = qrcode(0, 'M');
      q.addData(cloud.pairUrl());
      q.make();
      const host = $('#qr', box);
      if (host) host.innerHTML = `<div class="qr">${q.createSvgTag({ cellSize: 5, margin: 20, scalable: true })}</div><p>Telefonun kamerasını tut və çıxan linkə bas. <b>Bu şəkli heç kimə göndərmə:</b> içində sənin kodun var.</p>`;
    }
    $('#gq', box).onclick = () => { qr = !qr; paint(); };
    $('#gn', box).onclick = () => cloud.sync(() => { theme(); refresh(); });
    $('#gx', box).onclick = async () => { if (await ask('Bu cihaz ayrılsın? Nəticələr burada qalacaq, amma digər cihazlarla yenilənməyəcək.', 'Ayır')) { await cloud.part(); paint(); } };
  }
  const drop = cloud.onChange(() => { if (cloud.linked() || !$('#gt', box)?.value) paint(); });
  paint();
  return drop;
}
