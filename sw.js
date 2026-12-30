const V = '0c37c81d36', FILES = ["./","audio/times.json","books/index.json","css/app.css","data/bank.json","data/dict.json","data/grammar-videos.js","data/grammar1.js","data/grammar2.js","data/grammar3.js","data/grammar4.js","data/listening-levels.js","data/listening1.js","data/listening2.js","data/offline.json","data/placement.js","data/pod.json","data/podcasts.js","data/pron.js","data/reading-levels.js","data/reading1.js","data/reading2.js","data/speaking.js","data/speaking2.js","data/strategy.js","data/topics.js","data/videos.js","data/writing.js","fonts/literata-italic-latin-ext.woff2","fonts/literata-italic-latin.woff2","fonts/literata-normal-latin-ext.woff2","fonts/literata-normal-latin.woff2","fonts/onest-normal-latin-ext.woff2","fonts/onest-normal-latin.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","js/ai.js","js/app.js","js/auto.js","js/charts.js","js/check.js","js/coach.js","js/dict.js","js/dock.js","js/drill.js","js/epub.js","js/grammar.js","js/lemma.js","js/maps.js","js/offline.js","js/player.js","js/pop.js","js/quiz.js","js/review.js","js/rules.js","js/speech.js","js/sprite.js","js/store.js","js/tests.js","js/train.js","js/translate.js","js/util.js","js/views/check.js","js/views/dictation.js","js/views/grammar.js","js/views/home.js","js/views/level.js","js/views/library.js","js/views/media.js","js/views/mock.js","js/views/notes.js","js/views/phrases.js","js/views/pron.js","js/views/settings.js","js/views/speaking.js","js/views/strategy.js","js/views/test.js","js/views/tests.js","js/views/translator.js","js/views/videos.js","js/views/vocab.js","js/views/weak.js","js/views/writing.js","js/writing-bank.js","manifest.webmanifest"];
const TEXTS = {"audio/t/A01-1.json":"b9ccd31d","audio/t/A02-1.json":"28a84e7a","audio/t/A03-1.json":"d19eeca2","audio/t/A04-1.json":"c53d1dac","audio/t/A05-1.json":"1d557902","audio/t/A06-1.json":"ad34a663","audio/t/L03-1.json":"01349bea","audio/t/L03-2.json":"f470c035","audio/t/L03-3.json":"44b52cf7","audio/t/L03-4.json":"6b718cce","audio/t/L04-1.json":"33b3d833","audio/t/L04-2.json":"99305bd9","audio/t/L04-3.json":"4a54db87","audio/t/L04-4.json":"e1b97754","audio/t/L05-1.json":"b1bc0627","audio/t/L05-2.json":"28e6196d","audio/t/L05-3.json":"c72e7461","audio/t/L05-4.json":"d6af6e6e","audio/t/L06-1.json":"7a9aa960","audio/t/L06-2.json":"e188e779","audio/t/L06-3.json":"4bbc453d","audio/t/L06-4.json":"79436d5d","audio/t/L07-1.json":"2cbabd21","audio/t/L07-2.json":"4146e6ab","audio/t/L07-3.json":"59f188ee","audio/t/L07-4.json":"e5e713b9","audio/t/L08-1.json":"9e8a2ae3","audio/t/L08-2.json":"2267a485","audio/t/L08-3.json":"da0334bf","audio/t/L08-4.json":"d9f98c05","audio/t/L09-1.json":"b3e3afc4","audio/t/L09-2.json":"126a1795","audio/t/L09-3.json":"45d3cb69","audio/t/L09-4.json":"fafa7986","audio/t/L10-1.json":"be2bf660","audio/t/L10-2.json":"bb713d14","audio/t/L10-3.json":"2a9cdce3","audio/t/L10-4.json":"3c5fb766","audio/t/L11-1.json":"2e961a29","audio/t/L11-2.json":"b1f49c76","audio/t/L11-3.json":"f8bf04bb","audio/t/L11-4.json":"87922b1f","audio/t/L12-1.json":"e617354c","audio/t/L12-2.json":"cda7a17d","audio/t/L12-3.json":"52ad77db","audio/t/L12-4.json":"ca108754","audio/t/L13-1.json":"641941c7","audio/t/L13-2.json":"6af68b38","audio/t/L13-3.json":"18558b15","audio/t/L13-4.json":"11b25aa1","audio/t/L14-1.json":"3d5fd047","audio/t/L14-2.json":"77d2da86","audio/t/L14-3.json":"cb90274b","audio/t/L14-4.json":"e9c96df9","audio/t/L15-1.json":"4820c9e1","audio/t/L15-2.json":"0e58460c","audio/t/L15-3.json":"2ba83962","audio/t/L15-4.json":"4f150c8d","audio/t/L16-1.json":"3fab6db5","audio/t/L16-2.json":"b10d69da","audio/t/L16-3.json":"55950c0f","audio/t/L16-4.json":"0aee9d85","audio/t/L17-1.json":"8452e43d","audio/t/L17-2.json":"82296475","audio/t/L17-3.json":"66d313cc","audio/t/L17-4.json":"04c84122","audio/t/L18-1.json":"7fa72dbc","audio/t/L18-2.json":"f3366ba6","audio/t/L18-3.json":"49a46262","audio/t/L18-4.json":"5c132da7","audio/t/L19-1.json":"26e2925d","audio/t/L19-2.json":"8f2d0f4e","audio/t/L19-3.json":"43e89dce","audio/t/L19-4.json":"a4004446","audio/t/L20-1.json":"622a784a","audio/t/L20-2.json":"f50b259e","audio/t/L20-3.json":"72b7fb1c","audio/t/L20-4.json":"2a27429f","audio/t/L21-1.json":"621f17d2","audio/t/L21-2.json":"dc1b95a5","audio/t/L21-3.json":"a363d033","audio/t/L21-4.json":"c94361b2","audio/t/L22-1.json":"625dd808","audio/t/L22-2.json":"8a986d1a","audio/t/L22-3.json":"7377fd5c","audio/t/L22-4.json":"2c860e6b","audio/t/L23-1.json":"ad8a604a","audio/t/L23-2.json":"0fbfa086","audio/t/L23-3.json":"d1a04815","audio/t/L23-4.json":"f3f69498","audio/t/L24-1.json":"45e2c1f3","audio/t/L24-2.json":"8a7b5741","audio/t/L24-3.json":"55c42a6d","audio/t/L24-4.json":"0d3d48c2","audio/t/P01-1.json":"f805b075","audio/t/P02-1.json":"fb3de5a7","audio/t/P03-1.json":"89989c3b","audio/t/P04-1.json":"2bea745a","audio/t/P05-1.json":"aac4616f","audio/t/P06-1.json":"10ff4910","audio/t/P07-1.json":"1c800f37","audio/t/P08-1.json":"779a3972","audio/t/P09-1.json":"1b04236e","audio/t/P10-1.json":"f3e6f0f6","audio/t/S01-1.json":"8c395759","audio/t/S02-1.json":"0fc43d46","audio/t/S03-1.json":"011bddbf","audio/t/S04-1.json":"bcc0d4c4","audio/t/S05-1.json":"8e07ea89","audio/t/S06-1.json":"02b5484f","audio/t/ph-colloc.json":"bf546a68","audio/t/ph-idioms.json":"d2097212","audio/t/ph-phrasal.json":"4ec99b24","audio/t/pron.json":"f7822920","data/audiobooks.json":"adf3faab","data/essays.json":"fffc9d30","data/l/L03.json":"54761b19","data/l/L04.json":"0085caec","data/l/L05.json":"c2343bd7","data/l/L06.json":"000e04b2","data/l/L07.json":"0790545a","data/l/L08.json":"b5937fef","data/l/L09.json":"8bce7534","data/l/L10.json":"759d2653","data/l/L11.json":"bd9aee4f","data/l/L12.json":"69673abd","data/l/L13.json":"58ecba7f","data/l/L14.json":"2e7dcce2","data/l/L15.json":"c1d3ed65","data/l/L16.json":"a49cb893","data/l/L17.json":"faa132cc","data/l/L18.json":"c890e0f4","data/l/L19.json":"2acf7cb0","data/l/L20.json":"50bc8766","data/l/L21.json":"78667d69","data/l/L22.json":"3c70aad9","data/l/L23.json":"5fbd26e9","data/l/L24.json":"a62fd258","data/phrases.json":"2130cd87","data/pod/A01.json":"e020f0f4","data/pod/A02.json":"82d7af5e","data/pod/A03.json":"2ec2380c","data/pod/A04.json":"7fa800ef","data/pod/A05.json":"cfb12d7d","data/pod/A06.json":"d50cff7b","data/pod/P01.json":"587eb500","data/pod/P02.json":"5dca5d1c","data/pod/P03.json":"95905e93","data/pod/P04.json":"a0ce7ce3","data/pod/P05.json":"a9ee6fb7","data/pod/P06.json":"397ad3dd","data/pod/P07.json":"e05ef835","data/pod/P08.json":"a8ae1a5c","data/pod/P09.json":"4e9040cc","data/pod/P10.json":"0d48d3f1","data/pod/S01.json":"6c190d11","data/pod/S02.json":"38b0c78f","data/pod/S03.json":"7a808920","data/pod/S04.json":"7b8a2939","data/pod/S05.json":"9b00c31b","data/pod/S06.json":"f21244b4","data/r/R03.json":"145e9517","data/r/R04.json":"fbbdc777","data/r/R05.json":"24cf2353","data/r/R06.json":"8540df89","data/r/R07.json":"64f747c9","data/r/R08.json":"7bc151ee","data/r/R09.json":"1d33c9dd","data/r/R10.json":"0e09671a","data/r/R11.json":"57d50b86","data/r/R12.json":"a660cb21","data/r/R13.json":"6e60c06b","data/r/R14.json":"4cd568da","data/r/R15.json":"50d7d8fe","data/r/R16.json":"9cacd7a6","data/r/R17.json":"d25adfba","data/r/R18.json":"e2bfc0a5","data/r/R19.json":"f92b0198","data/r/R20.json":"eaa6ad06","data/r/R21.json":"e6ed9a7a","data/r/R22.json":"4d9f4590","data/r/R23.json":"b1df4991","data/r/R24.json":"871bca6c","data/r/R25.json":"daa0e988","data/r/R26.json":"7c104994","data/r/R27.json":"ca5f4b89","data/r/R28.json":"ec0273a4","data/r/R29.json":"0f26d841","data/r/R30.json":"7a7d86f4","data/r/R31.json":"68e737b5","data/r/R32.json":"448a1278","data/writing-bank.json":"f060a030"};
const CORE = `core-${V}`, MEDIA = 'media', TEXT = 'texts';
const base = new URL('./', location).pathname;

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

