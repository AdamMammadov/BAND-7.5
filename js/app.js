import { $, $$, icon, esc, toast } from './util.js';
import { S, load, track } from './store.js';
import { hide } from './pop.js';
import { openDock } from './dock.js';
import { hush } from './speech.js';
import * as cloud from './sync.js';

const NAV = [
  ['', 'home', 'Bu gün'], ['mock', 'clock', 'Tam imtahan'], null,
  ['listening', 'headphones', 'Listening'], ['reading', 'book', 'Reading'], ['writing', 'pen', 'Writing'], ['speaking', 'mic', 'Speaking'],
  ['grammar', 'rules', 'Qrammatika'], ['vocab', 'cards', 'Lüğət'], ['phrases', 'quote', 'İfadələr'], ['pron', 'sound', 'Tələffüz'], ['media', 'radio', 'Podcast və audio'], null,
  ['weak', 'target', 'Zəif nöqtələr'], ['strategy', 'key', 'Strategiya'], ['videos', 'play', 'Videolar'], ['library', 'shelf', 'Kitablar'], null,
  ['check', 'plan', 'Mətn yoxlama'], ['translate', 'swap', 'Tərcümə'], ['notes', 'note', 'Qeyd dəftəri'], ['settings', 'gear', 'Ayarlar']
];
const ROUTES = {
  '': 'home', mock: 'mock', listening: 'tests', reading: 'tests', test: 'test', writing: 'writing', speaking: 'speaking', grammar: 'grammar', vocab: 'vocab',
  weak: 'weak', strategy: 'strategy', videos: 'videos', library: 'library', check: 'check', translate: 'translator', notes: 'notes', settings: 'settings', level: 'level', dictation: 'dictation', phrases: 'phrases', pron: 'pron', media: 'media'
};

const main = $('#main');
let leave, turn = 0, last = Promise.resolve();

function shell(cur) {
  const link = ([h, i, t]) => `<a class="nav" href="#/${h}" ${h === cur ? 'aria-current="page"' : ''}>${icon(i)}${t}</a>`;
  $('#side').innerHTML = `<a class="brand" href="#/">Band 7.5</a>${NAV.map(n => n ? link(n) : '<hr>').join('')}<div class="net">${navigator.onLine ? 'Online' : 'Offline: AI, video və cümlə tərcüməsi bağlıdır'}</div>`;
  $('#tabs').innerHTML = ['', 'listening', 'reading', 'writing'].map(k => NAV.find(n => n?.[0] === k)).map(([h, i, t]) => `<a href="#/${h}" ${h === cur ? 'aria-current="page"' : ''}>${icon(i)}${t}</a>`).join('') + `<button type="button" id="more-nav" aria-expanded="false">${icon('menu')}Bölmələr</button>`;
  $('#more-nav').onclick = () => { const o = $('#side').classList.toggle('open'); $('#more-nav').setAttribute('aria-expanded', o); };
  $('#fab').innerHTML = `${icon('chat')}<span>Müəllim</span>`;
}

async function go() {
  const [name = '', ...args] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  const me = ++turn, before = last;
  if (name === 'sync') { history.replaceState(null, '', '#/settings'); return pair(args[0]); }
  let done;
  last = new Promise(r => (done = r));
  leave?.();
  leave = null;
  if (cloud.settle()) theme();
  hide();
  hush();
  const cur = name === 'test' || name === 'dictation' ? (args[0]?.startsWith('R') ? 'reading' : args[0]?.startsWith('L') ? 'listening' : '') : name;
  shell(cur);
  $('#side').classList.remove('open');
  document.title = `${NAV.find(n => n?.[0] === cur)?.[2] || 'Band 7.5'} | Band 7.5`;
  document.body.classList.toggle('locked', args.includes('exam') || args.includes('mock'));
  const v = ROUTES[name] ?? 'home';
  const fresh = main.cloneNode(false);
  $('#main').replaceWith(fresh);
  try {
    /* a page that is still loading must not write into the next one */
    const [m] = await Promise.all([import(`./views/${v}.js`), Promise.race([before, new Promise(r => setTimeout(r, 3000))])]);
    if (me !== turn) return;
    const l = await m.default(fresh, args, name) || null;
    if (me !== turn) { l?.(); return; }
    leave = l;
  } catch (e) {
    if (me !== turn) return;
    console.error(e);
    fresh.innerHTML = `<h1>Səhifə açılmadı</h1><p>${esc(e.message)}</p><p><a class="btn" href="#/">Əsas səhifə</a></p>`;
  } finally { done(); }
  scrollTo(0, 0);
}
export const refresh = go;
/* opened by the QR code of another device: the code leaves the address bar at once */
async function pair(token) {
  let msg;
  try { await cloud.join(token || ''); theme(); msg = 'Bu cihaz qoşuldu, nəticələrin gəldi'; } catch (e) { msg = e.message; }
  await go();
  toast(msg);
}

export function theme() {
  const t = S.set.theme;
  try { localStorage.theme = t; } catch { /* private mode */ }
  if (t === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = t;
  document.documentElement.style.setProperty('--read', `${S.set.size}px`);
}

await load();
theme();
await cloud.start(() => { theme(); go(); });
theme();
addEventListener('hashchange', go);
addEventListener('online', () => shell(location.hash.slice(2).split('/')[0]));
addEventListener('offline', () => shell(location.hash.slice(2).split('/')[0]));
$('#fab').onclick = () => openDock();
setInterval(() => { if (!document.hidden) track('min'); }, 60000);
go();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const sw = navigator.serviceWorker, had = !!sw.controller;
  sw.register('sw.js').then(r => { setInterval(() => r.update().catch(() => 0), 18e5); return sw.ready; }).then(r => r.active.postMessage('texts')).catch(console.warn);
  sw.addEventListener('controllerchange', () => {
    if (!had) return;
    sw.controller?.postMessage('texts');
    const b = $('#fresh');
    b.hidden = false;
    b.onclick = () => location.reload();
  });
}
