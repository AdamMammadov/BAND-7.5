/* drawings for map and diagram questions; letters are placed where the recording says they are */
const B = (x, y, w, h, t = '', c = 'block') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" class="${c}"/>${t ? T(x + w / 2, y + h / 2 + 5, t) : ''}`;
const T = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const L = (l, x, y, w = 38, h = 32) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="2" class="block"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="big">${l}</text>`;
const O = (l, x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" class="block"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="big">${l}</text>`;
const tree = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" class="tree"/>`;
const P = (d, c = 'path') => `<path d="${d}" class="${c}"/>`;
const svg = (label, s, h = 414) => `<svg viewBox="0 0 520 ${h}" class="map" role="img" aria-label="${label}"><rect width="520" height="${h}" class="land"/>${s}</svg>`;

export const maps = {
  castle: () => svg('Plan of a castle', `
    ${P('M0 0H52Q38 120 56 210T44 414H0z', 'water')}${T(24, 214, 'River')}
    ${B(150, 46, 270, 296, '', 'court')}${P('M150 46H420V342H310M258 342H150V212M150 176V46', 'wall')}
    ${P('M258 342H310', 'gate')}${T(284, 368, 'Main gate')}${T(162, 199, 'Small door', 'start')}
    ${O('A', 150, 46)}${L('B', 285, 66, 120, 34)}${O('C', 420, 46)}
    ${B(352, 268, 66, 46, 'Tickets')}${L('D', 392, 172, 50, 56)}${L('E', 180, 122, 52, 54)}${L('F', 180, 300, 52, 60)}
    <circle cx="285" cy="200" r="17" class="water"/>${T(285, 237, 'Well')}
    ${L('G', 470, 196)}${L('H', 96, 196)}`, 384),
  harbour: () => svg('Map of a harbour', `
    ${P('M0 300H520V414H0z', 'water')}${T(300, 395, 'Sea')}
    ${P('M0 60H520', 'road')}${P('M260 60V300', 'road')}${T(410, 50, 'Main Street')}${T(281, 150, 'Rope Lane', 'start')}
    ${P('M0 300H520', 'wall')}${T(150, 292, 'Quay')}
    ${B(18, 8, 92, 34, 'Station')}${L('A', 60, 250)}${L('B', 212, 98)}${L('C', 308, 98)}${L('D', 200, 185, 56, 44)}
    ${B(356, 244, 112, 46, 'Fish market')}${L('E', 412, 205, 90, 38)}${L('F', 312, 270)}
    ${B(446, 300, 14, 70, '', 'court')}${O('G', 453, 386, 20)}
    <ellipse cx="96" cy="362" rx="58" ry="32" class="land"/>${T(96, 336, '')}<text x="96" y="368" text-anchor="middle" class="big">H</text>`),
  festival: () => svg('Map of a festival site', `
    ${P('M130 414V40', 'road')}${P('M130 300H500', 'road')}${P('M455 300V100', 'path')}
    <ellipse cx="292" cy="200" rx="98" ry="58" class="water"/>${T(240, 240, 'Lake')}
    <ellipse cx="292" cy="200" rx="26" ry="18" class="land"/><text x="292" y="206" text-anchor="middle" class="big">E</text>
    ${B(404, 34, 98, 56, 'Main stage')}${tree(34, 40)}${tree(64, 62)}${tree(92, 36)}${tree(40, 92)}${tree(76, 104)}${tree(100, 84)}
    ${L('A', 84, 165)}${L('B', 180, 66)}${L('C', 292, 116)}${L('D', 418, 200)}${L('F', 176, 366)}${L('G', 84, 366)}${L('H', 486, 350)}
    ${P('M108 402H152', 'gate')}${T(166, 408, 'Gate', 'start')}${P('M352 78V40M344 52L352 38L360 52', 'wall thin')}${T(352, 98, 'North')}`),
  museum: () => svg('Floor plan of a museum', `
    ${tree(180, 26)}${tree(214, 20)}${tree(322, 22)}${tree(356, 28)}<text x="268" y="32" text-anchor="middle" class="big">A</text>
    ${B(40, 56, 440, 318, '', 'court')}${P('M232 56V170M304 56V170M232 236V374M304 236V374M40 170H232M40 236H232M304 170H480M304 236H480', 'wall thin')}
    ${P('M40 56H238M298 56H480V374H304M232 374H40V56', 'wall')}
    ${P('M238 56H298', 'gate')}${T(268, 76, 'Glass')}${T(268, 92, 'doors')}${T(268, 340, 'Entrance')}${T(268, 356, 'hall')}${P('M240 374H296', 'gate')}${T(268, 398, 'Entrance')}
    <text x="136" y="120" text-anchor="middle" class="big">B</text>${L('C', 62, 203, 40, 58)}
    ${P('M394 56V170', 'wall thin')}<text x="348" y="120" text-anchor="middle" class="big">D</text>${T(436, 118, 'Lifts')}
    ${O('E', 452, 203, 27)}${P('M304 300H480', 'wall thin')}<text x="392" y="275" text-anchor="middle" class="big">F</text>${T(392, 343, 'Shop')}
    ${P('M40 312H232', 'wall thin')}<text x="136" y="281" text-anchor="middle" class="big">H</text><text x="136" y="350" text-anchor="middle" class="big">G</text>`),
  town: () => svg('Map of a town centre', `
    ${P('M0 356Q130 336 260 352T520 346V414H0z', 'water')}${T(110, 390, 'River')}
    ${P('M260 414V76', 'road')}${P('M22 206H498', 'road')}${T(282, 398, 'Bridge', 'start')}
    ${T(272, 312, 'High Street', 'start')}${T(120, 196, 'Station Road')}
    ${B(224, 30, 72, 46, 'Church')}${B(232, 178, 56, 56, '', 'park')}<text x="260" y="213" text-anchor="middle" class="big">E</text>
    ${L('A', 132, 56)}${L('B', 382, 40)}${L('C', 214, 128)}${L('D', 34, 240)}${L('F', 484, 240)}${L('G', 214, 300)}${L('H', 382, 322)}
    ${tree(330, 110)}${tree(356, 122)}${tree(334, 138)}`),
  camp: () => svg('Map of a campsite', `
    ${P('M40 0Q74 90 48 190T62 414H30Q18 300 24 190T12 0z', 'water')}${T(82, 400, 'Stream', 'start')}
    ${P('M260 384V60M260 252H86', 'path')}${P('M236 384h48', 'gate')}${T(260, 406, 'Gate')}
    ${[[118, 92], [146, 100], [174, 92], [202, 100]].map(([x, y]) => tree(x, y)).join('')}${T(160, 128, 'Trees')}
    <ellipse cx="368" cy="122" rx="48" ry="28" class="water"/>${T(368, 127, 'Pond')}
    ${L('A', 146, 44, 80, 36)}${L('B', 440, 48, 70, 36)}${L('C', 210, 168)}${L('D', 310, 172)}${L('E', 106, 226)}${L('F', 490, 206)}${L('G', 126, 346, 70, 40)}${L('H', 312, 330)}`),
  campus: () => svg('Map of a university campus', `
    ${P('M40 414V352H440V20', 'road')}${P('M18 398h44', 'gate')}${T(74, 402, 'Main gate', 'start')}
    ${B(164, 120, 190, 130, 'Lawn', 'green')}
    ${L('A', 44, 40)}${L('B', 258, 66, 90, 38)}${L('C', 482, 36)}${L('D', 112, 180, 40, 80)}<circle cx="112" cy="156" r="7" class="clock"/><path d="M112 152v4h3" class="hand"/>${L('E', 486, 186)}${L('F', 88, 312)}${L('G', 258, 302, 60, 34)}${L('H', 482, 366)}`),
  garden: () => svg('Map of a public garden', `
    ${B(14, 14, 492, 386, '', 'green')}${P('M260 200H506M260 200V60M260 200V340M260 200H70', 'path')}
    <circle cx="260" cy="200" r="28" class="water"/>${T(260, 205, 'Fountain')}${P('M506 176v48', 'gate')}${T(494, 244, 'Entrance', 'end')}
    ${L('A', 52, 46)}${L('B', 260, 46)}${L('C', 468, 46)}${L('D', 46, 200)}${L('E', 440, 150)}${L('F', 52, 366)}<ellipse cx="260" cy="362" rx="44" ry="24" class="water"/><text x="260" y="368" text-anchor="middle" class="big">G</text>${L('H', 468, 366)}
    ${[[130, 90], [156, 110], [120, 300], [360, 300], [386, 320], [350, 96]].map(([x, y]) => tree(x, y)).join('')}`),
  park: () => svg('Map of a country park', `
    ${P('M70 414V330Q56 92 260 84T452 214T260 346T70 330', 'path')}${P('M46 392h48', 'gate')}${T(24, 380, 'Gate', 'start')}
    <ellipse cx="260" cy="214" rx="118" ry="74" class="water"/>${T(206, 240, 'Lake')}${B(106, 368, 92, 34, 'Car park')}
    ${L('A', 36, 214)}${L('B', 84, 60)}${L('C', 260, 48)}${L('D', 440, 60)}${O('E', 296, 204)}${L('F', 492, 214)}${L('G', 412, 366)}${L('H', 262, 376)}
    ${[[150, 60], [172, 46], [476, 120], [492, 140], [350, 382], [336, 366]].map(([x, y]) => tree(x, y)).join('')}`),
  library: () => svg('Floor plan of a library', `
    ${B(40, 30, 440, 340, '', 'court')}${P('M40 140H170V30M350 30V140H480M40 170H140V260H40M480 170H380V260H480M40 290H170V370M350 370V290H480', 'wall thin')}${P('M240 370H40V30H480V370H300', 'wall')}
    ${P('M240 370H300', 'gate')}${T(270, 394, 'Entrance')}${B(226, 288, 88, 30, 'Desk')}${B(180, 330, 46, 38, 'Stairs')}
    <text x="105" y="92" text-anchor="middle" class="big">A</text>${L('B', 260, 52, 110, 34)}<text x="415" y="92" text-anchor="middle" class="big">C</text><text x="90" y="222" text-anchor="middle" class="big">D</text><text x="430" y="222" text-anchor="middle" class="big">E</text><text x="105" y="338" text-anchor="middle" class="big">F</text><text x="415" y="338" text-anchor="middle" class="big">G</text>${O('H', 260, 196, 30)}`),
  lock: () => svg('A canal lock seen from the side and from above', `
    <rect width="520" height="250" class="sky"/>${T(8, 20, 'Seen from the side', 'start')}
    ${P('M0 112H190V214H0z', 'water')}${P('M190 150H372V214H190z', 'water')}${P('M372 178H520V214H372z', 'water')}
    ${P('M0 214H520V250H0z', 'bed')}
    ${B(182, 76, 14, 138, '', 'wood')}${B(364, 76, 14, 138, '', 'wood')}
    <rect x="182" y="184" width="14" height="16" class="hole"/>${P('M214 192h26m-8-6l8 6l-8 6', 'arrow')}
    ${P('M184 74H86', 'beam')}${P('M366 74H268', 'beam')}
    ${P('M246 150h80l-10 20h-60z', 'boat')}
    ${mark('A', 282, 128)}${mark('B', 156, 192)}${mark('C', 60, 136)}${mark('E', 104, 54)}
    <g transform="translate(0 264)">${T(8, 16, 'Seen from above', 'start')}${B(0, 34, 520, 84, '', 'water')}${P('M0 34H520M0 118H520', 'wall thin')}${P('M190 34L166 76L190 118M372 34L348 76L372 118', 'wall')}${mark('D', 138, 76)}${P('M150 76h12', 'arrow')}</g>`, 396)
};
function mark(l, x, y) { return `<circle cx="${x}" cy="${y}" r="14" class="tag"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="big">${l}</text>`; }

