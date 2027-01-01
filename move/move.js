import { S, load, backup } from './js/store.js';
import { day } from './js/util.js';
import * as cloud from './js/sync.js';

const NEW = 'https://adammammadov.github.io/BAND-7.5/';
const box = document.querySelector('#box'), old = location.hash;
const go = hash => location.replace(NEW + hash);

function save() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([backup()], { type: 'application/json' }));
  a.download = `band75-${day()}.json`;
  a.click();
}
function say(html) {
  box.innerHTML = html;
  box.querySelector('#save')?.addEventListener('click', save);
  box.querySelector('#again')?.addEventListener('click', move);
}

/* the last changes are sent first, then the new address opens already joined */
async function move() {
  say('<p>Son nəticələrin göndərilir, sonra yeni ünvan özü açılacaq.</p>');
  await cloud.sync();
  if (cloud.info.state === 'on') return go(new URL(cloud.pairUrl()).hash);
  say(`<p class="bad"></p><p>Nəticələrin bu cihazda durur, heç nə itməyib.</p><p><button id="again">Yenidən yoxla</button><button id="save">Nüsxəni yüklə</button><a class="btn" href="${NEW}">Yeni ünvanı aç</a></p>`);
  box.querySelector('.bad').textContent = cloud.info.msg;
}

if (old.startsWith('#/sync/')) go(old);
else {
  /* an address with an open test holds back news from other devices */
  history.replaceState(null, '', './');
  await load();
  await cloud.start(() => 0);
  if (cloud.linked()) move();
  else if (S.hist.length || S.notes.length || Object.keys(S.cards).length || Object.keys(S.gram).length) say(`<p>Bu cihaz digərləri ilə qoşulmayıb. Nəticələrini itirməmək üçün nüsxəni yüklə, yeni ünvanda Ayarlar, "Ehtiyat nüsxə", "Bərpa et" ilə aç.</p><p><button id="save">Nüsxəni yüklə</button><a class="btn" href="${NEW}">Yeni ünvanı aç</a></p>`);
  else go('');
}
