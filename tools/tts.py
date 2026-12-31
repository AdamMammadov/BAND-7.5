"""Builds the listening audio with Kokoro TTS (Apache 2.0) and writes the time of every spoken line.

usage: python tools/tts.py MODEL_DIR WORKER WORKERS [--watch]
Reads data/l/*.json and data/listening*.js, writes audio/ID-PART.mp3 and audio/t/ID-PART.json.
needs: pip install kokoro-onnx soundfile numpy, ffmpeg, node
"""
import os, glob, json, re, subprocess, sys, time, zlib
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro
from say import say

ROOT = Path(__file__).resolve().parent.parent
SR = 24000
VERSION = 3
silence = lambda sec: np.zeros(int(SR * sec), dtype=np.float32)
# words a minute of every voice at speed 1, measured on the first recordings
NATURAL = dict(af_aoede=211, af_bella=196, af_heart=201, af_kore=191, af_nova=217, af_sarah=202, am_eric=235, am_fenrir=207, am_liam=229, am_michael=181, am_puck=204,
               bf_alice=211, bf_emma=210, bf_isabella=213, bf_lily=214, bm_daniel=223, bm_fable=217, bm_george=187, bm_lewis=183)
PACE = dict(A1=125, A2=138, B1=150)  # inside a sentence
EXAM = 186  # with the pauses a full test comes to about 165


def sentences(t):
    out = []
    for s in re.split(r"(?<=[.!?])\s+(?=[A-Z\"'‘“])", t):
        if out and (len(out[-1].split()) < 4 or re.search(r"\b(Mr|Mrs|Ms|Dr|St|No)\.$", out[-1])): out[-1] += " " + s
        else: out.append(s)
    return out


def items():
    for f in sorted(glob.glob(str(ROOT / "next" / "L??.json"))):
        try: t = json.loads(Path(f).read_text())
        except (ValueError, FileNotFoundError): continue
        for i, part in enumerate(t["parts"], 1): yield f"{t['id']}-{i}", part, EXAM
    for f in sorted(glob.glob(str(ROOT / "data" / "l" / "*.json")), key=lambda f: ("L34" > Path(f).stem, f)) + sorted(glob.glob(str(ROOT / "data" / "pod" / "*.json"))):
        t = json.loads(Path(f).read_text())
        if re.match(r"L\d", t["id"]): continue
        for i, part in enumerate(t["parts"], 1):
            yield f"{t['id']}-{i}", part, PACE.get((t.get("level") or "")[:2], 172)
    js = "Promise.all(['-levels'].map(n=>import('./data/listening'+n+'.js'))).then(m=>console.log(JSON.stringify(m.flatMap(x=>Object.values(x).flat()))))"
    for t in json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout):
        for i, part in enumerate(t["parts"], 1):
            yield f"{t['id']}-{i}", part, PACE.get((t.get("level") or "")[:2], 162)


def build(tts, part, pace, out):
    chunks, times, pos, prev = [silence(0.6)], [], 0.6, None
    for raw in part["script"].strip().splitlines():
        line = raw.strip()
        pause = re.fullmatch(r"\[p(\d+)\]", line)
        if pause:
            chunks.append(silence(int(pause[1]))); pos += int(pause[1]); prev = None; continue
        who, text = line.split(": ", 1)
        voice, gap = part["voices"][who], 0.7 if who == prev else 0.35
        speed = max(0.7, min(1.0, pace / NATURAL.get(voice, 205)))
        chunks.append(silence(gap)); start = pos = pos + gap
        for k, one in enumerate(sentences(text)):
            audio, sr = tts.create(say(one), voice=voice, speed=speed, lang="en-gb" if voice[0] == "b" else "en-us")
            assert sr == SR
            if k: chunks.append(silence(0.28)); pos += 0.28
            chunks.append(audio.astype(np.float32)); pos += len(audio) / SR
        times.append([round(start, 2), round(pos, 2)]); prev = who
    chunks.append(silence(1))
    wav = out.with_suffix(".wav")
    sf.write(wav, np.concatenate(chunks), SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-ac", "1", "-b:a", "32k", str(out) + ".tmp.mp3"], check=True)
    wav.unlink(); Path(str(out) + ".tmp.mp3").rename(out)
    return times


def paths(k):
    if re.match(r"L\d", k): return ROOT / "next" / f"{k}.mp3", ROOT / "next" / f"{k}.json"
    return ROOT / "audio" / f"{k}.mp3", ROOT / "audio" / "t" / f"{k}.json"


def fresh(k, part):
    mp3, t = paths(k)
    if not (t.exists() and mp3.exists()): return False
    j = json.loads(t.read_text())
    return j.get("v", 1) > 1 and j.get("h") == zlib.crc32(part["script"].encode())


def main():
    d, me, total = Path(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    opt = ort.SessionOptions(); opt.intra_op_num_threads = max(1, (os.cpu_count() or 4) // total); opt.inter_op_num_threads = 1
    tts = Kokoro.from_session(ort.InferenceSession(str(d / "model.onnx"), opt, providers=["CPUExecutionProvider"]), str(d / "voices.bin"))
    (ROOT / "audio" / "t").mkdir(exist_ok=True)
    while True:
        todo = [x for n, x in enumerate(items()) if n % total == me and not fresh(x[0], x[1])]
        if not todo:
            if "--watch" not in sys.argv: break
            time.sleep(20); continue
        k, p, pace = todo[0]; t0 = time.time()
        mp3, times = paths(k)
        t = build(tts, p, pace, mp3)
        times.write_text(json.dumps(dict(v=VERSION, h=zlib.crc32(p["script"].encode()), t=t), separators=(",", ":")))
        print(k, round(t[-1][1]), "s audio", round(time.time() - t0), "s work", flush=True)


main()
