import { $, $$, esc, toast } from '../util.js';
import { S, save } from '../store.js';
import { tests, fromAi } from '../tests.js';
import { TAGS } from '../quiz.js';
import * as ai from '../ai.js';

const TOPICS = ['Animals and nature', 'History of an invention', 'Psychology', 'Cities and transport', 'Health and sport', 'Space', 'Language', 'Food and farming', 'Work and business', 'Art and museums', 'Climate and energy', 'Education'];
const SITS = ['Booking a hotel room', 'Renting a flat', 'Joining a gym', 'A guided tour of a museum', 'Students planning a project', 'A lecture about oceans', 'A lecture about sleep', 'Reporting a lost item', 'A job interview', 'A talk about a festival'];
const TABS = { full: 'Tam testlər', type: 'Sual növünə görə', level: 'Səviyyə üzrə', ai: 'AI ilə yeni test' };

export default async function (el, [tab = 'full', arg], skill) {
  if (!TABS[tab]) tab = 'full';
  const all = (await tests()).filter(t => t.skill === skill), r = skill === 'reading', base = `#/${skill}`;
  const seen = (t, i) => S.seen[`${t.id}:${i}`], full = all.filter(t => t.kind === 'full');
  const link = (t, i) => `#/test/${t.id}/${S.draft[`${t.id}:exam`] || !S.done[`${t.id}:exam`] || S.done[`${t.id}:${i + 1}`] ? i + 1 : 'exam'}`;
  const parts = full.flatMap(t => t.parts.map((p, i) => ({ t, p, i }))), solved = parts.filter(x => seen(x.t, x.i)).length;
  const row = ({ t, p, i }) => { const b = seen(t, i); return `<li class="${b ? 'done' : ''}"><a class="item" href="${link(t, i)}"><span class="check"></span><span class="t"><b class="en">${esc(p.title)}</b><small>${t.kind === 'full' ? `${esc(t.id)}, Part ${i + 1}, ` : ''}${p.n} sual: ${p.tags.map(x => TAGS[x] || x).join(', ')}</small></span>${t.kind === 'full' ? '' : `<span class="lvl">${esc(t.level)}</span>`}${b ? `<span class="score">${b.r}/${b.n}</span>` : ''}</a></li>`; };
  el.innerHTML = `<header class="top"><h1>${r ? 'Reading' : 'Listening'}</h1><p>${full.length} tam Academic test, ${parts.length} hissə. ${solved ? `${solved} hissəni həll etmisən.` : r ? 'Məşqdə istənilən sözə toxun, tərcümə açılır. Tam testdə real imtahan kimi bağlıdır.' : 'Məşqdə geri qayıda, yavaşlada bilərsən. Tam testdə səs bir dəfə gedir.'}</p></header>
  <div class="tags" role="tablist">${Object.entries(TABS).map(([k, t]) => `<a class="btn small ${k === tab ? '' : 'ghost'}" href="${base}/${k}" ${k === tab ? 'aria-current="page"' : ''}>${t}</a>`).join('')}${r ? '' : '<a class="btn small ghost" href="#/dictation">Diktə</a><a class="btn small ghost" href="#/pron/shadow">Təkrarlama</a>'}</div><div id="v"></div>`;
  const v = $('#v');

  if (tab === 'full') {
    const last = Object.keys(S.draft).find(k => full.some(t => k === `${t.id}:exam`) && Object.keys(S.draft[k].ans || {}).length);
    v.innerHTML = `${last ? `<p><a class="btn" href="#/test/${last.replace(':', '/')}">Yarımçıq testə davam et</a></p>` : ''}<div class="row filters"><label><input type="checkbox" id="un"> Yalnız həll olunmayanlar</label>${full.some(t => t.hard) ? '<label><input type="checkbox" id="hd"> Yalnız çətin testlər</label>' : ''}<label class="grow"><input type="search" id="q" placeholder="Mövzu axtar: dəmir yolu, sleep, art" aria-label="Mövzu axtar"></label></div><div class="tests"></div>`;
    const draw = () => {
      const un = $('#un').checked, hd = $('#hd')?.checked, q = $('#q').value.toLowerCase().trim();
      const list = full.filter(t => (!hd || t.hard) && (!un || t.parts.some((_, i) => !seen(t, i))) && (!q || t.parts.some(p => p.title.toLowerCase().includes(q)) || t.title.toLowerCase().includes(q)));
      $('.tests', el).innerHTML = list.map(t => { const ex = S.done[`${t.id}:exam`], n = t.parts.filter((_, i) => seen(t, i)).length, sc = t.parts.reduce((s, _, i) => s + (seen(t, i)?.r || 0), 0); return `<section class="tcard"><header><span class="no">${+t.id.slice(1) || t.id}</span><div class="t"><h3 class="en">${esc(t.title)}</h3><small>${t.hard ? '<b class="hard">Çətin</b>' : ''}${n === t.parts.length ? `${sc}/40 düzgün` : n ? `${n}/${t.parts.length} hissə həll olunub` : `40 sual, ${r ? 60 : t.hard ? 36 : 30} dəqiqə`}</small></div><a class="btn small ${ex ? 'ghost' : ''}" href="#/test/${t.id}/exam">${ex ? 'Nəticə' : 'Tam test'}</a></header><ol>${t.parts.map((p, i) => { const b = seen(t, i); return `<li><a href="${link(t, i)}"><span class="en">${esc(p.title)}</span><b>${b ? `${b.r}/${b.n}` : ''}</b></a></li>`; }).join('')}</ol></section>`; }).join('') || '<p class="mute">Bu şərtə uyğun test yoxdur.</p>';
    };
    $('#un').onchange = $('#q').oninput = draw;
    if ($('#hd')) $('#hd').onchange = draw;
    draw();
  }
  if (tab === 'type') {
    const cnt = {};
    parts.forEach(x => x.p.tags.forEach(k => (cnt[k] = (cnt[k] || 0) + 1)));
    const keys = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]), cur = keys.includes(arg) ? arg : null;
    const pc = k => { const s = S.stats[`${skill}:${k}`]; return s?.n >= 3 ? Math.round(s.last.reduce((a, b) => a + b, 0) / s.last.length * 100) : null; };
    v.innerHTML = cur ? `<h2>${TAGS[cur]}</h2><p><a href="${base}/type">Bütün növlər</a></p><ul class="list">${parts.filter(x => x.p.tags.includes(cur)).sort((a, b) => !!seen(a.t, a.i) - !!seen(b.t, b.i)).map(row).join('')}</ul>`
      : `<p>Zəif olduğun növü seç və yalnız onun olduğu hissələri həll et.</p><ul class="bars wide-b">${keys.map(k => { const p = pc(k); return `<li class="${p !== null && p < 60 ? 'low' : ''}"><a href="${base}/type/${k}">${TAGS[k] || k}</a><div class="bar"><i style="width:${p === null ? 0 : Math.max(3, p)}%"></i></div><span class="n">${p === null ? `<small>${cnt[k]} mətn</small>` : `${p}%`}</span></li>`; }).join('')}</ul>`;
  }
  if (tab === 'level') v.innerHTML = `<p>${r ? 'Qısa mətnlər' : 'Qısa dialoqlar'}, A1-dən C2-yə. Tam testlər ağır gəlirsə, buradan başla.</p><ul class="list" style="max-width:760px">${all.filter(t => !t.kind && !t.ai).map(t => row({ t, p: { ...t.parts[0], title: r ? t.parts[0].title : t.title }, i: 0 })).join('')}</ul>`;
  if (tab === 'ai') {
    const L = r ? TOPICS : SITS, gen = all.filter(t => t.ai);
    v.innerHTML = `<p>Mövzunu və səviyyəni seç. Hazır test cihazda qalır, sonra offline da həll edə bilərsən. AI testi insan tərəfindən yoxlanmır, ona görə bal üçün hazır testlərə üstünlük ver.</p><form id="gen" style="max-width:560px"><label class="f"><span>Mövzu</span><input type="text" id="g-topic" list="tl" value="${L[Math.floor(Math.random() * L.length)]}"><datalist id="tl">${L.map(t => `<option>${t}`).join('')}</datalist></label>
    <label class="f"><span>Səviyyə</span><select id="g-lvl">${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => `<option ${l === (S.level || 'B2') ? 'selected' : ''}>${l}</option>`).join('')}</select></label><button>Test yarat</button> <span id="g-msg" class="mute"></span></form>
    ${gen.length ? `<ul class="list" style="margin-top:22px;max-width:760px">${gen.map(t => row({ t, p: t.parts[0], i: 0 }).replace('</a></li>', `</a><button class="link" data-del="${t.id}" style="margin:0 0 10px 38px">Sil</button></li>`)).join('')}</ul>` : ''}`;
    $('#gen').onsubmit = async e => {
      e.preventDefault();
      const b = $('#gen button'), m = $('#g-msg'), lvl = $('#g-lvl').value;
      b.disabled = true;
      m.className = 'mute';
      m.textContent = 'Yazılır, bir dəqiqəyə qədər çəkə bilər';
      try {
        const t = fromAi(await (r ? ai.makeReading : ai.makeListening)($('#g-topic').value, lvl), skill, lvl);
        ai.saveGen(t);
        if (el.isConnected) location.hash = `#/test/${t.id}/1`; else toast('Yeni test hazırdır');
      } catch (x) { m.className = 'bad'; m.textContent = x instanceof SyntaxError ? 'AI səhv formatda cavab verdi. Yenidən yoxla.' : x.message; }
      b.disabled = false;
    };
    $$('[data-del]', el).forEach(b => (b.onclick = () => { S.gen = S.gen.filter(g => g.id !== b.dataset.del); save(); b.closest('li').remove(); }));
  }
}
