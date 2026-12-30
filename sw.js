const V = 'ffaf8938cb', FILES = ["./","audio/times.json","books/index.json","css/app.css","data/dict.json","data/grammar1.js","data/grammar2.js","data/listening-levels.js","data/listening1.js","data/listening2.js","data/placement.js","data/reading-levels.js","data/reading1.js","data/reading2.js","data/speaking.js","data/strategy.js","data/topics.js","data/videos.js","data/writing.js","fonts/literata-italic-latin-ext.woff2","fonts/literata-italic-latin.woff2","fonts/literata-normal-latin-ext.woff2","fonts/literata-normal-latin.woff2","fonts/onest-normal-latin-ext.woff2","fonts/onest-normal-latin.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","js/ai.js","js/app.js","js/charts.js","js/check.js","js/dict.js","js/dock.js","js/epub.js","js/lemma.js","js/player.js","js/pop.js","js/quiz.js","js/rules.js","js/speech.js","js/store.js","js/tests.js","js/translate.js","js/util.js","js/views/check.js","js/views/dictation.js","js/views/grammar.js","js/views/home.js","js/views/level.js","js/views/library.js","js/views/mock.js","js/views/notes.js","js/views/settings.js","js/views/speaking.js","js/views/strategy.js","js/views/test.js","js/views/tests.js","js/views/translator.js","js/views/videos.js","js/views/vocab.js","js/views/weak.js","js/views/writing.js","manifest.webmanifest"];
const CORE = `core-${V}`, MEDIA = 'media';

self.addEventListener('install', e => e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('core-') && x !== CORE).map(x => caches.delete(x)))).then(() => self.clients.claim())));

async function part(res, range) {
  const m = /bytes=(\d*)-(\d*)/.exec(range), b = await res.blob();
  let a = m[1] ? +m[1] : b.size - +m[2], z = m[1] && m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  if (a >= b.size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.size}` } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${z}/${b.size}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' } });
}
async function media(req) {
  const c = await caches.open(MEDIA), url = req.url.split('#')[0], range = req.headers.get('range');
  let r = await c.match(url);
  if (!r) {
    r = await fetch(url);
    if (r.status !== 200) return r;
    await c.put(url, r.clone());
  }
  return range ? part(r, range) : r;
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/(audio\/.*\.mp3|books\/(?!index).*\.json)$/.test(u.pathname)) { e.respondWith(media(e.request)); return; }
  e.respondWith(caches.open(CORE).then(async c => await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('index.html')) || fetch(e.request)));
});