/* texts of tests, podcasts and phrases: kept by version, an older copy is the last resort; a refused download goes on at the next start */
const pathOf = url => new URL(url).pathname.slice(base.length);
async function text(path) {
  const c = await caches.open(TEXT), key = `${path}?v=${TEXTS[path]}`, hit = await c.match(key);
  if (hit) return hit;
  const r = await fetch(path, { cache: 'reload' }).catch(e => e);
  if (r.ok) { await c.put(key, r.clone()); return r; }
  const old = (await c.keys()).find(k => pathOf(k.url) === path);
  if (old) return c.match(old);
  if (r instanceof Error) throw r;
  return r;
}
async function fill() {
  const c = await caches.open(TEXT), full = p => new URL(`${p}?v=${TEXTS[p]}`, location).href;
  const have = new Set((await c.keys()).map(k => k.url)), todo = Object.keys(TEXTS).filter(p => !have.has(full(p)));
  await Promise.all([1, 2, 3, 4].map(async () => { while (todo.length) { const p = todo.pop(); await text(p).catch(() => 0); if (!await c.match(full(p))) todo.length = 0; } }));
  const now = new Set((await c.keys()).map(k => k.url));
  for (const k of await c.keys()) {
    const p = pathOf(k.url);
    if (!TEXTS[p] || (k.url !== full(p) && now.has(full(p)))) await c.delete(k);
  }
}
self.addEventListener('message', e => { if (e.data === 'texts') e.waitUntil(fill()); });

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const path = u.pathname.slice(base.length);
  if (TEXTS[path]) { e.respondWith(text(path)); return; }
  if (/\/(audio\/.*\.mp3|books\/(?!index).*\.json)$/.test(u.pathname)) { e.respondWith(media(e.request)); return; }
  e.respondWith(caches.open(CORE).then(async c => await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('index.html')) || fetch(e.request)));
});
