import { $, $$, esc, toast, icon } from '../util.js';
import { S, save, track } from '../store.js';
import { tests, fromAi } from '../tests.js';
import { partNums } from '../quiz.js';
import * as ai from '../ai.js';

const TOPICS = ['Animals and nature', 'History of an invention', 'Psychology', 'Cities and transport', 'Health and sport', 'Space', 'Language', 'Food and farming', 'Work and business', 'Art and museums', 'Climate and energy', 'Education'];
const SITS = ['Booking a hotel room', 'Renting a flat', 'Joining a gym', 'A guided tour of a museum', 'Students planning a project', 'A lecture about oceans', 'A lecture about sleep', 'Reporting a lost item', 'A job interview', 'A talk about a festival'];

export default async function (el, args, skill) {
  const all = (await tests()).filter(t => t.skill === skill), r = skill === 'reading';
  const best = (t, i) => S.seen[`${t.id}:${i}`];
  const row = (t, p, i) => {
    const b = best(t, i), n = partNums(p).length;
    return `<li class="${b ? 'done' : ''}"><a class="item" href="#/test/${t.id}/${i + 1}"><span class="check"></span><span class="t"><b class="en">${esc(r ? p.title : t.parts.length > 1 ? p.title : t.title)}</b><small>${n} sual${t.parts.length === 1 && !r ? `, ${esc(p.title)}` : ''}</small></span>${t.parts.length === 1 ? `<span class="lvl">${esc(t.level)}</span>` : ''}${b ? `<span class="score">${b.r}/${b.n}</span>` : ''}</a></li>`;
  };
  const full = all.filter(t => t.kind === 'full'), lv = all.filter(t => !t.kind && !t.ai), gen = all.filter(t => t.ai);
  el.innerHTML = `<header class="top"><h1>${r ? 'Reading' : 'Listening'}</h1><p>${r ? 'Mətndə istənilən sözə toxun: tərcümə açılır. İmtahan rejimində tərcümə bağlıdır.' : 'Məşq rejimində geri qayıda, yavaşlada və mətni sətir-sətir izləyə bilərsən. İmtahan rejimində səs bir dəfə gedir.'}</p></header>
  <div class="grid2"><div>${full.map(t => `<section class="blk"><div class="row between"><h2 class="en">${esc(t.title)}</h2><a class="btn small" href="#/test/${t.id}/exam">Tam test, ${r ? 60 : 30} dəq</a></div><ul class="list">${t.parts.map((p, i) => row(t, p, i)).join('')}</ul></section>`).join('')}</div>
  <div><section class="blk"><h2>Səviyyə üzrə</h2><ul class="list">${lv.map(t => row(t, t.parts[0], 0)).join('')}</ul></section>
  ${r ? '' : `<section class="blk"><h2>Diktə</h2><p>Cümləni eşit və yaz. Listening və yazılış üçün ən təsirli məşqdir.</p><div class="tags">${all.filter(t => !t.ai).map(t => `<a class="btn ghost small" href="#/dictation/${t.id}">${esc(t.title)}</a>`).join('')}</div></section>`}
  <section class="blk"><h2>AI ilə yeni test</h2><p>Mövzunu və səviyyəni seç. Hazır test cihazda qalır, sonra offline da həll edə bilərsən.</p>
    <form id="gen"><label class="f"><span>Mövzu</span><input type="text" id="g-topic" list="tl" value="${(r ? TOPICS : SITS)[Math.floor(Math.random() * 10)]}"><datalist id="tl">${(r ? TOPICS : SITS).map(t => `<option>${t}`).join('')}</datalist></label>
    <label class="f"><span>Səviyyə</span><select id="g-lvl">${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => `<option ${l === (S.level || 'B2') ? 'selected' : ''}>${l}</option>`).join('')}</select></label><button>Test yarat</button> <span id="g-msg" class="mute"></span></form>
    ${gen.length ? `<ul class="list" style="margin-top:18px">${gen.map(t => row(t, t.parts[0], 0).replace('</a></li>', `</a><button class="link" data-del="${t.id}" style="margin:0 0 10px 38px">Sil</button></li>`)).join('')}</ul>` : ''}</section></div></div>`;
  $('#gen').onsubmit = async e => {
    e.preventDefault();
    const b = $('#gen button'), m = $('#g-msg'), lvl = $('#g-lvl').value;
    b.disabled = true;
    m.className = 'mute';
    m.textContent = 'Yazılır, bir dəqiqəyə qədər çəkə bilər';
    try {
      const j = await (r ? ai.makeReading : ai.makeListening)($('#g-topic').value, lvl);
      const t = fromAi(j, skill, lvl);
      ai.saveGen(t);
      if (el.isConnected) location.hash = `#/test/${t.id}/1`; else toast('Yeni test hazırdır');
    } catch (x) { m.className = 'bad'; m.textContent = x instanceof SyntaxError ? 'AI səhv formatda cavab verdi. Yenidən yoxla.' : x.message; }
    b.disabled = false;
  };
  $$('[data-del]', el).forEach(b => (b.onclick = () => { S.gen = S.gen.filter(g => g.id !== b.dataset.del); save(); b.closest('li').remove(); }));
}
