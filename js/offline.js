import { $, $$, esc } from './util.js';

/* list of audio groups that can be kept on the device */
export async function offline(list, msg) {
  if (!('caches' in window)) { msg.textContent = 'Bu brauzer offline saxlamanı dəstəkləmir (sayt https ilə açılmalıdır).'; return; }
  const groups = await fetch('data/offline.json').then(r => r.json()), c = await caches.open('media');
  const abs = u => new URL(u, location.href.split('#')[0]).href;
  const load = async (g, todo) => {
    let n = g.files.length - todo.length;
    const worker = async () => {
      while (todo.length) {
        const u = todo.shift(), r = await fetch(u, { cache: 'reload' });
        if (!r.ok) throw new Error(u);
        await c.delete(u, { ignoreSearch: true });
        await c.put(u, r);
        msg.textContent = `${g.t}: ${++n} / ${g.files.length}`;
      }
    };
    try {
      await Promise.all([worker(), worker(), worker()]);
      msg.textContent = `${g.t}: hazırdır, offline işləyir.`;
    } catch (x) {
      todo.length = 0;
      msg.textContent = x.name === 'QuotaExceededError' ? 'Cihazda yer çatmır.' : 'Yükləmə yarımçıq qaldı. Yenidən bas, qaldığı yerdən davam edəcək.';
    }
  };
  const draw = async () => {
    const have = new Set((await c.keys()).map(k => k.url));
    list.innerHTML = groups.map((g, i) => {
      const n = g.files.filter(f => have.has(abs(f))).length, all = n === g.files.length;
      return `<li class="${all ? 'done' : ''}"><div class="item"><span class="check"></span><span class="t"><b style="text-decoration:none">${esc(g.t)}</b><small>${g.mb} MB, ${n}/${g.files.length} fayl cihazdadır</small></span>${all ? '' : `<button class="small" data-get="${i}">Yüklə</button>`}${n ? `<button class="ghost small" data-off="${i}">Yer boşalt</button>` : ''}</div></li>`;
    }).join('');
    $$('[data-get]', list).forEach(b => (b.onclick = async () => {
      const g = groups[b.dataset.get];
      $$('button', list).forEach(x => (x.disabled = true));
      await load(g, g.files.filter(f => !have.has(abs(f))));
      if (list.isConnected) draw();
    }));
    $$('[data-off]', list).forEach(b => (b.onclick = async () => {
      for (const f of groups[b.dataset.off].files) await c.delete(f, { ignoreSearch: true });
      draw();
    }));
  };
  draw();
}
