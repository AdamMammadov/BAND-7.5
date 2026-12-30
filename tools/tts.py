"""Builds the listening audio with Kokoro TTS (Apache 2.0) and writes the time of every spoken line.

usage: python tools/tts.py MODEL_DIR WORKER WORKERS [--watch]
Reads data/l/*.json and data/listening*.js, writes audio/ID-PART.mp3 and audio/t/ID-PART.json.
needs: pip install kokoro-onnx soundfile numpy, ffmpeg, node
"""
import glob, json, re, subprocess, sys, time, zlib
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro
from say import say

ROOT = Path(__file__).resolve().parent.parent
SR = 24000
silence = lambda sec: np.zeros(int(SR * sec), dtype=np.float32)


def items():
    for f in sorted(glob.glob(str(ROOT / "data" / "l" / "*.json"))) + sorted(glob.glob(str(ROOT / "data" / "pod" / "*.json"))):
        t = json.loads(Path(f).read_text())
        for i, part in enumerate(t["parts"], 1):
            yield f"{t['id']}-{i}", part


def build(tts, part, out):
    chunks, times, pos, prev = [silence(0.6)], [], 0.6, None
    for raw in part["script"].strip().splitlines():
        line = raw.strip()
        pause = re.fullmatch(r"\[p(\d+)\]", line)
        if pause:
            chunks.append(silence(int(pause[1]))); pos += int(pause[1]); continue
        who, text = line.split(": ", 1)
        voice, gap = part["voices"][who], 0.6 if who == prev else 0.35
        audio, sr = tts.create(say(text), voice=voice, speed=part.get("speed", 1.0), lang="en-gb" if voice[0] == "b" else "en-us")
        assert sr == SR
        chunks += [silence(gap), audio.astype(np.float32)]
        start = pos + gap; pos = start + len(audio) / SR
        times.append([round(start, 2), round(pos, 2)]); prev = who
    chunks.append(silence(1))
    wav = out.with_suffix(".wav")
    sf.write(wav, np.concatenate(chunks), SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-ac", "1", "-b:a", "32k", str(out) + ".tmp.mp3"], check=True)
    wav.unlink(); Path(str(out) + ".tmp.mp3").rename(out)
    return times


def main():
    d, me, total = Path(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    opt = ort.SessionOptions(); opt.intra_op_num_threads = 2; opt.inter_op_num_threads = 1
    tts = Kokoro.from_session(ort.InferenceSession(str(d / "model.onnx"), opt, providers=["CPUExecutionProvider"]), str(d / "voices.bin"))
    (ROOT / "audio" / "t").mkdir(exist_ok=True)
    while True:
        todo = [(k, p) for k, p in items() if zlib.crc32(k.encode()) % total == me and not (ROOT / "audio" / f"{k}.mp3").exists()]
        if not todo:
            if "--watch" not in sys.argv: break
            time.sleep(20); continue
        k, p = todo[0]; t0 = time.time()
        t = build(tts, p, ROOT / "audio" / f"{k}.mp3")
        (ROOT / "audio" / "t" / f"{k}.json").write_text(json.dumps(dict(h=zlib.crc32(p["script"].encode()), t=t), separators=(",", ":")))
        print(k, round(t[-1][1]), "s audio", round(time.time() - t0), "s work", flush=True)


main()
