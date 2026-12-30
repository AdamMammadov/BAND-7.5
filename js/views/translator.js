import { $, $$, esc, debounce, toast, icon } from '../util.js';
import { S, save, addCard } from '../store.js';
import { translate } from '../translate.js';
import { search, entryHtml } from '../dict.js';
import { speak, hush } from '../speech.js';

export default function (el) {
  const d = (S.draft.tr ||= { text: '', to: 'az' });
  let run = 0;
  el.innerHTML = `<header class="top"><h1>Tərcümə</h1><p>Yazdıqca tərcümə olunur. Offline olanda lüğətdən sözbəsöz çevirir, online olanda cümləni bütöv tərcümə edir.</p></header>
  <p class="row"><b id="a"></b><button class="ghost small" id="sw">${icon('swap')}Dəyiş</button><b id="b"></b></p>
  <div class="tr2"><div><textarea id="t" class="en" aria-label="Mətn" placeholder="Mətni yaz və ya yapışdır">${esc(d.text)}</textarea><p class="row" style="margin-top:8px"><button class="ghost small" id="s1">${icon('sound')}Oxut</button><button class="link" id="cl">Təmizlə</button></p></div>
  <div><div class="out" id="o" aria-live="polite"></div><p class="row" style="margin-top:8px"><button class="ghost small" id="cp">Kopyala</button><button class="ghost small" id="s2">${icon('sound')}Oxut</button><span class="mute" id="by"></span></p></div></div><div id="w" style="margin-top:22px"></div>`;
  const t = $('#t'), o = $('#o');
  const go = async () => {
    const me = ++run, x = t.value.trim();
    if (!x) { o.textContent = ''; $('#by').textContent = ''; $('#w').innerHTML = ''; return; }
    $('#by').textContent = 'tərcümə olunur';
    const from = d.to === 'az' ? 'en' : 'az', r = await translate(x.slice(0, 4000), from, d.to);
    if (me !== run || !el.isConnected) return;
    o.textContent = r.t;
    $('#by').textContent = r.by;
    if (x.split(/\s+/).length > 3) { $('#w').innerHTML = ''; return; }
    const hits = await search(x, 6);
    if (me !== run) return;
    $('#w').innerHTML = hits.length ? `<h2>Lüğətdən</h2><ul class="list">${hits.map((e, i) => `<li class="item entry" style="align-items:flex-start"><span class="t">${entryHtml(e)}</span><button class="ghost small" data-i="${i}">Kartlara əlavə et</button></li>`).join('')}</ul>` : '';
    $$('[data-i]', el).forEach(b => (b.onclick = () => { const e = hits[b.dataset.i]; toast(addCard(e.w, e.az, e.ex) ? 'Əlavə olundu' : 'Artıq kartlardadır'); }));
  };
  const lang = () => { const n = { az: 'Azərbaycanca', en: 'İngiliscə' }; $('#a').textContent = n[d.to === 'az' ? 'en' : 'az']; $('#b').textContent = n[d.to]; o.classList.toggle('en', d.to === 'en'); $('#s1').hidden = d.to !== 'az'; $('#s2').hidden = d.to !== 'en'; };
  const soon = debounce(go, 500);
  t.oninput = () => { d.text = t.value; save(); soon(); };
  $('#sw').onclick = () => { d.to = d.to === 'az' ? 'en' : 'az'; if (o.textContent) t.value = d.text = o.textContent; save(); lang(); go(); };
  $('#cl').onclick = () => { t.value = d.text = ''; save(); go(); t.focus(); };
  $('#cp').onclick = () => navigator.clipboard.writeText(o.textContent).then(() => toast('Kopyalandı'), () => toast('Kopyalamaq alınmadı'));
  $('#s1').onclick = () => { hush(); speak(t.value); };
  $('#s2').onclick = () => { hush(); speak(o.textContent); };
  lang();
  go();
  return hush;
}
