import { $, $$, esc, toast, day, addDays, uid } from '../util.js';
import { S, save, STEP, track, mark, overall, band } from '../store.js';
import { TAGS, same } from '../quiz.js';
import { tagName, linkFor, weakList, ERR } from './home.js';
import { trend } from '../charts.js';
import { drill, newDrill } from './grammar.js';
import { openDock } from '../dock.js';
import { WHY, FIX } from '../coach.js';

const label = e => (e.kind === 'phrase' ? tagName(`phrases:${e.tag}`) : e.kind === 'grammar' ? tagName(e.tag) : e.fix ? `${e.kind === 'speaking' ? 'Danışıq' : 'Yazı'}: ${ERR[e.tag] || e.tag}` : `${e.kind === 'reading' ? 'Reading' : 'Listening'}: ${TAGS[e.tag] || e.tag}`);
const link = e => (e.kind === 'phrase' ? `#/phrases/${e.tag}/0` : e.kind === 'grammar' ? `#/grammar/${e.tag.split(':')[1]}` : e.fix ? '' : e.go);

export default function (el, [a]) {
  if (a === 'errors') return retry(el);
  const list = weakList(), due = S.errors.filter(e => e.box < 4 && e.due <= day()).length, open = S.errors.filter(e => e.box < 4);
  const by = {};
  open.forEach(e => { by[label(e)] = (by[label(e)] || 0) + 1; });
  const why = Object.entries(S.why).filter(([k, n]) => WHY[k] && n).sort((a, b) => b[1] - a[1]), all = why.reduce((s, [, n]) => s + n, 0);
  const sk = [['listening', 'Listening'], ['reading', 'Reading'], ['writing', 'Writing'], ['speaking', 'Speaking']];
  el.innerHTML = `<header class="top"><h1>Zəif nöqtələr</h1><p>Hər cavabın burada sayılır. Faiz son 30 cavaba görədir, yəni irəliləyişi tez göstərir.</p><p class="row"><a class="btn" href="#/weak/errors">Səhvləri həll et (${due})</a><button class="ghost" id="t">Müəllimlə plan qur</button></p></header>
  ${list.length ? `<div class="grid2"><section class="blk"><h2>Dəqiqlik, zəifdən güclüyə</h2><ul class="bars">${list.slice(0, 24).map(w => `<li class="${w.p < 0.6 ? 'low' : ''}"><a href="${linkFor(w.k)}">${esc(tagName(w.k))}</a><div class="bar"><i style="width:${Math.max(3, w.p * 100)}%"></i></div><span class="n">${Math.round(w.p * 100)}%</span></li>`).join('')}</ul><p class="mute">Ada toxunsan, həmin mövzunun izahı və ya strategiyası açılır.</p></section>
  <div>${sk.map(([k, t]) => { const p = S.hist.filter(h => h.skill === k && h.band); return p.length > 1 ? `<section class="blk"><h2>${t}: bal dinamikası</h2>${trend(p.slice(-15), S.set.target)}</section>` : ''; }).join('')}
  ${why.length ? `<section class="blk"><h2>Səhvlərin səbəbi</h2><p class="mute">Köməkçi ilə təhlildə qeyd etdiklərin.</p><ul class="bars">${why.map(([k, n]) => `<li><span>${WHY[k]}</span><div class="bar"><i style="width:${n / all * 100}%"></i></div><span class="n">${n}</span></li>`).join('')}</ul><p>${esc(FIX[why[0][0]])}</p></section>` : ''}
  <section class="blk"><h2>Zəif mövzuda AI məşqi</h2><div class="tags">${list.filter(w => /^(grammar|error):/.test(w.k) && !/pronunciation/.test(w.k)).slice(0, 6).map(w => `<button data-k="${esc(w.k)}">${esc(tagName(w.k))}</button>`).join('') || '<p class="mute">Qrammatika məşqi və ya yoxlanmış esse olandan sonra mövzular burada görünəcək.</p>'}</div><div id="msg"></div><div id="ex"></div></section>
  ${Object.keys(by).length ? `<section class="blk"><h2>Səhv dəftəri</h2><table>${Object.entries(by).sort((x, y) => y[1] - x[1]).slice(0, 12).map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join('')}</table></section>` : ''}</div></div>`
    : '<p>Hələ məlumat azdır. Bir reading və ya listening hissəsi, bir qrammatika mövzusu və bir esse etsən, zəif yerlərin burada sıralanacaq.</p><p class="row"><a class="btn" href="#/reading">Reading</a><a class="btn ghost" href="#/grammar">Qrammatika</a></p>'}`;
  $('#t').onclick = () => openDock(`Mənim nəticələrim: ${list.slice(0, 8).map(w => `${tagName(w.k)} ${Math.round(w.p * 100)}%`).join(', ') || 'hələ yoxdur'}. Balların: ${sk.map(([k, t]) => `${t} ${band(k) ?? 'yoxdur'}`).join(', ')}. Hədəf ${S.set.target}. ${S.set.exam ? `İmtahan ${S.set.exam}.` : ''} Növbəti 7 gün üçün konkret plan qur.`.replace('Balların', 'Ballarım'));
  $$('[data-k]', el).forEach(b => (b.onclick = async () => {
    b.disabled = true;
    $('#msg').innerHTML = '<p class="mute">Suallar yazılır</p>';
    try {
      const items = await newDrill(`${tagName(b.dataset.k)}. Base it on these real mistakes of the student: ${S.errors.filter(e => e.tag === b.dataset.k || `error:${e.tag}` === b.dataset.k).slice(0, 6).map(e => `"${e.your}" -> "${e.right}"`).join('; ') || 'none yet'}`, S.level || 'B2');
      $('#msg').innerHTML = '';
      drill($('#ex'), items, { tag: b.dataset.k.startsWith('grammar') ? b.dataset.k : 'grammar:g35', src: 'ai', done: (r, n) => ($('#msg').innerHTML = `<h3>${r} / ${n} düz</h3>`) });
    } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI səhv formatda cavab verdi. Yenidən yoxla.' : x.message)}</p>`; }
    b.disabled = false;
  }));
}

