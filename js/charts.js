import { esc } from './util.js';
import { maps as drawn, plan } from './maps.js';

const C = i => `var(--s${i + 1})`;
const legend = n => n.length < 2 ? '' : `<div class="legend">${n.map((x, i) => `<span><i style="background:${C(i)}"></i>${esc(x)}</span>`).join('')}</div>`;
const num = v => (Math.abs(v) >= 1000 ? (+v.toFixed(2)).toLocaleString('en-GB') : String(+v.toFixed(2)));
const edge = (max, unit) => Math.max(34, num(max).length * 8.2 + (unit === '%' ? 26 : 14));
const unitOf = d => (d.unit && d.unit !== '%' ? `<p class="unit en">${esc(/^[a-z]{3}/.test(d.unit) ? d.unit[0].toUpperCase() + d.unit.slice(1) : d.unit)}</p>` : '');
const nice = m => { const s = 10 ** Math.floor(Math.log10(m)); return [0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10].map(k => k * s).find(k => k * 5 >= m) || s * 10; };

function tableOf(d) {
  const k = Object.keys(d.series);
  return `<details><summary>Cədvəl kimi bax</summary><div class="scroll"><table class="data en"><tr><th></th>${k.map(x => `<th>${esc(x)}</th>`).join('')}</tr>${d.x.map((x, i) => `<tr><th>${esc(x)}</th>${k.map(s => `<td>${num(d.series[s][i])}</td>`).join('')}</tr>`).join('')}</table></div></details>`;
}
function axes(max, step, W, H, L, B, unit) {
  let s = '';
  for (let v = 0; v <= max + 1e-9; v += step) {
    const y = H - B - v / max * (H - B - 14);
    s += `<line x1="${L}" x2="${W}" y1="${y}" y2="${y}" class="grid"/><text x="${L - 8}" y="${y + 4}" text-anchor="end">${num(v)}${unit === '%' ? '%' : ''}</text>`;
  }
  return s;
}
function line(d) {
  const W = 460, H = 290, B = 30, R = 24, names = Object.keys(d.series);
  const top = Math.max(...Object.values(d.series).flat()), step = nice(top), max = Math.ceil(top / step) * step, L = edge(max, d.unit);
  const X = i => L + 10 + i * (W - L - R - 10) / (d.x.length - 1), Y = v => H - B - v / max * (H - B - 14);
  return `${legend(names)}${unitOf(d)}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line graph">${axes(max, step, W, H, L, B, d.unit)}
    ${d.x.map((x, i) => `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${x}</text>`).join('')}
    ${names.map((n, k) => `<polyline points="${d.series[n].map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="${C(k)}" stroke-width="2.5" stroke-linejoin="round"/>${d.series[n].map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" fill="${C(k)}" class="dot"/>`).join('')}`).join('')}
    ${d.x.map((x, i) => { const w = (W - L - R) / (d.x.length - 1); return `<rect class="hit" x="${X(i) - w / 2}" y="0" width="${w}" height="${H - B}" data-tip="${esc(`${x}: ${names.map(n => `${n} ${d.series[n][i]}${d.unit === '%' ? '%' : ''}`).join(', ')}`)}"/>`; }).join('')}</svg>${tableOf(d)}`;
}
const split = (t, max) => String(t).split(' ').reduce((a, w) => (a.length && (a.at(-1) + ' ' + w).length <= Math.max(max, 4) ? (a[a.length - 1] += ' ' + w) : a.push(w), a), []);
function bar(d) {
  const W = 460, names = Object.keys(d.series);
  const top = Math.max(...Object.values(d.series).flat()), step = nice(top), max = Math.ceil(top / step) * step, L = edge(max, d.unit);
  const g = (W - L) / d.x.length, bw = Math.min(34, (g - 10) / names.length), lab = d.x.map(x => split(x, Math.floor(g / 7.2))), rows = Math.max(...lab.map(x => x.length)), B = 16 + rows * 15, H = 275 + rows * 15, small = bw < 22, Y = v => H - B - v / max * (H - B - 14);
  return `${legend(names)}${unitOf(d)}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">${axes(max, step, W, H, L, B, d.unit)}
    ${d.x.map((x, i) => { const x0 = L + g * i + (g - bw * names.length) / 2; return names.map((n, k) => { const v = d.series[n][i], y = Y(v), h = H - B - y; return `<path d="M${x0 + k * bw + 1} ${H - B}v${-(h - 4)}q0-4 4-4h${bw - 10}q4 0 4 4v${h - 4}z" fill="${C(k)}" data-tip="${esc(`${x}, ${n}: ${v} ${d.unit}`)}"/><text x="${x0 + k * bw + bw / 2}" y="${y - 5}" text-anchor="middle"${small ? ' class="tiny"' : ''}>${num(v)}</text>`; }).join('') + lab[i].map((t, j) => `<text x="${L + g * i + g / 2}" y="${H - B + 17 + j * 15}" text-anchor="middle"${lab.flat().some(q => q.length * 7.4 > g) ? ' class="tiny"' : ''}>${esc(t)}</text>`).join(''); }).join('')}</svg>${tableOf(d)}`;
}
function pie(d) {
  const names = Object.keys(d.series);
  const one = n => {
    let a = -Math.PI / 2;
    const s = d.series[n], sum = s.reduce((x, y) => x + y, 0);
    return `<figure><svg viewBox="0 0 220 220" role="img" aria-label="Pie chart ${esc(n)}">${s.map((v, i) => {
      const b = a + v / sum * 2 * Math.PI, m = (a + b) / 2, p = (r, t) => `${110 + r * Math.cos(t)} ${110 + r * Math.sin(t)}`;
      const out = `<path d="M110 110L${p(100, a)}A100 100 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(100, b)}Z" fill="${C(i)}" class="slice" data-tip="${esc(`${d.x[i]}: ${v}%`)}"/><text x="${110 + 72 * Math.cos(m)}" y="${115 + 72 * Math.sin(m)}" text-anchor="middle" class="on">${v / sum < 0.045 ? '' : `${v}%`}</text>`;
      a = b;
      return out;
    }).join('')}</svg><figcaption class="en">${esc(n)}</figcaption></figure>`;
  };
  return `${legend(d.x)}<div class="pies">${names.map(one).join('')}</div>${tableOf(d)}`;
}
const table = d => `<div class="scroll"><table class="data en"><tr>${d.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${d.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
const process = d => `<ol class="process en">${d.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${d.loop ? '<p class="en loop">The last stage leads back to the first one.</p>' : ''}`;

const tree = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--map-green)"/>`;
const block = (x, y, w, h, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" class="block"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle">${t}</text>`;
export const maps = {
  ...drawn,
  seaton: () => {
    const base = `<rect width="300" height="260" class="land"/><path d="M0 0h300v44q-80 16-150 4T0 50z" class="water"/><text x="150" y="26" text-anchor="middle">Sea</text><path d="M0 172h300" class="road"/><path d="M150 172v88" class="road"/>`;
    const a = `${base}${block(118, 58, 64, 30, 'Harbour')}${block(14, 108, 92, 34, 'Fish market')}${block(20, 196, 60, 34, 'School')}${block(200, 108, 80, 40, 'Farmland')}${[205, 225, 245, 265, 215, 235, 255].map((x, i) => tree(x, i < 4 ? 206 : 228)).join('')}<text x="236" y="252" text-anchor="middle">Woods</text>`;
    const b = `${base}<path d="M104 172v-92" class="road"/>${block(112, 58, 76, 30, 'Marina')}${block(6, 108, 88, 34, 'Restaurants')}${block(20, 196, 60, 34, 'School')}${block(200, 62, 84, 34, 'Hotel')}${block(200, 108, 84, 40, 'Car park')}${block(200, 190, 84, 26, 'Housing')}${tree(215, 236)}${tree(240, 238)}${tree(265, 236)}`;
    return `<div class="pies two-maps">${[['1980', a], ['Today', b]].map(([t, s]) => `<figure><svg viewBox="0 0 300 260" class="map" role="img" aria-label="Map of Seaton, ${t}">${s}</svg><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
  },
  park: () => {
    const L = (l, x, y) => `<rect x="${x - 17}" y="${y - 15}" width="34" height="30" rx="2" class="block"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="big">${l}</text>`;
    return `<svg viewBox="0 0 520 414" class="map" role="img" aria-label="Map of Fenwick Nature Park">
      <rect width="520" height="414" class="land"/>
      <path d="M260 376V318M260 318C150 316 128 250 132 190S180 84 262 80s132 46 130 112-24 124-132 126" class="path"/>
      <ellipse cx="261" cy="198" rx="92" ry="84" class="water"/><text x="261" y="203" text-anchor="middle" class="big">Lake</text>
      ${[[40, 40], [66, 32], [92, 44], [52, 66], [80, 72], [30, 90], [108, 70], [58, 98]].map(([x, y]) => tree(x, y, 13)).join('')}<text x="70" y="132" text-anchor="middle">Wood</text>
      <rect x="346" y="336" width="78" height="44" class="park"/><text x="385" y="363" text-anchor="middle">Car park</text>
      <path d="M232 384h56" class="gate"/><text x="260" y="406" text-anchor="middle">Main entrance</text>
      <path d="M470 6h30" class="gate"/><text x="448" y="14" text-anchor="middle">Gate</text>
      ${L('A', 206, 344)}${L('B', 150, 200)}${L('C', 40, 220)}${L('D', 168, 62)}${L('E', 478, 46)}${L('F', 372, 200)}${L('G', 480, 210)}${L('H', 480, 358)}</svg>`;
  }
};
const twoMaps = d => (d.maps ? `<div class="pies two-maps">${d.maps.map(m => `<figure><svg viewBox="0 0 300 260" class="map small-t" role="img" aria-label="Map, ${esc(m.t)}"><rect width="300" height="260" class="land"/>${plan(m.items)}</svg><figcaption class="en">${esc(m.t)}</figcaption></figure>`).join('')}</div>` : maps[d.map]());
const KIND = { line, bar, pie, table, process, map: twoMaps };
export const chart = t => (t.kind === 'mixed' ? t.data.map(x => `<figure class="mix"><figcaption class="en">${esc(x.title)}</figcaption>${chart(x)}</figure>`).join('') : `<div class="viz">${KIND[t.kind](t.data)}</div>`);

export function trend(points, target) {
  if (points.length < 2) return '';
  const W = 460, H = 180, L = 34, B = 22, lo = 4, hi = 9;
  const X = i => L + 8 + i * (W - L - 24) / (points.length - 1), Y = v => 8 + (hi - Math.max(lo, v)) / (hi - lo) * (H - B - 8);
  return `<div class="viz"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bal dinamikası">${[4, 5, 6, 7, 8, 9].map(v => `<line x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${L - 10}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
    <line x1="${L}" x2="${W}" y1="${Y(target)}" y2="${Y(target)}" stroke="var(--red)" stroke-width="1.5"/><text x="${W - 4}" y="${Y(target) - 6}" text-anchor="end">Hədəf ${target}</text>
    <polyline points="${points.map((p, i) => `${X(i)},${Y(p.band)}`).join(' ')}" fill="none" stroke="var(--s1)" stroke-width="2"/>${points.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.band)}" r="5" fill="var(--s1)" class="dot" data-tip="${esc(`${p.date}: ${p.band}`)}"/>`).join('')}</svg></div>`;
}

const tip = document.createElement('div');
tip.id = 'tip';
document.body.append(tip);
document.addEventListener('pointermove', e => {
  const t = e.target.closest?.('[data-tip]');
  tip.style.display = t ? 'block' : 'none';
  if (!t) return;
  tip.textContent = t.dataset.tip;
  tip.style.left = Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 12) + 'px';
  tip.style.top = Math.max(4, e.clientY - tip.offsetHeight - 10) + 'px';
});
