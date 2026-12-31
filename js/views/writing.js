import { $, $$, esc, mmss, words, toast, ask, uid, day, shuffle } from '../util.js';
import { S, save, track, result, overall } from '../store.js';
import { phrases } from '../../data/writing.js';
import { tasks, taskBy, modelOf, KIND, TYPE, TOPIC } from '../writing-bank.js';
import { chart } from '../charts.js';
import { check, marked, fixes, gradeHtml, learn } from '../check.js';
import { style } from '../rules.js';
import { coachText } from '../coach.js';
import { aiBox } from '../review.js';
import { speak, hush } from '../speech.js';
import * as ai from '../ai.js';
import { openDock } from '../dock.js';
import { together, steps, keepEssay } from '../with.js';
import { planFor } from '../plans.js';

const min = t => (t.n === 2 ? 250 : 150);
const TABS = { '': 'Task 2: esse', t1: 'Task 1: qrafik', pair: 'AI ilə birlikdə yaz', essays: 'Model esselər', mine: 'Yazdıqların', phrases: 'İfadələr', gt: 'General: məktub' };
const kindOf = t => (t.n === 2 ? Object.keys(TYPE).find(k => t.kind.startsWith(k.slice(0, 6))) || t.kind : t.kind);
const label = t => (t.n === 1 ? KIND[t.kind] : t.n === 2 ? kindOf(t) : t.kind);

