import { $, esc } from '../util.js';
import { track, mark } from '../store.js';
import { byId, lines, lineTimes } from '../tests.js';
import { player } from '../player.js';
import { clean } from '../quiz.js';

export default async function (el, [id]) {
  const T = await byId(id);
  const items = [];
  for (let k = 0; k < T.parts.length; k++) {
    const t = await lineTimes(`${id}-${k + 1}`);
    lines(T.parts[k]).forEach((l, i) => { const n = l.t.split(' ').length; if (l.who !== 'N' && n >= 4 && n <= 26) items.push({ k, t: l.t, at: t[i] }); });
  }
  let i = 0, pl, pk = -1;
  el.innerHTML = `<header class="top"><h1>Diktə: ${esc(T.title)}</h1><p>Eşitdiyin cümləni yaz. Durğu işarələri və böyük hərf sayılmır.</p></header><div id="pl"></div><p class="row"><button id="again">Cümləni oxut</button><span class="mute" id="pos"></span></p><textarea id="d" rows="3" class="en" spellcheck="false" autocapitalize="off" aria-label="Eşitdiyin cümlə"></textarea><p class="row" style="margin-top:12px"><button id="chk">Yoxla</button><button id="nxt" class="ghost">Növbəti</button></p><div id="out"></div>`;
  const play = () => {
    const x = items[i];
    if (pk !== x.k) { pl?.stop(); pl = player($('#pl', el), `audio/${id}-${x.k + 1}.mp3`); pk = x.k; }
    const go = () => pl.seg(x.at[0], x.at[1]);
    pl.audio.readyState ? go() : pl.audio.addEventListener('loadedmetadata', go, { once: true });
  };
  const show = () => { $('#d').value = ''; $('#out').innerHTML = ''; $('#pos').textContent = `${i + 1} / ${items.length}`; $('#chk').disabled = false; };
  const diff = (a, b) => {
    const x = a.split(' '), y = b.split(' ').filter(Boolean), m = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0));
    const eq = (p, q) => clean(p.replace(/[^\w'’-]/g, '')) === clean(q.replace(/[^\w'’-]/g, ''));
    for (let p = x.length - 1; p >= 0; p--) for (let q = y.length - 1; q >= 0; q--) m[p][q] = eq(x[p], y[q]) ? 1 + m[p + 1][q + 1] : Math.max(m[p + 1][q], m[p][q + 1]);
    let p = 0, q = 0;
    const out = [];
    while (p < x.length) {
      if (q < y.length && eq(x[p], y[q])) { out.push(esc(x[p])); p++; q++; }
      else if (q < y.length && m[p][q + 1] >= m[p + 1][q]) out.push(`<del>${esc(y[q++])}</del>`);
      else out.push(`<ins>${esc(x[p++])}</ins>`);
    }
    while (q < y.length) out.push(`<del>${esc(y[q++])}</del>`);
    return { html: out.join(' '), p: m[0][0] / x.length };
  };
  $('#again').onclick = play;
  $('#chk').onclick = () => {
    const r = diff(items[i].t, $('#d').value.trim());
    $('#out').innerHTML = `<h3 style="margin-top:20px">${Math.round(r.p * 100)}% düzgün</h3><p class="en fix" style="font-size:19px">${r.html}</p><p class="mute">Mavi: buraxdığın və ya səhv eşitdiyin söz. Qırmızı: artıq və ya səhv yazdığın.</p>`;
    mark('dictation', r.p >= 0.85 ? 1 : 0);
    track('listening', 0.2);
    $('#chk').disabled = true;
  };
  $('#nxt').onclick = () => { i = (i + 1) % items.length; show(); play(); };
  $('#d').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#chk').disabled ? $('#nxt').click() : $('#chk').click(); } };
  show();
  return () => pl?.stop();
}
