export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (n, d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() + n); return day(x); };
export const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const words = t => (t.trim().match(/[A-Za-z0-9£$€%][^\s]*/g) || []).length;
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const debounce = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
export const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

const inline = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[\s(])\*([^*\s][^*]*?)\*/g, '$1<em class="en">$2</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>');

export function md(src) {
  const out = [];
  let list = null, table = null;
  const close = () => {
    if (list) { out.push(`<${list.tag}>${list.items.map(i => `<li>${i}</li>`).join('')}</${list.tag}>`); list = null; }
    if (table) { out.push(`<div class="scroll"><table>${table.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`); table = null; }
  };
  for (const raw of String(src).trim().split('\n')) {
    const l = raw.trim();
    let m;
    if (!l) { close(); continue; }
    if ((m = l.match(/^(#{1,4})\s+(.*)/))) { close(); out.push(`<h4>${inline(m[2])}</h4>`); }
    else if ((m = l.match(/^[-*•]\s+(.*)/))) { if (list?.tag !== 'ul') { close(); list = { tag: 'ul', items: [] }; } list.items.push(inline(m[1])); }
    else if ((m = l.match(/^\d+[.)]\s+(.*)/))) { if (list?.tag !== 'ol') { close(); list = { tag: 'ol', items: [] }; } list.items.push(inline(m[1])); }
    else if (l.startsWith('|')) {
      if (/^\|[\s:|-]+\|$/.test(l)) continue;
      if (!table) { close(); table = []; }
      table.push(l.replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim())));
    } else { close(); out.push(`<p>${inline(l)}</p>`); }
  }
  close();
  return out.join('');
}

let toastT;
export function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 3200);
}

export function ask(msg, yes = 'Bəli', no = 'Ləğv et') {
  return new Promise(res => {
    const d = $('#ask');
    d.innerHTML = `<p>${esc(msg)}</p><div class="row end"><button value="n" class="ghost">${esc(no)}</button><button value="y">${esc(yes)}</button></div>`;
    d.onclick = e => { if (e.target.value) { d.close(); res(e.target.value === 'y'); } };
    d.oncancel = () => res(false);
    d.showModal();
  });
}

const PATH = {
  home: 'M3 11.5 12 4l9 7.5M6 10v10h12V10', plan: 'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3',
  headphones: 'M4 15v-2a8 8 0 0 1 16 0v2M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z',
  book: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  rules: 'M5 5h14M5 10h9M5 15h14M5 20h6', cards: 'M7 8h13v12H7zM4 16V4h13', target: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  chat: 'M4 5h16v11H10l-4 4v-4H4z', shelf: 'M5 4h3v16H5zM10 4h3v16h-3zM15.5 5l3-.8L22 19l-3 .8z', play: 'M4 5h16v14H4zM10 9l5 3-5 3z',
  key: 'M12 3l2.600 5.600 6 .7-4.5 4.200 1.200 6L12 16.500 6.700 19.500l1.200-6L3.400 9.300l6-.7z', swap: 'M4 8h14l-3-3M20 16H6l3 3', note: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h4',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M4.200 7.500l2.600 1.5M17.200 15l2.600 1.5M4.200 16.500 6.800 15M17.200 9l2.600-1.5', clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2',
  quote: 'M5 17c3-1 4-3 4-6H5V6h6v5c0 4-2 7-6 8zM14 17c3-1 4-3 4-6h-4V6h6v5c0 4-2 7-6 8z', radio: 'M12 12v8M9 20h6M12 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.500 15a5.500 5.500 0 1 1 9 0M5 17.500a9 9 0 1 1 14 0',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6 6 18', sound: 'M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11'
};
export const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATH[n]}"/></svg>`;
