import { $, esc, words, toast, md } from '../util.js';
import { S, save } from '../store.js';
import { check, marked, fixes, learn } from '../check.js';
import { style } from '../rules.js';
import * as ai from '../ai.js';

export default function (el) {
  const d = (S.draft.check ||= { text: '' });
  el.innerHTML = `<header class="top"><h1>Mətn yoxlama</h1><p>İstənilən ingiliscə mətni yapışdır: qrammatika, artikl, ön söz, yazılış və üslub yoxlanılır. Offline olanda azərbaycanlıların tipik səhvləri üzrə qaydalar işləyir.</p></header>
  <div class="work"><div><textarea id="t" class="en" style="min-height:320px;font-size:17px" spellcheck="false" aria-label="Mətn">${esc(d.text)}</textarea><p class="row" style="margin-top:10px"><button id="go">Yoxla</button><button id="ai" class="ghost">AI ilə dərin yoxla</button><span class="mute" id="n"></span></p></div><div id="o" aria-live="polite"><p class="mute">Nəticə burada görünəcək.</p></div></div>`;
  const t = $('#t'), o = $('#o'), cnt = () => { $('#n').textContent = `${words(t.value)} söz`; };
  t.oninput = () => { d.text = t.value; save(); cnt(); };
  cnt();
  $('#go').onclick = async e => {
    if (!t.value.trim()) return toast('Əvvəl mətn yaz.');
    e.target.disabled = true;
    o.innerHTML = '<p class="mute">Yoxlanılır</p>';
    const x = t.value, { by, list } = await check(x), tips = style(x);
    o.innerHTML = `<h2>${list.length ? `${list.length} yer yoxla` : 'Aşkar səhv tapılmadı'}</h2><p class="mute">Mənbə: ${esc(by)}</p><div class="essay en">${marked(x, list)}</div>${fixes(list)}${tips.length ? `<h3 style="margin:18px 0 8px">Üslub</h3><ul>${tips.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}`;
    e.target.disabled = false;
  };
  $('#ai').onclick = async e => {
    if (!t.value.trim()) return toast('Əvvəl mətn yaz.');
    e.target.disabled = true;
    o.innerHTML = '<p class="mute">AI oxuyur</p>';
    try {
      const j = await ai.checkText(t.value.slice(0, 8000));
      if (words(t.value) >= 30) learn(j, 'writing', 'check');
      o.innerHTML = `<h2>Düzəldilmiş mətn</h2><div class="essay en">${esc(j.fixed)}</div><h3 style="margin:20px 0 6px">${j.errors?.length ? 'Səhvlər' : 'Səhv tapılmadı'}</h3>${fixes(j.errors || [])}`;
    } catch (x) { o.innerHTML = `<p class="bad">${esc(x instanceof SyntaxError ? 'AI cavabı natamam gəldi. Yenidən yoxla.' : x.message)}</p>`; }
    e.target.disabled = false;
  };
}
