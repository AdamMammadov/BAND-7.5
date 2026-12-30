import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('..', import.meta.url).pathname;
const walk = d => readdirSync(root + d).flatMap(f => (statSync(`${root}${d}/${f}`).isDirectory() ? walk(`${d}/${f}`) : [`${d}/${f}`]));
const files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'data', 'fonts', 'icons'].flatMap(walk), 'books/index.json', 'audio/times.json'].filter(f => !/\/\./.test(f)).sort();
const h = createHash('sha256');
files.forEach(f => h.update(f).update(readFileSync(root + f)));
const v = h.digest('hex').slice(0, 10);
const sw = readFileSync(`${root}sw.js`, 'utf8').replace(/^const V = .*$/m, `const V = '${v}', FILES = ${JSON.stringify(['./', ...files])};`);
writeFileSync(`${root}sw.js`, sw);
console.log(v, files.length, 'files');
