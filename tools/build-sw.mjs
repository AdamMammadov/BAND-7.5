import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('..', import.meta.url).pathname;
const walk = d => readdirSync(root + d).flatMap(f => (statSync(`${root}${d}/${f}`).isDirectory() ? walk(`${d}/${f}`) : [`${d}/${f}`]));
const size = f => statSync(root + f).size, read = f => JSON.parse(readFileSync(root + f));
const sha = b => createHash('sha256').update(b).digest('hex');

/* files of the "download for offline" page, by group */
const mp3 = walk('audio').filter(f => f.endsWith('.mp3') && !f.includes('.tmp')).sort(), pick = re => mp3.filter(f => re.test(f));
const ver = Object.fromEntries([...mp3, ...read('books/index.json').map(k => `books/${k.slug}.json`)].map(f => [f, sha(readFileSync(root + f)).slice(0, 8)]));
const group = (t, files) => ({ t, mb: Math.max(1, Math.round(files.reduce((s, f) => s + size(f), 0) / 1048576)), files: files.map(f => `${f}?v=${ver[f]}`) });
writeFileSync(`${root}data/offline.json`, JSON.stringify([
  group('Listening testləri', pick(/audio\/L/)),
  group('Podcast, məqalə və hekayələr', pick(/audio\/[PAS]\d/)),
  group('Tələffüz və ifadələr', pick(/audio\/(pron|ph-)/)),
  group('Kitab və hekayə mətnləri', read('books/index.json').map(k => `books/${k.slug}.json`))
].filter(g => g.files.length)));

const made = id => { try { return read(`audio/t/${id}.json`).v || 1; } catch { return 1; } };
const pace = id => (/^L\d/.test(id) ? [0.9, 1.12, 1] : /^L/.test(id) ? [0.8, 1, 1] : [0.88, 1.06, 1])[made(id) - 1];
writeFileSync(`${root}js/old-audio.js`, `export default ${JSON.stringify(Object.fromEntries(mp3.filter(f => /^audio\/[LPAS][A-C\d]*-?\d/.test(f)).map(f => f.slice(6, -4)).map(id => [id, pace(id)]).filter(x => x[1] !== 1)))};\n`);

/* big text files are fetched in the background, each with its own version */
const lazy = f => /^data\/(l|r|pod)\/|^data\/(writing-bank|essays|phrases|audiobooks)\.json$|^audio\/t\//.test(f);
const all = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'data', 'fonts', 'icons', 'audio/t'].flatMap(walk), 'books/index.json'].filter(f => !/\/\./.test(f)).sort();
const files = all.filter(f => !lazy(f)), late = all.filter(lazy);
const texts = Object.fromEntries(late.map(f => [f, sha(readFileSync(root + f)).slice(0, 8)]));
const v = sha(files.map(f => f + sha(readFileSync(root + f))).join() + JSON.stringify(texts)).slice(0, 10);
const sw = readFileSync(`${root}sw.js`, 'utf8')
  .replace(/^const V = .*$/m, `const V = '${v}', FILES = ${JSON.stringify(['./', ...files])};`)
  .replace(/^const SOUNDS = .*$/m, `const SOUNDS = ${JSON.stringify(ver)};`)
  .replace(/^const TEXTS = .*$/m, `const TEXTS = ${JSON.stringify(texts)};`);
writeFileSync(`${root}sw.js`, sw);
const mb = l => (l.reduce((s, f) => s + size(f), 0) / 1048576).toFixed(1);
console.log(v, files.length, 'core files', mb(files), 'MB,', late.length, 'text files', mb(late), 'MB,', mp3.length, 'mp3', mb(mp3), 'MB');
