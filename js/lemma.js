const IRR = {};
`be am is are was were been being|have has had having|do does did done|go went gone|say said|get got gotten|make made|know knew known|think thought|take took taken|see saw seen|come came|give gave given|find found|tell told|become became|leave left|feel felt|bring brought|begin began begun|keep kept|hold held|write wrote written|stand stood|hear heard|mean meant|meet met|run ran|pay paid|sit sat|speak spoke spoken|lie lay lain|lead led|grow grew grown|lose lost|fall fell fallen|send sent|build built|understand understood|draw drew drawn|break broke broken|spend spent|rise rose risen|drive drove driven|buy bought|wear wore worn|choose chose chosen|seek sought|throw threw thrown|catch caught|deal dealt|win won|forget forgot forgotten|sleep slept|sell sold|teach taught|fly flew flown|eat ate eaten|drink drank drunk|sing sang sung|swim swam swum|ring rang rung|shake shook shaken|steal stole stolen|freeze froze frozen|hide hid hidden|bite bit bitten|blow blew blown|strike struck|stick stuck|dig dug|feed fed|fight fought|shoot shot|sink sank sunk|spring sprang sprung|swing swung|hang hung|bend bent|lend lent|bind bound|bear bore borne|tear tore torn|swear swore sworn|wake woke woken|ride rode ridden|slide slid|shine shone|sweep swept|weep wept|creep crept|leap leapt|learn learnt|burn burnt|dream dreamt|spell spelt|spill spilt|spoil spoilt|smell smelt|light lit|show shown|sew sewn|saw sawn|mistake mistook mistaken|undertake undertook undertaken|overcome overcame|arise arose arisen|withdraw withdrew withdrawn|flee fled|cling clung|spin spun|forgive forgave forgiven|man men|woman women|child children|person people|foot feet|tooth teeth|mouse mice|goose geese|life lives|knife knives|wife wives|leaf leaves|half halves|shelf shelves|thief thieves|wolf wolves|loaf loaves|analysis analyses|crisis crises|basis bases|phenomenon phenomena|criterion criteria|hypothesis hypotheses|good better best|bad worse worst|far further furthest farther|little less least|many more most|not n't|will would 'll|can could cannot|may might|shall should|i me my mine|he him his|she her hers|it its|we us our ours|they them their theirs|this these|that those|who whom whose|a an|die dying dies died|lie lying|tie tying`
  .split('|').forEach(l => { const [b, ...f] = l.split(' '); f.forEach(x => { (IRR[x] ||= []).push(b); }); });

export function lemmas(word) {
  const w = word.toLowerCase().replace(/[’‘]/g, "'").replace(/'s$|s'$|'(ll|ve|re|d|m)$/, m => (m === "s'" ? 's' : ''));
  const out = [w];
  const add = x => { if (x.length > 1 && !out.includes(x)) out.push(x); };
  if (/n't$/.test(w)) add({ "can't": 'can', "won't": 'will', "shan't": 'shall' }[w] || w.slice(0, -3));
  for (const x of out.slice()) (IRR[x] || []).forEach(b => out.includes(b) || out.push(b));
  const undouble = s => (/([bdfglmnprtz])\1$/.test(s) ? add(s.slice(0, -1)) : 0);
  if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/es$/.test(w)) add(w.slice(0, -2));
  if (/s$/.test(w) && !/ss$/.test(w)) add(w.slice(0, -1));
  if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/ed$/.test(w)) { add(w.slice(0, -1)); add(w.slice(0, -2)); undouble(w.slice(0, -2)); }
  if (/ing$/.test(w)) { const s = w.slice(0, -3); add(s); add(s + 'e'); undouble(s); }
  if (/ier$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/iest$/.test(w)) add(w.slice(0, -4) + 'y');
  if (/er$/.test(w)) { add(w.slice(0, -1)); add(w.slice(0, -2)); undouble(w.slice(0, -2)); }
  if (/est$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -3)); undouble(w.slice(0, -3)); }
  if (/ily$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/ly$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1) + 'e'); if (/ally$/.test(w)) add(w.slice(0, -4)); }
  if (/ness$/.test(w)) { add(w.slice(0, -4)); if (/iness$/.test(w)) add(w.slice(0, -5) + 'y'); }
  if (/^(un|re|non|over|mis)/.test(w)) for (const x of out.slice()) add(x.replace(/^(un|re|non|over|mis)-?/, ''));
  if (/isation|ising|ised?$|ises$|our/.test(w)) for (const x of out.slice()) add(x.replace('is', 'iz').replace('our', 'or'));
  return out;
}
