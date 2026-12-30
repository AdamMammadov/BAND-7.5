"""Speaks a list of short texts into one mp3 with an index of times.

usage: python tools/sprite.py MODEL_DIR LIST.json NAME [VOICE,VOICE]
LIST is [[key, text], ...]; writes audio/NAME.mp3 and audio/t/NAME.json {key: [start, end]}
"""
import json, subprocess, sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro
from say import say

ROOT = Path(__file__).resolve().parent.parent
SR = 24000
IPA = {"live": "lˈɪv", "close": "klˈəʊs", "REcord (isim)": "ɹˈɛkɔːd", "reCORD (fel)": "ɹɪkˈɔːd", "PREsent (isim)": "pɹˈɛzənt", "preSENT (fel)": "pɹɪzˈɛnt", "INcrease (isim)": "ˈɪnkɹiːs", "inCREASE (fel)": "ɪnkɹˈiːs", "IMport (isim)": "ˈɪmpɔːt", "imPORT (fel)": "ɪmpˈɔːt"}
d, lst, name = Path(sys.argv[1]), json.loads(Path(sys.argv[2]).read_text()), sys.argv[3]
voices = (sys.argv[4] if len(sys.argv) > 4 else "bf_emma").split(",")
opt = ort.SessionOptions(); opt.intra_op_num_threads = 2; opt.inter_op_num_threads = 1
tts = Kokoro.from_session(ort.InferenceSession(str(d / "model.onnx"), opt, providers=["CPUExecutionProvider"]), str(d / "voices.bin"))
gap, chunks, pos, idx = np.zeros(int(SR * 0.45), dtype=np.float32), [], 0.0, {}
for i, (key, text) in enumerate(lst):
    word = " " not in text
    t = IPA.get(key) or (say(text) + ("." if word else ""))
    a, _ = tts.create(t, voice=voices[i % len(voices)], speed=0.85 if word else 0.95, lang="en-gb", is_phonemes=key in IPA)
    peak = np.abs(a).max() or 1
    a = (a / peak * 0.8).astype(np.float32)
    chunks += [gap, a, gap]; pos += 0.45
    idx[key] = [round(pos, 2), round(pos + len(a) / SR, 2)]; pos += len(a) / SR + 0.45
    if i % 50 == 0: print(name, i, len(lst), flush=True)
wav = ROOT / "audio" / f"{name}.wav"
sf.write(wav, np.concatenate(chunks), SR)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-ar", "24000", "-ac", "1", "-b:a", "40k", ROOT / "audio" / f"{name}.mp3"], check=True)
wav.unlink()
(ROOT / "audio" / "t" / f"{name}.json").write_text(json.dumps(idx, ensure_ascii=False, separators=(",", ":")))
print(name, "done", round(pos), "s")
