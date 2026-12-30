import { esc } from './util.js';
import { addError, mark, save } from './store.js';
import { autoNote } from './auto.js';
import { rules } from './rules.js';
import { ERR } from './views/home.js';

const TAG = { TYPOS: 'spelling', PUNCTUATION: 'punctuation', CASING: 'spelling', TYPOGRAPHY: 'punctuation', COLLOCATIONS: 'collocation', CONFUSED_WORDS: 'word-choice' };
const AZ = { spelling: 'Yazılış səhvi.', punctuation: 'Durğu işarəsi.', collocation: 'Söz birləşməsi.', 'word-choice': 'Söz seçimi.', sentence: 'Qrammatika.' };

export async function languageTool(text) {
  const r = await fetch('https://api.languagetool.org/v2/check', { method: 'POST', body: new URLSearchParams({ language: 'en-GB', text: text.slice(0, 18000) }), signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error('LanguageTool cavab vermədi');
  return (await r.json()).matches.filter(m => m.rule.id !== 'WHITESPACE_RULE' && m.rule.issueType !== 'locale-violation').map(m => {
    const tag = TAG[m.rule.category.id] || 'sentence';
    return { a: m.offset, b: m.offset + m.length, wrong: text.slice(m.offset, m.offset + m.length), right: m.replacements[0]?.value || '', why: `${AZ[tag]} ${m.shortMessage || m.message}`, tag, en: true };
  });
}
export async function check(text) {
  const own = rules(text);
  let extra = [], by = 'offline qaydalar';
  if (navigator.onLine) try { extra = await languageTool(text); by = 'offline qaydalar və LanguageTool'; } catch { by = 'offline qaydalar (LanguageTool cavab vermədi)'; }
  return { by, list: [...own, ...extra.filter(x => !own.some(o => x.a < o.b && x.b > o.a))].sort((x, y) => x.a - y.a) };
}
export function marked(text, list) {
  let i = 0, h = '';
  for (const e of list) { if (e.a < i) continue; h += esc(text.slice(i, e.a)) + `<mark data-tip="${esc(e.right ? `${e.right}. ${e.why}` : e.why)}">${esc(text.slice(e.a, e.b))}</mark>`; i = e.b; }
  return h + esc(text.slice(i));
}
export const fixes = list => list.length ? `<ul class="fix">${list.map(e => `<li><del class="en">${esc(e.wrong)}</del> ${e.right ? `<ins class="en">${esc(e.right)}</ins>` : ''}<small>${esc(e.why)}</small></li>`).join('')}</ul>` : '';

const NAMES = { task: 'Task', coherence: 'Coherence', lexical: 'Vocabulary', grammar: 'Grammar', fluency: 'Fluency', pronunciation: 'Pronunciation' };
export function gradeHtml(j) {
  const b = j.bands || {};
  return `<div class="bands"><div class="all"><b>${Number(j.overall).toFixed(1)}</b>ümumi (təxmini)</div>${Object.keys(b).map(k => `<div><b>${Number(b[k]).toFixed(1)}</b>${NAMES[k] || k}</div>`).join('')}</div>
    <p>${esc(j.summary)}</p>${Object.entries(j.criteria || {}).map(([k, t]) => `<p><b>${NAMES[k] || k}.</b> ${esc(t)}</p>`).join('')}
    ${j.transcript ? `<details open><summary>Dediklərin</summary><p class="en">${esc(j.transcript)}</p></details>` : ''}
    ${j.errors?.length ? `<h3 style="margin:22px 0 6px">Səhvlər</h3>${fixes(j.errors)}` : ''}
    ${j.upgrade?.length ? `<h3 style="margin:22px 0 6px">Daha güclü ifadələr</h3><div class="scroll"><table class="two">${j.upgrade.map(u => `<tr><td>${esc(u.from)}</td><td class="en"><b>${esc(u.to)}</b></td><td>${esc(u.az)}</td></tr>`).join('')}</table></div>` : ''}
    ${j.rewrite || j.sample ? `<h3 style="margin:22px 0 6px">${j.rewrite ? 'Zəif abzasın band 8 variantı' : 'Band 8 nümunə cavab'}</h3><p class="en essay">${esc(j.rewrite || j.sample)}</p>` : ''}
    ${j.next?.length ? `<h3 style="margin:22px 0 6px">Növbəti addımlar</h3><ol>${j.next.map(n => `<li>${esc(n)}</li>`).join('')}</ol>` : ''}`;
}
export function learn(j, kind, src) {
  const seen = new Set();
  for (const e of j.errors || []) {
    if (!e.wrong || !e.right) continue;
    seen.add(e.tag);
    addError({ src, kind, tag: e.tag, q: e.wrong, your: e.wrong, right: e.right, ex: e.why, fix: true });
  }
  for (const t of Object.keys(ERR)) if (t !== 'pronunciation' || kind === 'speaking') mark(`error:${t}`, seen.has(t) ? 0 : 1);
  autoNote(`x:${src}:${j.overall}`, `${kind === 'speaking' ? 'Speaking' : 'Writing'}: səhvlərim, band ${Number(j.overall).toFixed(1)}`, [...(j.errors || []).filter(e => e.wrong && e.right).map(e => ({ q: e.wrong, right: e.right, ex: e.why })), ...(j.upgrade || []).map(u => ({ q: u.from, right: u.to, ex: `daha güclü: ${u.az}` }))], { rule: (j.next || []).join(' ') });
  save();
}
