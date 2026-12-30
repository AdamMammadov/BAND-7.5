import { $, $$, esc, md, shuffle, icon } from '../util.js';
import { S, mark, track, save } from '../store.js';
import * as P from '../../data/pron.js';
import { say, quiet } from '../sprite.js';
import { record, dictate, wav, base64 } from '../speech.js';
import { player } from '../player.js';
import { picker, sentencesOf, diff } from './dictation.js';
import * as ai from '../ai.js';

const TABS = { '': 'Səslər', pairs: 'Səs cütləri', ends: '-ed və -s', stress: 'Vurğu', link: 'Birləşmə', tone: 'İntonasiya', words: 'Çətin sözlər', shadow: 'Təkrarlama' };
const btn = (w, t = w) => `<button data-w="${esc(w)}" class="say en">${esc(t)}</button>`;
const s = (w, r = 1) => say('pron', w, w.replace(/[_↘↗]/g, ' '), r);
const pct = k => { const x = S.stats[`speaking:${k}`]; return x?.n ? `${Math.round(x.last.reduce((a, b) => a + b, 0) / x.last.length * 100)}%` : ''; };

export default async function (el, [tab = '', arg]) {
  if (!(tab in TABS)) tab = '';
  if (tab === 'shadow') return shadow(el, arg);
  el.innerHTML = `<header class="top"><h1>Tələffüz</h1><p>Speaking balının dörddə biri tələffüzdür. Aksent bal aparmır, aydınlıq aparır: səs, vurğu, birləşmə, intonasiya.</p></header><div class="tags">${Object.entries(TABS).map(([k, t]) => `<a class="btn small ${k === tab ? '' : 'ghost'}" href="#/pron/${k}">${t}</a>`).join('')}</div><div id="v"></div>`;
  const v = $('#v');
  ({ '': sounds, pairs, ends, stress, link, tone, words })[tab](v);
  v.addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (b) s(b.dataset.w); });
  return quiet;
}

function sounds(v) {
  const list = (t, l) => `<section class="blk"><h2>${t}</h2><ul class="ipa">${l.map(([i, w, how, warn]) => `<li><b class="sym">${i}</b><div><div class="tags">${w.split(',').map(x => btn(x.trim())).join('')}</div><p>${esc(how)}</p><p class="mute">${esc(warn)}</p></div></li>`).join('')}</ul></section>`;
  v.innerHTML = `<p>Sözə toxun, dinlə və təkrarla. Simvollar lüğətlərdə işlənən IPA işarələridir.</p><div class="grid2">${list('20 sait', P.vowels)}${list('24 samit', P.consonants)}</div>`;
}

function pairs(v) {
  let k = 0, w, pair, right = 0, n = 0;
  v.innerHTML = `<p>Bir söz səslənir, hansını eşitdiyini seç. Sonra ikisini də özün de. ${pct('sounds') ? `Son nəticən: ${pct('sounds')}.` : ''}</p><div class="tags">${P.contrasts.map((c, i) => `<button data-i="${i}">${esc(c[0])}</button>`).join('')}</div><p id="tp"></p><p class="row"><button id="pl">Sözü oxut</button><button class="ghost" id="sl">Yavaş</button><span id="sc" class="mute"></span></p><div class="choices" id="ch"></div><div id="both"></div><h3 style="margin:30px 0 10px">Bu cütün bütün sözləri</h3><div class="tags" id="al"></div>`;
  const next = auto => {
    pair = shuffle(P.contrasts[k][2])[0];
    w = pair[Math.random() < 0.5 ? 0 : 1];
    $('#both').innerHTML = '';
    $('#ch').innerHTML = pair.map(x => `<button class="en" data-x="${esc(x)}">${esc(x)}</button>`).join('');
    $$('#ch button').forEach(b => (b.onclick = () => {
      const ok = b.dataset.x === w;
      n++;
      if (ok) right++;
      mark('speaking:sounds', ok ? 1 : 0);
      if (n === 10) track('pron');
      $$('#ch button').forEach(z => { z.disabled = true; if (z.dataset.x === w) z.classList.add('ok'); else if (z === b) z.classList.add('no'); });
      $('#sc').textContent = `${right} / ${n} düz`;
      $('#both').innerHTML = `<p class="row" style="margin-top:12px">${pair.map(x => btn(x)).join('')}<button id="nx">Növbəti</button></p>`;
      $('#nx').onclick = () => next(true);
      $('#nx').focus();
    }));
    if (auto) s(w);
  };
  const set = i => { k = i; $$('[data-i]', v).forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); $('#tp').textContent = P.contrasts[i][1]; $('#al').innerHTML = P.contrasts[i][2].map(p => `<span class="pairw">${btn(p[0])}${btn(p[1])}</span>`).join(''); next(); };
  $$('[data-i]', v).forEach(b => (b.onclick = () => set(+b.dataset.i)));
  $('#pl').onclick = () => s(w);
  $('#sl').onclick = () => s(w, 0.7);
  set(0);
}

