async function entries(buf) {
  const v = new DataView(buf), out = {};
  let e = buf.byteLength - 22;
  while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('Fayl EPUB deyil.');
  let p = v.getUint32(e + 16, true);
  for (let i = v.getUint16(e + 10, true); i > 0; i--) {
    const n = v.getUint16(p + 28, true), x = v.getUint16(p + 30, true), c = v.getUint16(p + 32, true);
    out[new TextDecoder().decode(new Uint8Array(buf, p + 46, n))] = { m: v.getUint16(p + 10, true), size: v.getUint32(p + 20, true), at: v.getUint32(p + 42, true) };
    p += 46 + n + x + c;
  }
  return async name => {
    const f = out[name];
    if (!f) return '';
    const at = f.at + 30 + v.getUint16(f.at + 26, true) + v.getUint16(f.at + 28, true), raw = buf.slice(at, at + f.size);
    return f.m ? new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(raw);
  };
}
export async function epub(file) {
  const read = await entries(await file.arrayBuffer());
  const xml = t => new DOMParser().parseFromString(t, 'application/xml');
  const opfPath = xml(await read('META-INF/container.xml')).querySelector('rootfile').getAttribute('full-path');
  const opf = xml(await read(opfPath)), base = opfPath.replace(/[^/]*$/, ''), items = {};
  opf.querySelectorAll('manifest > item').forEach(i => (items[i.id] = i.getAttribute('href')));
  const ch = [];
  for (const r of opf.querySelectorAll('spine > itemref')) {
    const d = new DOMParser().parseFromString(await read(base + decodeURIComponent(items[r.getAttribute('idref')] || '')), 'text/html');
    const p = [...d.querySelectorAll('p, li, blockquote')].filter(x => !x.querySelector('p')).map(x => x.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (p.length) ch.push({ t: (d.querySelector('h1, h2, h3')?.textContent || `Hissə ${ch.length + 1}`).replace(/\s+/g, ' ').trim(), p });
  }
  if (!ch.length) throw new Error('Kitabda mətn tapılmadı.');
  const g = t => opf.getElementsByTagNameNS('*', t)[0]?.textContent || '';
  return { title: g('title') || file.name, author: g('creator'), ch };
}
export function plain(text, name) {
  const p = text.replace(/\r/g, '').split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean), ch = [];
  for (let i = 0; i < p.length; i += 40) ch.push({ t: `Hissə ${ch.length + 1}`, p: p.slice(i, i + 40) });
  return { title: name.replace(/\.\w+$/, ''), author: '', ch };
}
