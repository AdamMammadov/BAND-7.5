"""Builds listening audio with Kokoro TTS (Apache 2.0) and writes line timings.

usage: python tools/tts.py MODEL_DIR data/listening1.js [...]
needs: pip install kokoro-onnx soundfile numpy, ffmpeg, node
"""
import json, re, subprocess, sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
SR = 24000


def load(js):
    code = f"import('{Path(js).resolve()}').then(m=>console.log(JSON.stringify(m.default)))"
    return json.loads(subprocess.check_output(["node", "-e", code]))


def silence(sec):
    return np.zeros(int(SR * sec), dtype=np.float32)


def build(tts, part, out):
    chunks, times, pos = [silence(0.6)], [], 0.6
    prev = None
    for raw in part["script"].strip().splitlines():
        line = raw.strip()
        pause = re.fullmatch(r"\[p(\d+)\]", line)
        if pause:
            sec = int(pause[1])
            chunks.append(silence(sec))
            pos += sec
            continue
        who, text = line.split(": ", 1)
        voice = part["voices"][who]
        gap = 0.7 if who == prev else 0.35
        lang = "en-gb" if voice[0] == "b" else "en-us"
        audio, sr = tts.create(text, voice=voice, speed=part.get("speed", 0.98), lang=lang)
        assert sr == SR
        chunks += [silence(gap), audio.astype(np.float32)]
        start = pos + gap
        pos = start + len(audio) / SR
        times.append([round(start, 2), round(pos, 2)])
        prev = who
    chunks.append(silence(1))
    wav = out.with_suffix(".wav")
    sf.write(wav, np.concatenate(chunks), SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", "loudnorm=I=-18:TP=-2",
                    "-ar", "24000", "-ac", "1", "-b:a", "40k", out], check=True)
    wav.unlink()
    return times


def main():
    model_dir = Path(sys.argv[1])
    tts = Kokoro(str(model_dir / "model.onnx"), str(model_dir / "voices.bin"))
    times_file = ROOT / "audio" / "times.json"
    for js in sys.argv[2:]:
        for item in (lambda d: d if isinstance(d, list) else [d])(load(js)):
            for i, part in enumerate(item["parts"], 1):
                key = f"{item['id']}-{i}"
                out = ROOT / "audio" / f"{key}.mp3"
                if out.exists():
                    continue
                t = build(tts, part, out)
                all_times = json.loads(times_file.read_text()) if times_file.exists() else {}
                all_times[key] = t
                times_file.write_text(json.dumps(all_times, separators=(",", ":")))
                print(key, round(t[-1][1]), "s", out.stat().st_size // 1024, "KB", flush=True)


main()