function ends(v) {
  let key = 'ed', q, right = 0, n = 0;
  v.innerHTML = `<div class="tags"><button data-k="ed">-ed</button><button data-k="s">-s</button></div><div id="e"></div>`;
  const draw = () => {
    const E = P.endings[key];
    q = shuffle(E.w);
    right = n = 0;
    $$('[data-k]', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === key));
    $('#e').innerHTML = `<h2>${esc(E.t)}</h2>${md(E.exp)}<div class="cols3">${E.cols.map(([c, d], i) => `<div class="col" data-col="${i}"><b class="sym">${esc(c)}</b><p class="mute">${esc(d)}</p><div class="tags in"></div></div>`).join('')}</div><div id="q"></div>`;
    ask();
  };
  const ask = () => {
    const x = q[n], E = P.endings[key];
    if (!x) { track('pron'); $('#q').innerHTML = `<h3>${right} / ${q.length} düz</h3><p>Sütunlardakı sözlərə toxunub ucadan təkrarla.</p><button id="ag">Yenidən</button>`; $('#ag').onclick = draw; return; }
    $('#q').innerHTML = `<div class="flash" style="min-height:150px"><div class="w en">${esc(x[0])}</div><button class="ghost small" data-w="${x[0]}">Oxut</button></div><p>Sonluq necə oxunur?</p><div class="seg">${E.cols.map((c, i) => `<button data-a="${i}">${esc(c[0])}</button>`).join('')}</div><p id="fb" aria-live="polite"></p>`;
    $$('[data-a]', v).forEach(b => (b.onclick = () => {
      const ok = +b.dataset.a === x[1];
      if (ok) right++;
      mark('speaking:endings', ok ? 1 : 0);
      s(x[0]);
      $(`[data-col="${x[1]}"] .in`, v).insertAdjacentHTML('beforeend', btn(x[0]));
      n++;
      $$('[data-a]', v).forEach(z => (z.disabled = true));
      $('#fb').innerHTML = `<b class="${ok ? 'yes' : 'bad'}">${ok ? 'Düz' : `Səhv, düzgün: ${esc(E.cols[x[1]][0])}`}</b>. ${esc(E.cols[x[1]][1])}`;
      setTimeout(() => v.isConnected && ask(), ok ? 1100 : 2300);
    }));
  };
  $$('[data-k]', v).forEach(b => (b.onclick = () => { key = b.dataset.k; draw(); }));
  draw();
}

