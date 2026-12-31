import { $, $$, esc, words, mmss } from '../util.js';
import { speak, hush } from '../speech.js';

/* spoken phrases that can be reused with any topic */
const REUSE = new RegExp(`\\b(${[
  'to be (?:perfectly |fair,? |completely )?honest(?: with you)?', "if I'm honest", 'I must admit', 'I have to (?:admit|say)', 'I must (?:say|confess)', 'to tell you the truth', 'the truth is',
  'as for', 'for one thing', 'for another', 'for a start', 'first of all', 'what struck me', 'what impresses me', 'what I (?:like|liked|enjoyed|remember) (?:best|most)', 'what I like about', 'looking back',
  'oddly enough', 'strangely enough', 'the funny thing is', 'the strange thing is', 'it turned out', 'to make matters worse', 'in the end', 'at first', 'at the time', 'over the moon',
  'I suppose', "I'm fairly sure", 'more or less', 'sooner or later', 'let alone', 'that goes without saying', "that's the whole point", "there's more to it than that", "there's another side to it", "there's a downside",
  'one reason', 'another reason', 'the other reason', 'got the hang of', 'out of my mind', 'lost touch with', 'look up to', 'made up my mind', 'ended up', 'every now and then', 'by the time', "I can't help it",
  'I should explain that', 'as it turned out', 'to be fair', 'to be more precise', 'I can still remember', "I'd like to (?:talk|tell you) about", 'there are several reasons why', "as far as [\\w' ]{2,25} (?:is|are|'s|'re|health's) concerned", 'it struck me',
  'what fascinated me', 'what I find most remarkable', 'what shocked me', 'in a way', "I'm not saying that", 'that may sound (?:odd|strange)', 'that sounds like', 'on the surface', 'I tend to',
  'whereas', 'hard to put into words', 'it goes without saying', "I'm not going to pretend", 'as one does', 'if you asked', 'not exactly', "I'd rather", 'in the long run',
  "I've got a certain sympathy with", 'what bothers me', 'partly because', 'not only that', 'in other words', 'what did I (?:think of it|take away from it)', 'a creature of habit', 'a lump in my throat', 'broke the ice',
  '(?:wanted )?the ground to open up', 'smelled a rat', "couldn't be more different", 'burst into tears', 'soaked to the skin', 'stuck it out', 'fallen in love with', 'get rid of', 'sets the tone',
  'a matter of time', 'open a lot of doors', 'fall apart', 'talked her out of it', 'take (?:her|my) mind off', 'a string of', 'keep you going', 'came at the right moment', 'caught myself',
  'worth it', 'just in case', 'at least once', "I couldn't stand it", 'upside down', 'at the top of my voice', 'save it up', 'had enough of', 'there was nothing to it',
  'it all came together', 'worked wonderfully', 'made any difference', 'rather mixed', 'put it off', 'turned up', 'got to the point where', 'in passing', 'done up',
  'from beginning to end', 'had no idea', 'saved a lot of', 'makes you think', 'rely on', 'work out', 'dawned on me', 'in style', 'run out of',
  "there's no other way to put it", 'dead against it', 'start(?:ed)? from scratch', 'first and foremost', 'without a doubt', 'in two minds', 'in one ear and out the other', 'on the whole', 'squeeze in',
  'swallowed my pride', 'like the back of my hand', 'in a heartbeat', 'goose pimples', 'on top of the world', 'work up the courage', 'to start with', '(?:springs|comes) to mind', 'won me over',
  'all of a sudden', "I can't claim that", 'put up with', 'for the sake of it', 'little by little', 'on the one hand', 'on the other hand', 'never occurred to me', 'what fascinates me',
  'what I love about', 'what I admire most', 'what I appreciate about', "I've often asked myself", 'if I had to pick one', 'or so the story goes', 'burnt out', 'by heart', 'in the meantime',
  'my strong point', 'make a point of', "I'm not much of a", 'takes? it terribly personally', 'if you ever', "it's a must", "it's convenient", 'got to breathe', 'I could breathe',
  'from morning till night', "I wouldn't want to repeat it", 'with my eyes shut', "I'm prepared to put up with", 'by pure accident', 'for the time being', 'in charge of', 'by halves', 'it so happened that',
  'takes the pressure off', 'precisely because', "I'll have to defend my choice", 'got things moving', 'a big step for me', 'give in', "I've never forgotten", 'none of us was quite sure', "it's never going to get any easier",
  'by chance', 'all the same', 'much of an excuse', 'I pride myself on', 'jump to conclusions', 'led? you up the garden path', 'bring herself to', 'get hold of', 'as I went along',
  'tripping over', 'there must be something in it', 'so to speak', 'deal with it',
  'having said that', 'that said', 'the way I see it', 'by and large', 'to a certain extent', 'to some extent', 'in all likelihood', 'more often than not',
  'on balance', 'I doubt whether', 'I doubt it', 'my guess is that', "there's some truth in it", 'for instance', 'for example', "I'd draw the line",
  'in principle', 'if you think about it', 'it depends (?:a lot on|almost entirely on|on)', "there's a stick and there's a carrot", 'a poor substitute for', "I'm (?:fairly|cautiously) optimistic", 'a small price to pay', 'at any price',
  'in the end', 'in my view', 'from the point of view of', 'as such', 'it adds up', 'a matter of debate', 'in one respect', 'in favour of (?:it|that)',
  'even so', "that's asking rather a lot", 'round the clock', 'no question', 'I suppose that', 'up to each of us', 'at the other end of it', "I'm (?:a bit wary of|sceptical about)",
  'out of necessity', 'next to nothing', 'without thinking twice', 'as far as I know', 'as far as I can tell'
].join('|')})\\b`, 'gi');
const bright = t => t.split(REUSE).map((x, i) => (i % 2 ? `<mark>${esc(x)}</mark>` : esc(x))).join('');

