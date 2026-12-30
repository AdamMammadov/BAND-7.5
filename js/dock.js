import { $, $$, esc, md, icon, day, uid } from './util.js';
import { S, save, track } from './store.js';
import * as ai from './ai.js';

const dock = $('#dock');
const QUICK = ['Bu səhifəni izah et', 'Bu gün nə işləyim?', 'Mənə 5 sual ver', 'Artikl qaydalarını sadə izah et'];
let tab = 'ai', busy = false;

export function openDock(msg) {
  dock.hidden = false;
  draw();
  if (msg) send(msg);
}
const close = () => { dock.hidden = true; $('#fab').focus(); };
dock.addEventListener('keydown', e => e.key === 'Escape' && close());

function draw() {
  dock.innerHTML = `<header><h2>${tab === 'ai' ? 'Müəllim' : 'Sürətli qeyd'}</h2><button class="ghost small" id="sw">${tab === 'ai' ? 'Qeyd yaz' : 'Müəllim'}</button><button class="link" id="cl" aria-label="Bağla">${icon('close')}</button></header>
  ${tab === 'ai' ? `<div class="chat" id="chat" aria-live="polite"></div><div class="quick">${QUICK.map(q => `<button class="ghost small">${q}</button>`).join('')}</div>
    <form class="say"><textarea id="ask-ai" placeholder="Sualını yaz, azərbaycanca və ya ingiliscə" aria-label="Müəllimə sual"></textarea><button>Göndər</button></form>`
    : `<div class="chat"><label class="f"><span>Bu səhifə haqqında qeyd</span><textarea id="qn" rows="12"></textarea></label><button id="qs">Dəftərə əlavə et</button></div>`}`;
  $('#cl').onclick = close;
  $('#sw').onclick = () => { tab = tab === 'ai' ? 'note' : 'ai'; draw(); };
  if (tab === 'note') {
    $('#qs').onclick = () => {
      const b = $('#qn').value.trim();
      if (!b) return;
      S.notes.unshift({ id: uid(), t: document.title.split(' | ')[0], b, d: day(), src: location.hash });
      track('notes');
      save();
      close();
    };
    $('#qn').focus();
    return;
  }
  list();
  $$('.quick button').forEach(b => (b.onclick = () => send(b.textContent)));
  const f = $('.say'), t = $('#ask-ai');
  f.onsubmit = e => { e.preventDefault(); const v = t.value.trim(); if (v) { t.value = ''; send(v); } };
  t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
  t.focus();
}
function list(wait) {
  const c = $('#chat');
  if (!c) return;
  c.innerHTML = (S.chat.length ? '' : `<div class="m bot"><p>Salam. Qayda soruş, cümləni yoxlat, "mənə reported speech izah et" yaz. Açıq səhifədə nə olduğunu da görürəm.</p>${ai.ready() ? '' : '<p><a href="#/settings">Ayarlarda</a> pulsuz Gemini açarını əlavə et ki, cavab verə bilim.</p>'}</div>`)
    + S.chat.slice(-40).map(m => `<div class="m ${m.r === 'user' ? 'me' : 'bot'}">${m.r === 'user' ? esc(m.t) : md(m.t)}</div>`).join('') + (wait ? '<div class="m bot mute">Yazır</div>' : '');
  c.scrollTop = c.scrollHeight;
}
async function send(t) {
  if (busy) return;
  busy = true;
  S.chat.push({ r: 'user', t });
  list(true);
  const hist = S.chat.slice(-11, -1).map(m => ({ role: m.r, parts: [{ text: m.t }] }));
  while (hist.length && hist[0].role !== 'user') hist.shift();
  try {
    const a = await ai.tutor(t, hist, `${document.title}\n${$('#main').innerText.slice(0, 5000)}`);
    S.chat.push({ r: 'model', t: a });
    track('tutor');
  } catch (e) {
    S.chat.pop();
    list();
    $('#chat')?.insertAdjacentHTML('beforeend', `<div class="m bot bad">${esc(e.message)}</div>`);
    const b = $('#ask-ai');
    if (b && !b.value) b.value = t;
    $('#chat')?.lastElementChild.scrollIntoView();
    busy = false;
    return;
  }
  S.chat = S.chat.slice(-60);
  save();
  busy = false;
  list();
}