function stress(v) {
  let q = shuffle(P.stressQuiz), n = 0, right = 0;
  v.innerHTML = `<div class="grid2"><section class="blk"><h2>Hansı heca güclüdür?</h2><div id="q"></div></section><section class="blk"><h2>Qaydalar</h2>${P.stressRules.map(r => `<h4 class="en">${esc(r.t)}</h4><p>${esc(r.exp)}</p><div class="tags">${r.w.map(x => btn(x)).join('')}</div>`).join('')}</section></div>`;
  const ask = () => {
    const x = q[n % q.length], w = x.w.join('');
    $('#q').innerHTML = `<div class="flash" style="min-height:170px"><div class="syl en">${x.w.map((y, i) => `<button data-y="${i}">${esc(y)}</button>`).join('')}</div></div><p class="row"><button class="ghost small" data-w="${esc(w)}">Oxut</button><span class="mute">${n ? `${right} / ${n} düz` : 'Güclü deyilən hecaya toxun'}</span></p><div id="fb" aria-live="polite"></div>`;
    $$('[data-y]', v).forEach(b => (b.onclick = () => {
      const ok = +b.dataset.y === x.n;
      n++;
      if (ok) right++;
      if (n % 10 === 0) track('pron');
      mark('speaking:stress', ok ? 1 : 0);
      s(w);
      $$('[data-y]', v).forEach((z, i) => { z.disabled = true; if (i === x.n) z.classList.add('ok'); else if (z === b) z.classList.add('no'); });
      $('#fb').innerHTML = `<p><b class="${ok ? 'yes' : 'bad'}">${ok ? 'Düz.' : 'Səhv.'}</b> <span class="en">${x.w.map((y, i) => (i === x.n ? `<b>${esc(y.toUpperCase())}</b>` : esc(y))).join('')}</span></p><button id="nx">Növbəti</button>`;
      $('#nx').onclick = ask;
      $('#nx').focus();
    }));
  };
  ask();
}
const link = v => (v.innerHTML = `<p>Listening-də "sözləri bilirəm, amma eşitmirəm" problemi buradan gəlir: danışanda sözlər bir-birinə yapışır.</p><div class="grid2">${P.linking.map(l => `<section class="blk"><h2>${esc(l.t)}</h2>${md(l.exp)}<ul class="list">${l.ex.map(([a, b]) => `<li class="item"><button class="link" data-w="${esc(b)}" aria-label="Səsləndir">${icon('sound')}</button><span class="t en" style="font-size:18px">${esc(b)}<small>${esc(a.replace(/_/g, '‿'))}</small></span></li>`).join('')}</ul></section>`).join('')}</div>`);
const tone = v => (v.innerHTML = `<p>Düz, eyni tonlu səs imtahanda balı aşağı salır. Oxlar səsin qalxdığı və endiyi yeri göstərir.</p><div class="grid2">${P.intonation.map(l => `<section class="blk"><h2>${esc(l.t)}</h2>${md(l.exp)}<ul class="list">${l.ex.map(x => `<li class="item"><button class="link" data-w="${esc(x.replace(/[↘↗]/g, '').trim())}" aria-label="Səsləndir">${icon('sound')}</button><span class="t en" style="font-size:18px">${esc(x)}</span></li>`).join('')}</ul></section>`).join('')}</div>`);
function words(v) {
  v.innerHTML = `<label class="f" style="max-width:420px"><span>Söz axtar</span><input type="search" id="f"></label><div class="grid2"><section class="blk"><h2>Tez-tez səhv oxunan sözlər</h2><ul class="list" id="tw"></ul></section><section class="blk"><h2>Oxunmayan hərflər</h2>${P.silent.map(([l, w]) => `<h4 class="en">${esc(l)}</h4><div class="tags">${w.split(',').map(x => btn(x.trim())).join('')}</div>`).join('')}</section></div>`;
  const draw = q => { $('#tw').innerHTML = P.tricky.filter(t => t[0].includes(q)).map(t => `<li class="item"><button class="link" data-w="${esc(t[0])}" aria-label="Səsləndir">${icon('sound')}</button><span class="t"><b class="en" style="font-size:18px">${esc(t[0])}</b> <span class="mute">/${esc(t[1])}/</span> <small>${esc(t[2])}</small></span></li>`).join(''); };
  $('#f').oninput = e => draw(e.target.value.toLowerCase().trim());
  draw('');
}