const lines = p => (p.match(/[^.!?]+[.!?]+["')]*\s*|[^.!?]+$/g) || [p]).map(x => `<span data-x>${bright(x)}</span>`).join('');
const TOP = '<p class="row"><button class="ghost small" id="rd">Oxut</button><span class="mute">İşarələnmiş ifadələri başqa mövzularda da işlədə bilərsən.</span></p>';

/* reads the page aloud sentence by sentence and shows where it is */
function aloud(el) {
  const all = $$('[data-x]', el), off = () => all.forEach(x => x.classList.remove('on'));
  let on = false;
  $('#rd').onclick = async e => {
    const b = e.target;
    if (on) { on = false; hush(); off(); b.textContent = 'Oxut'; return; }
    on = true;
    b.textContent = 'Dayandır';
    for (const x of all) {
      if (!on) return;
      off();
      x.classList.add('on');
      await speak(x.textContent.trim());
    }
    on = false;
    off();
    if (b.isConnected) b.textContent = 'Oxut';
  };
  return () => { on = false; hush(); };
}

/* a finished two-minute answer to read, hear and take phrases from */
export function modelTalk(el, cards, id, cue) {
  const c = cards.find(x => x.id === id && x.model);
  if (!c) throw new Error('Bu cavab tapılmadı.');
  const nx = cards[cards.indexOf(c) + 1], n = words(c.model);
  el.innerHTML = `<header class="top"><p><a href="#/speaking/model">Nümunə cavablar</a></p><h1 class="en">${esc(c.t)}</h1><p>${n} söz, təxminən ${mmss(Math.round(n / 145 * 60))} danışıq</p></header>
  <div class="work"><div>${cue(c)}<p class="row"><a class="btn" href="#/speaking/card/${c.id}">İndi özüm danışım</a><a class="btn ghost" href="#/speaking/with/${c.id}">AI ilə birlikdə qur</a></p>${nx?.model ? `<p><a href="#/speaking/model/${nx.id}">Növbəti nümunə</a></p>` : ''}</div>
  <div>${TOP}<div class="essay en talk">${c.model.split('\n').filter(Boolean).map(p => `<p>${lines(p)}</p>`).join('')}</div></div></div>`;
  return aloud(el);
}

/* answers for one Part 1 topic or one Part 3 theme */
export function modelShort(el, list, i, part) {
  if (!list[i]) throw new Error('Bu mövzu tapılmadı.');
  const [t, q, a] = list[i], one = part === 1;
  el.innerHTML = `<header class="top"><p><a href="#/speaking/model">Nümunə cavablar</a></p><h1 class="en">${esc(t)}</h1><p>${one ? 'Part 1 cavabı qısadır: birbaşa cavab, sonra bir səbəb və ya nümunə. Hər biri 10-15 saniyə.' : 'Part 3 cavabı 30-40 saniyədir: fikir, səbəb, nümunə, sonra digər tərəf və ya nəticə. Öz hekayəndən çox cəmiyyət haqqında danış.'}</p></header>
  ${TOP}<div class="essay en talk">${q.map((x, k) => `<h2 class="ask">${esc(x)}</h2><p>${lines(a[k])}</p>`).join('')}</div>
  <p class="row">${one ? `<a class="btn" href="#/speaking/p1/${i}">İndi özüm danışım</a><a class="btn ghost" href="#/speaking/with/p${i}">AI ilə birlikdə qur</a>` : '<a class="btn" href="#/speaking/live">Canlı söhbətdə yoxla</a>'}${list[i + 1] ? `<a href="#/speaking/model/${one ? 'p' : 'd'}${i + 1}">Növbəti mövzu</a>` : ''}</p>`;
  return aloud(el);
}