function retry(el) {
  let q = S.errors.filter(e => e.box < 4 && e.due <= day()), early = false;
  const draw = () => {
    const e = q[0], open = S.errors.filter(x => x.box < 4);
    if (!e) {
      el.innerHTML = `<header class="top"><p><a href="#/weak">Zəif nöqtələr</a></p><h1>Səhv dəftəri</h1><p>${open.length ? `Bu gün üçün səhv qalmayıb. Dəftərdə ${open.length} açıq səhv var, növbəti təkrar: ${open.map(x => x.due).sort()[0]}.` : 'Açıq səhv yoxdur.'}</p>${open.length ? '<p><button id="now">Vaxtından əvvəl təkrar et</button></p>' : ''}</header>${open.length ? `<ul class="list">${open.slice(0, 80).map(x => `<li style="padding:12px 4px"><small class="mute">${esc(label(x))}${x.times > 1 ? `, ${x.times} dəfə` : ''}</small><br><span class="en">${esc(x.q)}</span><br>${x.your ? `<del class="en bad">${esc(x.your)}</del> ` : ''}<b class="en">${esc(x.right)}</b></li>`).join('')}</ul>` : ''}`;
      $('#now')?.addEventListener('click', () => { early = true; q = open.slice(0, 20); draw(); });
      return;
    }
    el.innerHTML = `<header class="top"><p><a href="#/weak">Zəif nöqtələr</a></p><h1>Səhv dəftəri</h1><p>${q.length} səhv gözləyir. Dörd dəfə ardıcıl düz cavabdan sonra səhv bağlanır.</p></header>
    <div class="flash" style="align-items:flex-start;text-align:left"><small class="mute">${esc(label(e))}${e.title ? `, <span class="en">${esc(e.title)}</span>` : ''}</small><div class="en" style="font-size:20px">${e.fix ? `Düzəlt: <mark>${esc(e.q)}</mark>` : esc(e.q)}</div><div id="v"></div></div>
    <div id="c">${e.o ? `<div class="choices">${e.o.map((o, i) => `<button class="en" data-o="${i}">${esc(o)}</button>`).join('')}</div>` : `<form class="row" id="f"><input type="text" style="max-width:420px" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cavab"><button>Yoxla</button><button type="button" class="ghost" id="sh">Cavabı göstər</button></form>`}</div>${link(e) ? `<p style="margin-top:14px"><a href="${link(e)}">${e.kind === 'grammar' ? 'Qaydaya bax' : 'Testi aç'}</a></p>` : ''}`;
    const end = ok => {
      e.box = ok ? e.box + 1 : 0;
      e.due = addDays(ok ? STEP[e.box - 1] : 1);
      track('errors');
      save();
      q.shift();
      draw();
    };
    const show = (ok, sure) => {
      $('#v').innerHTML = `<p>${sure ? `<b class="${ok ? '' : 'bad'}">${ok ? 'Düz.' : 'Səhv.'}</b> ` : ''}Düzgün: <b class="en">${esc(e.right)}</b></p><p>${esc(e.ex || '')}</p>`;
      $('#c').innerHTML = sure && ok ? '<button id="y">Növbəti</button>' : sure && e.o ? '<button id="n">Növbəti</button>' : '<p>Özün qiymətləndir:</p><p class="row"><button id="y">Bildim</button><button id="n" class="ghost">Bilmədim</button></p>';
      $('#y')?.addEventListener('click', () => end(true));
      $('#n')?.addEventListener('click', () => end(false));
      $('#c button').focus();
    };
    $$('[data-o]', el).forEach(b => (b.onclick = () => show(e.o[b.dataset.o] === e.right, true)));
    if ($('#f')) {
      $('#f').onsubmit = x => { x.preventDefault(); const v = $('#f input').value; if (v.trim()) { const ok = same(v, [e.right, e.right.split(' ')[0].length < 3 ? e.right.split(' ')[0] : e.right]); show(ok, ok); } };
      $('#sh').onclick = () => show(false, false);
    }
  };
  draw();
}
