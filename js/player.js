import { $, $$, esc, mmss } from './util.js';
import { speak, hush } from './speech.js';
import { S } from './store.js';
import OLD from './old-audio.js';

/* recordings of the first version are too fast: they play slower until a new one takes their place */
const rate = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'playbackRate');
export function sound(src) {
  const a = new Audio(src);
  if (!OLD.includes(src.slice(6, -4))) return a;
  let v = 1;
  Object.defineProperty(a, 'playbackRate', { get: () => v, set: x => { v = x; rate.set.call(a, x * 0.78); } });
  a.defaultPlaybackRate = 0.78;
  a.playbackRate = 1;
  return a;
}

export function player(host, src, { exam, onEnd, onTime } = {}) {
  const a = sound(src);
  a.preload = 'auto';
  host.innerHTML = exam
    ? `<div class="player"><button class="pp">Səsi başlat</button><span class="tm">Səs bir dəfə gedir, dayandırmaq olmur</span><label class="row">Səs <input type="range" class="vol" min="0" max="1" step=".05" value="1" aria-label="Səs səviyyəsi"></label></div>`
    : `<div class="player"><button class="pp">Oxut</button><button class="gp" hidden>Fasiləni keç</button><button class="bk" aria-label="5 saniyə geri">-5 s</button><input type="range" class="sk" min="0" max="1" step="any" value="0" aria-label="Yer"><span class="tm">0:00</span><select class="sp" aria-label="Sürət">${[0.6, 0.75, 0.85, 1, 1.15, 1.25].map(v => `<option value="${v}" ${v === 1 ? 'selected' : ''}>${v}x</option>`).join('')}</select></div>`;
  const pp = $('.pp', host), sk = $('.sk', host), tm = $('.tm', host);
  let stopAt = 0, gaps = [];
  const gap = () => gaps.find(([x, y]) => a.currentTime >= x && a.currentTime < y - 2);
  if ($('.gp', host)) $('.gp', host).onclick = () => { const g = gap(); if (g) a.currentTime = g[1] - 0.6; };
  pp.onclick = () => { stopAt = 0; a.paused ? a.play().catch(fail) : exam || a.pause(); };
  const fail = () => { tm.textContent = 'Səs yüklənmədi. İnterneti yoxla və ya Ayarlardan offline üçün yüklə.'; };
  a.onerror = fail;
  a.onplay = () => { pp.textContent = exam ? 'Səslənir' : 'Dayandır'; if (exam) pp.disabled = true; };
  a.onpause = () => { if (!exam) pp.textContent = 'Oxut'; };
  a.onended = () => { if (exam) { pp.textContent = 'Bitdi'; tm.textContent = ''; } onEnd?.(); };
  a.ontimeupdate = () => {
    if (stopAt && a.currentTime >= stopAt) { a.pause(); stopAt = 0; }
    tm.textContent = `${mmss(a.currentTime)}${a.duration ? ` / ${mmss(a.duration)}` : ''}`;
    if (sk && a.duration && document.activeElement !== sk) sk.value = a.currentTime / a.duration;
    if (gaps.length) $('.gp', host)?.toggleAttribute('hidden', !gap());
    onTime?.(a.currentTime);
  };
  if (sk) sk.oninput = () => { if (a.duration) a.currentTime = sk.value * a.duration; };
  if ($('.bk', host)) $('.bk', host).onclick = () => (a.currentTime = Math.max(0, a.currentTime - 5));
  if ($('.sp', host)) $('.sp', host).onchange = e => (a.playbackRate = +e.target.value);
  if ($('.vol', host)) $('.vol', host).oninput = e => (a.volume = +e.target.value);
  return { audio: a, gaps: t => { gaps = t.slice(1).map((x, i) => [t[i][1], x[0]]).filter(([x, y]) => y - x > 8); }, stop: () => { a.pause(); a.removeAttribute('src'); }, seg: (from, to) => { a.currentTime = Math.max(0, from - 0.15); stopAt = to + 0.25; a.play().catch(fail); } };
}

export function reader(host, part, ls, { exam, onLine, onEnd } = {}) {
  let i = 0, on = false, run = 0;
  host.innerHTML = `<div class="player"><button class="pp">${exam ? 'Səsi başlat' : 'Oxut'}</button>${exam ? '' : '<button class="bk">Əvvəlki sətir</button>'}<span class="tm">Cihazın səsi ilə oxunur</span></div>`;
  const pp = $('.pp', host);
  const go = async () => {
    const me = ++run;
    on = true;
    pp.textContent = exam ? 'Səslənir' : 'Dayandır';
    pp.disabled = !!exam;
    while (on && me === run && i < ls.length) { onLine?.(i); await speak(ls[i].t, { sex: part.voices?.[ls[i].who], rate: S.set.rate }); if (on && me === run) i++; }
    if (me !== run) return;
    on = false;
    pp.textContent = exam ? 'Bitdi' : 'Oxut';
    if (i >= ls.length) { i = 0; onEnd?.(); }
  };
  const halt = () => { on = false; run++; hush(); pp.textContent = 'Oxut'; };
  pp.onclick = () => (on ? halt() : go());
  if ($('.bk', host)) $('.bk', host).onclick = () => { halt(); i = Math.max(0, i - 1); go(); };
  return { stop: halt, seg: k => { halt(); i = k; go(); } };
}
