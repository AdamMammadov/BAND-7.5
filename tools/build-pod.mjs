/* Podcasts, audio essays, audio stories (src/pod, books/) -> data/pod/*.json, and phrase lists (src/phrases) -> data/phrases.json */
import fs from 'node:fs';
const root = new URL('../', import.meta.url).pathname;
const V = { em: 'bf_emma', is: 'bf_isabella', al: 'bf_alice', li: 'bf_lily', ge: 'bm_george', le: 'bm_lewis', da: 'bm_daniel', fa: 'bm_fable', he: 'af_heart', be: 'af_bella', sa: 'af_sarah', ae: 'af_aoede', ko: 'af_kore', no: 'af_nova', mi: 'am_michael', fe: 'am_fenrir', pu: 'am_puck', er: 'am_eric', li2: 'am_liam' };
const index = [], bad = [];
fs.mkdirSync(`${root}data/pod`, { recursive: true });
const words = s => s.split(/\s+/).length;
const put = (t, kind, voices, names, lines) => {
  const n = words(lines.map(l => l.slice(3)).join(' '));
  fs.writeFileSync(`${root}data/pod/${t.id}.json`, JSON.stringify({ ...t, kind, parts: [{ voices, names, script: lines.join('\n') }] }));
  index.push({ id: t.id, title: t.title, lvl: t.lvl, az: t.az, kind, words: n });
};
for (const f of fs.readdirSync(`${root}src/pod`).sort()) {
  const [body, ...rest] = fs.readFileSync(`${root}src/pod/${f}`, 'utf8').trim().split(/\n== /), [head, who, ...lines] = body.split('\n').map(l => l.trim()).filter(Boolean);
  const [id, title, lvl, az] = head.slice(2).split('|').map(x => x.trim()), voices = {}, names = {}, t = { id, title, lvl, az };
  for (const m of who.matchAll(/(\w)=(\w+):([^,]+)/g)) { voices[m[1]] = V[m[2]]; names[m[1]] = m[3].trim(); if (!V[m[2]]) bad.push(`${id} voice ${m[2]}`); }
  for (const l of lines) if (!voices[l[0]] || l.slice(1, 3) !== ': ') bad.push(`${id}: ${l.slice(0, 40)}`);
  const text = lines.map(l => l.slice(3)).join(' ').toLowerCase();
  for (const r of rest) {
    const [k, ...L] = r.split('\n').map(x => x.trim()).filter(Boolean);
    if (k === 'words') t.words = L.map(l => l.split('|').map(x => x.trim()));
    if (k === 'quiz') { t.quiz = []; for (const l of L) l.startsWith('Q ') ? t.quiz.push({ q: l.slice(2), o: [], a: 0 }) : t.quiz.at(-1).o.push(l.slice(2)); t.quiz.forEach((q, i) => { const k = (i * 2 + id.charCodeAt(2)) % 3; [q.o[0], q.o[k]] = [q.o[k], q.o[0]]; q.a = k; if (q.o.length !== 3) bad.push(`${id} quiz`); }); }
  }
  put(t, id[0] === 'P' ? 'talk' : 'essay', voices, names, lines);
}
const book = s => JSON.parse(fs.readFileSync(`${root}books/${s}.json`));
const story = (id, title, lvl, az, by, voice, ps) => put({ id, title, lvl, az, by }, 'story', { A: V[voice] }, { A: 'Narrator' }, ps.flatMap(p => { const out = []; let c = ''; for (const s of p.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*["”’')]*\s*/g) || []) { if (c && (c + s).length > 320) { out.push(c.trim()); c = ''; } c += s; } if (/\w/.test(c)) out.push(c.trim()); return out; }).map(x => 'A: ' + x));
const hp = book('happy-prince').ch, ae = book('aesop').ch, al = book('alice').ch, pr = book('peter-rabbit').ch;
const pick = (l, re) => l.find(c => re.test(c.t)) || (bad.push('chapter ' + re), l[0]);
story('S01', 'The Tale of Peter Rabbit', 'A2', 'Sözə qulaq asmayan dovşan balası. Ən sadə hekayə.', 'Beatrix Potter', 'em', pr[0].p);
const fab = ['Wolf and the Kid', 'Tortoise and the Ducks', 'Lion and the Mouse', 'Boys and the Frogs', 'Crow and the Pitcher', 'Fox and the Grapes', 'Hare and the Tortoise', 'Milkmaid'].map(t => ae.find(c => c.t.toLowerCase().includes(t.toLowerCase()))).filter(Boolean);
story('S02', "Eight of Aesop's Fables", 'A2', 'Səkkiz məşhur təmsil: aslan və siçan, tısbağa və dovşan, tülkü və üzüm.', 'Aesop', 'ge', fab.flatMap(c => [c.t.replace(/([^.])$/, '$1.'), ...c.p]));
story('S03', 'The Selfish Giant', 'B1', 'Bağına uşaqları buraxmayan nəhəngin hekayəsi.', 'Oscar Wilde', 'is', pick(hp, /selfish giant/i).p);
story('S04', 'The Nightingale and the Rose', 'B1', 'Sevgi, qırmızı gül və bülbülün fədakarlığı haqqında kədərli nağıl.', 'Oscar Wilde', 'al', pick(hp, /nightingale/i).p);
story('S05', 'The Happy Prince', 'B1', 'Qızıl heykəl və qaranquş. Wilde-ın ən məşhur hekayəsi.', 'Oscar Wilde', 'fa', hp.filter(c => /happy prince/i.test(c.t)).flatMap(c => c.p));
story('S06', 'Alice: Down the Rabbit-Hole', 'B1', 'Alisa dovşan yuvasına düşür: kitabın birinci fəsli.', 'Lewis Carroll', 'li', al[0].p);
fs.writeFileSync(`${root}data/pod.json`, JSON.stringify(index));

const phrases = {};
for (const [k, f] of [['idioms', 'idioms'], ['phrasal', 'phrasal'], ['colloc', 'colloc']]) phrases[k] = fs.readFileSync(`${root}src/phrases/${f}.txt`, 'utf8').trim().split(/\n(?=# )/).map(b => { const [h, ...L] = b.split('\n').filter(l => l.trim()); return { t: h.slice(2), items: L.map(l => { const x = l.split('|').map(s => s.trim()); if (x.length !== 3 || !/\*.+\*/.test(x[2])) bad.push(l); return x; }) }; });
fs.writeFileSync(`${root}data/phrases.json`, JSON.stringify(phrases));
bad.forEach(b => console.log('ERR', b));
console.log(index.map(i => `${i.id}:${i.words}`).join(' '), Object.entries(phrases).map(([k, g]) => `${k} ${g.reduce((s, x) => s + x.items.length, 0)}`).join(', '), 'fables', fab.length);
process.exitCode = bad.length ? 1 : 0;