/* one plan written as short lines, used by Writing Task 1 maps */
export function plan(items) {
  const n = x => x.map(Number);
  return items.map(l => {
    const w = l.split(' '), k = w[0], rest = i => w.slice(i).join(' ');
    if (k === 'road' || k === 'path') { const [a, b, c] = n(w.slice(2)); return P(w[1] === 'h' ? `M${b ?? 0} ${a}H${c ?? 300}` : `M${a} ${b ?? 0}V${c ?? 260}`, k); }
    if (k === 'b' || k === 'green') { const [x, y, W, H] = n(w.slice(1, 5)); return label(x, y, W, H, rest(5), k === 'b' ? 'block' : 'green'); }
    if (k === 'circle') { const [x, y, r] = n(w.slice(1, 4)); return `<circle cx="${x}" cy="${y}" r="${r}" class="${/lake|pond|pool|fountain|water/i.test(rest(4)) ? 'water' : 'block'}"/>${wrap(x, y, rest(4), r * 2)}`; }
    if (k === 'trees') { const [x, y, c] = n(w.slice(1, 4)); return Array.from({ length: c }, (_, i) => tree(x + (i % 4) * 18, y + Math.floor(i / 4) * 18, 8)).join(''); }
    if (k === 'gate') { const [x, y] = n(w.slice(1, 3)); return `${P(`M${x - 14} ${y}h28`, 'gate')}${rest(3) ? T(x, y - 9, rest(3)) : ''}`; }
    if (k === 'text') return T(+w[1], +w[2], rest(3));
    if (k === 'sea') return items.some(i => i.startsWith('island')) ? '' : `${P('M0 0H300V40Q220 56 150 44T0 48z', 'water')}${T(150, 24, 'Sea')}`;
    if (k === 'river') { const y = +w[1]; return `${P(`M0 ${y - 12}Q75 ${y - 20} 150 ${y - 12}T300 ${y - 12}V${y + 12}Q225 ${y + 20} 150 ${y + 12}T0 ${y + 12}z`, 'water')}${T(150, y + 4, 'River')}`; }
    if (k === 'shore') return `${B(0, +w[1], 300, 260 - w[1], '', 'water')}${T(150, (+w[1] + 268) / 2, 'Sea')}`;
    if (k === 'coast') return P('M0 0H300V40Q220 56 150 44T0 48z', 'water');
    if (k === 'island') { const [x, y, W, H] = n(w.slice(1, 5)); return `<rect width="300" height="260" class="water"/><ellipse cx="${x + W / 2}" cy="${y + H / 2}" rx="${W / 2}" ry="${H / 2}" class="land"/>`; }
    if (k === 'wall') return P('M8 8H292V252H8z', 'wall');
    if (k === 'frame') return B(6, 6, 288, 248, '', 'court');
    return '';
  }).join('');
}
function wrap(x, y, t, w) {
  if (!t) return '';
  const max = Math.max(5, Math.floor(w / 6.4)), out = [];
  for (const k of t.split(' ')) out.length && (out.at(-1) + ' ' + k).length <= max ? (out[out.length - 1] += ' ' + k) : out.push(k);
  const wide = Math.max(...out.map(l => l.length)) * 6.6, fit = wide > w - 6 ? ` style="font-size:${Math.max(8, 12 * (w - 6) / wide).toFixed(1)}px"` : '';
  return out.map((l, i) => T(x, y + 4 + (i - (out.length - 1) / 2) * 13, l).replace('<text', `<text${fit}`)).join('');
}
const label = (x, y, w, h, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" class="${c}"/>${wrap(x + w / 2, y + h / 2, t, w)}`;