export default async function (el, [id = '', sub]) {
  if (id === 'essay') return essay(el, sub);
  if (id === 'model') return model(el, sub);
  if (id === 'with') return pair(el, sub);
  if (id && !(id in TABS)) return task(el, id);
  const all = await tasks(), last = k => S.essays.find(e => e.task === k), tail = /\s*(To what extent do you agree or disagree\?|Discuss both (these )?views and give your own opinion\.|Do you agree or disagree\?)$/, short = q => q.replace(tail, '');
  const row = t => { const e = last(t.id), d = S.draft[`w:${t.id}`]; return `<li class="${e ? 'done' : ''}"><a class="item" href="#/writing/${{ essays: 'model/', pair: 'with/' }[id] || ''}${t.id}"><span class="check"></span><span class="t"><b class="en">${esc(t.t || short(t.q))}</b><small>${esc(label(t))}${TOPIC[t.topic] ? `, ${TOPIC[t.topic]}` : ''}${t.has && id !== 'essays' ? ', model cavab var' : ''}${d?.text ? `, qaralama: ${words(d.text)} söz` : ''}${id === 'pair' && S.draft[`c:${t.id}`]?.s.length ? `, ${S.draft[`c:${t.id}`].s.length} cümlə yazılıb` : ''}</small></span>${e?.grade ? `<span class="score">${Number(e.grade.overall).toFixed(1)}</span>` : ''}</a></li>`; };
  const n2 = all.filter(t => t.n === 2).length, n1 = all.filter(t => t.n === 1).length;
  el.innerHTML = `<header class="top"><h1>Writing</h1><p>${n2} esse mövzusu, ${n1} qrafik, xəritə və proses. Task 2 balın üçdə ikisidir. Vaxt ilk hərfi yazanda başlayır, mətn avtomatik saxlanılır.</p></header><div class="tags">${Object.entries(TABS).map(([k, t]) => `<a class="btn small ${k === id ? '' : 'ghost'}" href="#/writing${k && `/${k}`}">${t}</a>`).join('')}</div><div id="v"></div>`;
  const v = $('#v');
  if (id === 'mine') { v.innerHTML = S.essays.length ? `<ul class="list" style="max-width:860px">${S.essays.map(e => `<li><a class="item" href="#/writing/essay/${e.id}"><span class="t"><b class="en">${esc(short(e.q))}</b><small>${e.date}, ${words(e.text)} söz</small></span><span class="score">${e.grade ? Number(e.grade.overall).toFixed(1) : ''}</span></a></li>`).join('')}</ul>` : '<p>Hələ esse yazmamısan. Birinci mövzunu seç və vaxta baxmadan yaz.</p><p><a class="btn" href="#/writing">Mövzu seç</a></p>'; return; }
  if (id === 'phrases') { v.innerHTML = `<div style="max-width:860px"><p>Bunları əzbər abzas kimi yox, hazır alət kimi öyrən. Examiner əzbər girişləri dərhal tanıyır.</p>${phrases.map(([t, l]) => `<details><summary>${esc(t)}</summary><ul class="en">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}<p style="margin-top:20px"><a class="btn ghost" href="#/phrases/colloc/0">Esse söz birləşmələri</a> <a class="btn ghost" href="#/strategy/s-w2">Task 2 strategiyası</a></p></div>`; return; }
  if (id === 'gt') { v.innerHTML = `<p>Yalnız General Training üçündür. Academic verirsənsə, bunlara ehtiyac yoxdur.</p><ul class="list" style="max-width:860px">${all.filter(t => t.n === 3).map(row).join('')}</ul>`; return; }
  const pool = all.filter(t => (id === 'essays' ? t.has && t.n < 3 : id === 'pair' ? t.n < 3 : t.n === (id === 't1' ? 1 : 2))), f = { kind: '', topic: '', un: false };
  const opts = (k, name) => { const c = {}; pool.forEach(t => { const x = k === 'kind' ? kindOf(t) : t.topic; if (x) c[x] = (c[x] || 0) + 1; }); return `<label><span>${name}</span><select data-f="${k}"><option value="">Hamısı</option>${Object.entries(c).sort((a, b) => b[1] - a[1]).map(([x, n]) => `<option value="${esc(x)}">${esc(KIND[x] || TYPE[x] || TOPIC[x] || x)} (${n})</option>`).join('')}</select></label>`; };
  v.innerHTML = `${id === 'pair' ? '<p style="max-width:70ch">Mövzu seç. AI hər addımda nə yazacağını izah edir, sən bir cümlə yazırsan, o oxuyur, səhvini və balını deyir, 7.5+ variantını göstərir. Sonra növbəti cümlə. Yazı bitəndə tam qiymətləndirilir.</p>' : ''}${id === 'essays' ? '<p>Band 8 hədəfi ilə yazılmış orijinal cavablar. Hər birinin altında niyə yüksək bal aldığı yazılıb. Əvvəl özün yaz, sonra müqayisə et.</p>' : ''}<div class="row filters">${opts('kind', 'Növ')}${id === 't1' ? '' : opts('topic', 'Mövzu')}${id === 'essays' ? '' : '<label><input type="checkbox" id="un"> Yalnız yazılmayanlar</label><button class="ghost small" id="rnd">Təsadüfi mövzu</button>'}</div><ul class="list" style="max-width:860px"></ul>${id ? '' : '<section class="blk" style="margin-top:36px;max-width:860px"><h2>Öz mövzun</h2><form id="own"><label class="f"><span>Sualı bura yaz və ya yapışdır</span><textarea id="oq" rows="3" class="en"></textarea></label><button>Yazmağa başla</button></form></section>'}`;
  const list = () => pool.filter(t => (!f.kind || kindOf(t) === f.kind) && (!f.topic || t.topic === f.topic) && (!f.un || !last(t.id)));
  const draw = () => { $('.list', v).innerHTML = list().map(row).join('') || '<li class="mute" style="padding:12px 0">Bu şərtə uyğun mövzu qalmayıb.</li>'; };
  $$('[data-f]', v).forEach(x => (x.onchange = () => { f[x.dataset.f] = x.value; draw(); }));
  $('#un')?.addEventListener('change', e => { f.un = e.target.checked; draw(); });
  $('#rnd')?.addEventListener('click', () => { const l = list(), u = l.filter(t => !last(t.id)); if (l.length) location.hash = `#/writing/${id === 'pair' ? 'with/' : ''}${shuffle(u.length ? u : l)[0].id}`; });
  draw();
  $('#own')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#oq').value.trim();
    if (q.length < 15) return toast('Sualı tam yaz.');
    const k = 'own' + uid();
    S.draft[`w:${k}`] = { text: '', used: 0, q };
    save();
    location.hash = `#/writing/${k}`;
  });
}
const modelHtml = m => `<div class="essay en">${esc(m.model)}</div>${m.notes?.length ? `<h4 style="margin-top:16px">Niyə yüksək bal alır</h4><ul>${m.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}`;

async function model(el, id) {
  const l = (await tasks()).filter(t => t.has && t.n < 3), t = l.find(x => x.id === id), m = await modelOf(t);
  if (!m) throw new Error('Bu esse tapılmadı.');
  const nx = l[l.indexOf(t) + 1];
  let on = false;
  el.innerHTML = `<header class="top"><p><a href="#/writing/essays">Model esselər</a></p><h1>${esc(label(t))}${TOPIC[t.topic] ? `: ${TOPIC[t.topic]}` : ''}</h1><p>${words(m.model)} söz</p></header><div class="work"><div><div class="prompt en">${esc(t.q)}</div>${t.n === 1 ? chart(t) : ''}<p class="row"><a class="btn" href="#/writing/${t.id}">Özüm yazım</a>${nx ? `<a class="btn ghost" href="#/writing/model/${nx.id}">Növbəti esse</a>` : ''}</p></div><div>${modelHtml(m)}<p class="row"><button class="ghost small" id="rd">Oxut</button></p></div></div>`;
  $('#rd').onclick = async e => { if (on) { on = false; hush(); return; } on = true; e.target.textContent = 'Dayandır'; for (const s of m.model.match(/[^.!?]+[.!?]+\s*/g) || []) { if (!on) break; await speak(s); } on = false; if (e.target.isConnected) e.target.textContent = 'Oxut'; };
  return () => { on = false; hush(); };
}

async function find(id) {
  const t = await taskBy(id), q = S.draft[`w:${id}`]?.q;
  if (!t && !q) throw new Error('Belə tapşırıq yoxdur.');
  return t || { id, n: 2, kind: 'Öz mövzun', q };
}
/* the tutor and the student write the answer together, sentence by sentence */
async function pair(el, id) {
  const t = await find(id), key = `c:${id}`;
  return together(el, {
    key, title: 'AI ilə birlikdə yaz', lead: 'Hər addımda bir cümlə yazırsan. AI oxuyur, səhvini və balını deyir, necə 7.5-ə qaldırmağı göstərir, sonra növbəti cümləyə keçirsiniz.',
    back: `#/writing/${id}`, note: `Writing: birlikdə yazdığımız, ${t.t || label(t)}`, min: min(t), steps: steps(planFor(t)),
    about: `IELTS Writing Task ${t.n === 2 ? 2 : 1}.\nTASK: ${t.q}${t.n === 1 ? `\nDATA: ${JSON.stringify(t.data)}` : ''}`,
    left: `<div class="prompt en">${esc(t.q)}</div>${t.n === 1 ? chart(t) : ''}`,
    finish: [['Saxla və tam qiymətləndir', x => keepEssay(t, x, key)], ['Özüm davam etdirim', x => { S.draft[`w:${id}`] = { used: 0, ...S.draft[`w:${id}`], text: x }; save(); location.hash = `#/writing/${id}`; }]]
  });
}