/* repeat after a real recording, compare, let the browser or the AI check it */
async function shadow(el, id) {
  if (!id) return picker(el, 'Təkrarlama', 'Bir cümləni dinlə, danışanla eyni ritm və tonla təkrarla. Səsin yazılır, özünü orijinalla müqayisə edirsən.', '#/pron/shadow');
  const { T, items } = await sentencesOf(id, 5, 22);
  let i = Math.min(items.length - 1, S.read[`s:${id}`] || 0), pl, src, rec = null, dic = null, url, blob, heard = '';
  const can = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  el.innerHTML = `<header class="top"><p><a href="#/pron/shadow">Bütün səslər</a></p><h1 class="en" style="font-size:30px">${esc(T.title)}</h1></header><div id="pl"></div><div class="flash"><div class="en" style="font-size:25px;line-height:1.4" id="t"></div><small class="mute" id="pos"></small></div><p class="row"><button id="hear">Dinlə</button><button class="ghost" id="slow">Yavaş</button><button class="rec" id="me">Səsimi yaz</button><button class="ghost" id="nx">Növbəti</button></p><div id="o" aria-live="polite"></div>`;
  const play = r => {
    const x = items[i];
    if (src !== x.src) { pl?.stop(); pl = player($('#pl', el), x.src); src = x.src; }
    const go = () => { pl.audio.playbackRate = r; pl.seg(x.at[0], x.at[1]); };
    pl.audio.readyState ? go() : pl.audio.addEventListener('loadedmetadata', go, { once: true });
  };
  const show = () => { $('#t').textContent = items[i].t; $('#pos').textContent = `${i + 1} / ${items.length}`; $('#o').innerHTML = ''; S.read[`s:${id}`] = i; save(); };
  $('#hear').onclick = () => play(1);
  $('#slow').onclick = () => play(0.75);
  $('#nx').onclick = () => { i = (i + 1) % items.length; show(); play(1); };
  $('#me').onclick = async () => {
    const b = $('#me');
    if (!rec) {
      pl?.audio.pause();
      heard = '';
      try { rec = await record(); } catch { $('#o').innerHTML = '<p class="bad">Mikrofona icazə yoxdur. Brauzerin ünvan sətrindən icazə ver.</p>'; return; }
      if (can && navigator.onLine) dic = dictate(t => (heard = t), t => { heard = t || heard; result(); });
      b.textContent = 'Bitdi';
      $('#o').innerHTML = '<p class="mute">Yazılır, indi danış.</p>';
      return;
    }
    blob = await rec.stop();
    rec = null;
    dic?.stop();
    b.textContent = 'Səsimi yaz';
    URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    track('pron', 0.1);
    $('#o').innerHTML = `<h3 style="margin:18px 0 8px">Müqayisə et</h3><p class="row"><button class="small ghost" id="or">Orijinal</button><audio controls autoplay src="${url}"></audio></p><div id="cmp"></div><p class="row"><button class="ghost" id="ai">AI dinləsin</button></p><div id="air"></div>`;
    $('#or').onclick = () => play(1);
    $('#ai').onclick = async e => {
      e.target.disabled = true;
      $('#air').innerHTML = '<p class="mute">Dinləyir</p>';
      try {
        const data = await base64(await wav(blob, 16000)), t = items[i].t, h = await ai.transcribe(data), r = diff(t, h);
        if (!h) $('#air').innerHTML = '<p>Səs eşidilmədi. Mikrofona yaxın danış və yenidən yaz.</p>';
        else if (r.p < 0.4) $('#air').innerHTML = `<p>AI bunu eşitdi: <b class="en">${esc(h)}</b></p><p>Bu, ekrandakı cümləyə oxşamır. Cümləni bir də dinlə və yenidən yaz.</p>`;
        else { $('#air').innerHTML = `<p class="en fix" style="font-size:19px">${r.html}</p><p class="mute">Dinləyir</p>`; $('#air').innerHTML = `<p class="en fix" style="font-size:19px">${r.html}</p>${md(await ai.pronounce(t, h, data))}`; }
      } catch (x) { $('#air').innerHTML = `<p class="bad">${esc(x.message)}</p>`; }
      e.target.disabled = false;
    };
    result();
  };
  const result = () => {
    if (!heard.trim() || !$('#cmp')) return;
    const r = diff(items[i].t, heard.trim());
    if (r.p < 0.99) mark('speaking:shadow', r.p >= 0.8 ? 1 : 0); else mark('speaking:shadow', 1);
    $('#cmp').innerHTML = `<p class="en fix" style="font-size:19px">${r.html}</p><p class="mute">${r.p >= 0.9 ? 'Brauzer demək olar hər sözü tanıdı: aydın danışırsan.' : 'Mavi sözlər tanınmadı. Onları ayrıca, sonra cümlə içində təkrarla.'}</p>`;
  };
  show();
  return () => { pl?.stop(); rec?.stop(); dic?.abort?.(); URL.revokeObjectURL(url); };
}
