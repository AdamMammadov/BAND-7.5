import { S } from './store.js';
import { toast } from './util.js';

let voices = [];
const sy = window.speechSynthesis;
const readVoices = () => { voices = sy ? sy.getVoices().filter(v => /^en/i.test(v.lang)) : []; };
readVoices();
sy?.addEventListener?.('voiceschanged', readVoices);

function pick(lang, sex) {
  const l = voices.filter(v => v.lang.replace('_', '-').startsWith(lang));
  const pool = l.length ? l : voices;
  const f = /female|sonia|libby|susan|hazel|kate|serena|martha|zira|jenny|aria|samantha|google uk english female/i, m = /\bmale|ryan|george|daniel|arthur|guy|david|mark|oliver|google uk english male/i;
  if (sex) { const x = pool.find(v => (sex === 'f' ? f : m).test(v.name) && !(sex === 'm' && /female/i.test(v.name))); if (x) return x; }
  return pool.find(v => /natural|google|enhanced|premium/i.test(v.name)) || pool[0];
}
/* 1x is 150 words a minute, the pace of the exam: the real pace of every voice is measured while it reads */
const PACE = 150;
export function speak(text, { rate = S.set.rate, sex, lang = S.set.voice } = {}) {
  if (!sy) { toast('Bu brauzer mətni səsləndirə bilmir.'); return Promise.resolve(); }
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(text);
    const v = pick(lang, sex);
    if (v) u.voice = v;
    u.lang = v?.lang || lang;
    const all = (S.set.wpm ||= {}), id = v?.name || 'default', n = text.trim().split(/\s+/).length;
    let t0 = 0;
    u.rate = Math.max(0.4, Math.min(2, rate * PACE / (all[id] || 180)));
    u.onstart = () => { t0 = performance.now(); };
    if (sex && !v) u.pitch = sex === 'f' ? 1.2 : 0.8;
    u.onerror = () => res();
    u.onend = () => {
      const w = t0 && n >= 10 ? n / ((performance.now() - t0) / 60000) / u.rate : 0;
      if (w > 110 && w < 300) all[id] = Math.round((all[id] || 180) * 0.6 + w * 0.4);
      res();
    };
    sy.speak(u);
  });
}
export const hush = () => sy?.cancel();

let ctx;
/* onLevel gets the loudness ten times a second */
export async function record({ onLevel } = {}) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  let meter = 0, node;
  if (onLevel) try {
    ctx ||= new AudioContext();
    ctx.resume?.();
    const an = ctx.createAnalyser(), buf = new Float32Array(1024);
    an.fftSize = 1024;
    node = ctx.createMediaStreamSource(stream);
    node.connect(an);
    meter = setInterval(() => { an.getFloatTimeDomainData(buf); onLevel(Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length)); }, 100);
  } catch { /* the recording works without a meter */ }
  const rec = new MediaRecorder(stream);
  const chunks = [];
  rec.ondataavailable = e => chunks.push(e.data);
  rec.start(500);
  return {
    stop: () => new Promise(ok => {
      rec.onstop = () => { clearInterval(meter); node?.disconnect(); stream.getTracks().forEach(t => t.stop()); ok(new Blob(chunks, { type: rec.mimeType })); };
      rec.stop();
    })
  };
}
export async function wav(blob, rate = 16000) {
  ctx ||= new AudioContext();
  const src = await ctx.decodeAudioData(await blob.arrayBuffer());
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(src.duration * rate)), rate);
  const n = off.createBufferSource();
  n.buffer = src;
  n.connect(off.destination);
  n.start();
  const pcm = (await off.startRendering()).getChannelData(0);
  const buf = new DataView(new ArrayBuffer(44 + pcm.length * 2));
  const str = (o, s) => [...s].forEach((c, i) => buf.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); buf.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVEfmt ');
  buf.setUint32(16, 16, true); buf.setUint16(20, 1, true); buf.setUint16(22, 1, true);
  buf.setUint32(24, rate, true); buf.setUint32(28, rate * 2, true); buf.setUint16(32, 2, true); buf.setUint16(34, 16, true);
  str(36, 'data'); buf.setUint32(40, pcm.length * 2, true);
  pcm.forEach((x, i) => buf.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true));
  return new Blob([buf], { type: 'audio/wav' });
}
export const base64 = blob => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.readAsDataURL(blob); });

export function dictate(onText, onEnd) {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) return null;
  const r = new R();
  r.lang = S.set.voice;
  r.continuous = true;
  r.interimResults = true;
  let fin = '';
  r.onresult = e => {
    let tmp = '';
    for (let i = e.resultIndex; i < e.results.length; i++) e.results[i].isFinal ? (fin += e.results[i][0].transcript + ' ') : (tmp += e.results[i][0].transcript);
    onText(fin + tmp, fin);
  };
  r.onend = () => onEnd?.(fin);
  r.onerror = e => onEnd?.(fin, e.error);
  r.start();
  return r;
}