async function task(el, id) {
  const key = `w:${id}`;
  let t = await taskBy(id);
  if (!t && S.draft[key]?.q) t = { id, n: 2, kind: 'Öz mövzun', q: S.draft[key].q };
  if (!t) throw new Error('Belə tapşırıq yoxdur.');
  const d = (S.draft[key] ||= { text: '', used: 0 }), lim = t.n === 2 ? 2400 : 1200;
  let on = false, busy = false;
  el.innerHTML = `<div class="exambar"><h1>${t.n === 2 ? 'Writing Task 2' : t.n === 1 ? 'Writing Task 1' : 'General Task 1'}</h1><span class="timer" role="timer"></span><button id="fin">Bitir və saxla</button></div>
  <div class="partline en">You should spend about ${t.n === 2 ? 40 : 20} minutes on this task. Write at least ${min(t)} words.</div><div class="work"><div><div class="prompt en">${esc(t.q)}</div>${t.n === 1 ? chart(t) : ''}
    <div class="helper"><div><b>AI ilə birlikdə yaz</b><p>Bir cümlə yazırsan, AI oxuyur, düzəldir və balı necə qaldıracağını deyir. Sonra növbəti cümlə.</p></div><a class="btn" href="#/writing/with/${id}">${S.draft[`c:${id}`]?.s.length ? 'Davam et' : 'Başla'}</a></div>
    <p class="row">${t.has ? '<button class="ghost small" id="mod">Model cavab</button>' : ''}<a class="btn ghost small" href="#/strategy/${t.n === 2 ? 's-w2' : 's-w1'}">Strategiya</a><button class="ghost small" id="idea">Fikir tapmağa kömək</button></p><div id="model"></div></div>
  <div><textarea id="essay" class="en" spellcheck="false" aria-label="Cavabın" placeholder="Cavabını bura yaz">${esc(d.text)}</textarea><p class="row between"><span id="cnt"></span><span class="row"><button class="ghost small" id="chk">Səhvləri yoxla</button><button class="small" id="ai">AI ilə qiymətləndir</button></span></p><div id="out" aria-live="polite"></div></div></div>`;
  const ta = $('#essay'), tm = $('.timer', el), out = $('#out');
  const paint = () => {
    const n = words(d.text), left = lim - d.used;
    $('#cnt').innerHTML = `<b class="score">${n}</b> söz${n < min(t) ? `, minimuma ${min(t) - n} qalıb` : ''}`;
    tm.textContent = left >= 0 ? mmss(left) : `+${mmss(-left)}`;
    tm.classList.toggle('low', left < 180);
  };
  paint();
  ta.oninput = () => { d.text = ta.value; on = true; save(); paint(); };
  const tick = setInterval(() => { if (on) { d.used++; paint(); if (d.used % 10 === 0) save(); } }, 1000);
  paint();
  const keep = grade => {
    const e = { id: uid(), task: id, n: t.n, q: t.q, text: d.text, date: day(), used: d.used, grade };
    S.essays.unshift(e);
    S.essays = S.essays.slice(0, 150);
    track('writing');
    delete S.draft[key];
    save();
    return e;
  };
  async function submit(grade, force) {
    if (!force && words(d.text) < 20) return toast('Əvvəl cavabını yaz.');
    if (!force && words(d.text) < min(t) && !await ask(`Cəmi ${words(d.text)} söz var, minimum ${min(t)}. Yenə də bitirək?`, 'Bitir', 'Davam et')) return;
    clearInterval(tick);
    const e = keep(grade);
    location.hash = `#/writing/essay/${e.id}`;
  }
  $('#fin').onclick = () => submit();
  $('#mod')?.addEventListener('click', async () => {
    if ($('#model').innerHTML) return void ($('#model').innerHTML = '');
    if (words(d.text) < 80 && !await ask('Əvvəl özün yazsan, model cavab daha çox öyrədər. Yenə də açaq?', 'Aç', 'Əvvəl yazım')) return;
    try { $('#model').innerHTML = `<div style="margin-top:12px">${modelHtml(await modelOf(t))}</div>`; } catch (x) { toast(x.message); }
  });
  $('#idea').onclick = () => openDock(`Bu Writing tapşırığı üçün fikir və plan ver, amma esseni mənim yerimə yazma. Hər tərəf üçün 2 arqument, 6 faydalı söz birləşməsi və abzas planı: "${t.q}"`);
  $('#chk').onclick = async e => {
    if (words(d.text) < 5) return toast('Əvvəl bir neçə cümlə yaz.');
    e.target.disabled = true;
    out.innerHTML = '<p class="mute">Yoxlanılır</p>';
    const txt = d.text, { by, list } = await check(txt), tips = style(txt, min(t));
    out.innerHTML = `<h3 style="margin:18px 0 8px">${list.length ? `${list.length} yer yoxla` : 'Aşkar səhv tapılmadı'}</h3><p class="mute">Mənbə: ${esc(by)}. Bu yoxlama hər səhvi tapmır, dəqiq qiymət üçün AI-dən istifadə et.</p>${list.length ? `<div class="essay en">${marked(txt, list)}</div>${fixes(list)}` : ''}${tips.length ? `<h4>Üslub və quruluş</h4><ul>${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
    e.target.disabled = false;
  };
  $('#ai').onclick = async e => {
    if (busy) return;
    if (words(d.text) < 40) return toast('AI qiyməti üçün ən azı 40 söz yaz.');
    busy = true;
    e.target.disabled = true;
    out.innerHTML = '<p class="mute">Examiner oxuyur. Bir dəqiqəyə qədər çəkə bilər.</p>';
    try {
      const j = await grade(t.q + (t.n === 1 && t.data ? `\nDATA: ${JSON.stringify(t.data)}` : ''), d.text, t.n);
      result('writing', Number(j.overall), { id, full: words(d.text) >= min(t) });
      learn(j, 'writing', `w:${id}`);
      clearInterval(tick);
      const x = keep(j);
      if (el.isConnected) location.hash = `#/writing/essay/${x.id}`; else toast('Essen qiymətləndirildi. Writing bölməsində bax.');
    } catch (x) { out.innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən yoxla, mətnin yerindədir.' : x.message)}</p>`; e.target.disabled = false; }
    busy = false;
  };
  return () => clearInterval(tick);
}
export async function grade(q, text, n) {
  const j = await ai.gradeEssay(q, text, n);
  const b = Object.values(j?.bands || {}).map(Number);
  if (b.length !== 4 || b.some(isNaN)) throw new SyntaxError('grade');
  j.overall = overall(b);
  return j;
}

async function essay(el, id) {
  const e = S.essays.find(x => x.id === id);
  if (!e) throw new Error('Bu esse tapılmadı.');
  const t = await taskBy(e.task);
  el.innerHTML = `<header class="top"><h1>Essen</h1><p>${e.date}, ${words(e.text)} söz, ${mmss(e.used)}</p></header><div id="hp"></div><div class="work"><div><div class="prompt en">${esc(e.q)}</div>${t?.n === 1 ? `<details><summary>Diaqram</summary>${chart(t)}</details>` : ''}<div class="essay en" id="tx">${esc(e.text)}</div><p class="row" style="margin-top:18px"><a class="btn ghost small" href="#/writing/${e.task}">Yenidən yaz</a>${t?.has ? `<a class="btn ghost small" href="#/writing/model/${t.id}">Model cavab</a>` : ''}<button class="ghost small" id="del">Sil</button></p></div><div id="g"></div></div>`;
  const show = () => {
    const errs = e.grade?.errors?.length || 0;
    $('#tx').innerHTML = e.grade ? marked(e.text, (e.grade.errors || []).filter(x => x.wrong).map(x => { const a = e.text.indexOf(x.wrong); return { ...x, a, b: a + x.wrong.length }; }).filter(x => x.a >= 0).sort((x, y) => x.a - y.a)) : esc(e.text);
    $('#hp').innerHTML = e.grade ? `<div class="helper"><div><b>${errs ? `${errs} səhvi birlikdə düzəldək` : 'Esseni gücləndirək'}</b><p>Köməkçi hər səhvi öz cümləndə göstərir, əvvəl özün düzəldirsən, sonra qaydanı görürsən. Sonda ən zəif abzası yenidən yazırsan.</p></div><button id="help">Köməkçi ilə başla</button></div>` : '';
    $('#g').innerHTML = e.grade ? `<h2>AI ilə işlə</h2>${gradeHtml(e.grade)}` : '<p>Bu esse hələ qiymətləndirilməyib.</p><button id="ai">AI ilə qiymətləndir</button><div id="msg"></div>';
    if (e.grade) aiBox($('#g'), { title: 'Bu esse haqqında soruş', keep: { key: `e:${e.id}`, title: `Writing Task ${e.n}: AI məsləhətləri` }, quick: ['Balım niyə bu qədərdir?', 'Girişimi band 8 səviyyəsində necə yazım?', 'Ən zəif arqumentimi gücləndir', '7.5 üçün nə çatmır?'], ctx: () => `IELTS Writing Task ${e.n}. TASK: ${e.q}\nSTUDENT ESSAY: ${e.text}\nGRADE: ${JSON.stringify(e.grade.bands)} overall ${e.grade.overall}. ${e.grade.summary}` });
    $('#help')?.addEventListener('click', () => { $('#hp').innerHTML = ''; coachText($('#g'), { errors: e.grade.errors, upgrade: e.grade.upgrade, text: e.text, rewrite: e.grade.rewrite, close: show }); $('#g').scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    $('#ai')?.addEventListener('click', async b => {
      b.target.disabled = true;
      $('#msg').innerHTML = '<p class="mute">Examiner oxuyur</p>';
      try {
        e.grade = await grade(e.q + (t?.n === 1 ? `\nDATA: ${JSON.stringify(t.data)}` : ''), e.text, e.n);
        result('writing', Number(e.grade.overall), { id: e.task });
        learn(e.grade, 'writing', `w:${e.task}`);
        if (el.isConnected) show();
      } catch (x) { $('#msg').innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən yoxla.' : x.message)}</p>`; b.target.disabled = false; }
    });
  };
  $('#del').onclick = async () => { if (await ask('Bu esse silinsin?', 'Sil')) { S.essays = S.essays.filter(x => x !== e); save(); location.hash = '#/writing/mine'; } };
  show();
}
