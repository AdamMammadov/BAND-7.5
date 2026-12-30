"""Downloads public domain books from gutenberg.org and splits them into chapters (books/*.json)."""
import json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "books"
BOOKS = [
    (19994, "aesop", "Aesop's Fables for Children", "Aesop", "A2"),
    (14838, "peter-rabbit", "The Tale of Peter Rabbit", "Beatrix Potter", "A2"),
    (902, "happy-prince", "The Happy Prince and Other Tales", "Oscar Wilde", "B1"),
    (55, "wizard-of-oz", "The Wonderful Wizard of Oz", "L. Frank Baum", "B1"),
    (11, "alice", "Alice's Adventures in Wonderland", "Lewis Carroll", "B1"),
    (1874, "railway-children", "The Railway Children", "E. Nesbit", "B1"),
    (1661, "sherlock", "The Adventures of Sherlock Holmes", "Arthur Conan Doyle", "B2"),
    (35, "time-machine", "The Time Machine", "H. G. Wells", "B2"),
    (2397, "helen-keller", "The Story of My Life", "Helen Keller", "B2"),
    (236, "jungle-book", "The Jungle Book", "Rudyard Kipling", "B2"),
    (308, "three-men", "Three Men in a Boat", "Jerome K. Jerome", "C1"),
    (174, "dorian-gray", "The Picture of Dorian Gray", "Oscar Wilde", "C1"),
    (1342, "pride", "Pride and Prejudice", "Jane Austen", "C1"),
    (205, "walden", "Walden", "Henry David Thoreau", "C2"),
]
CH = r"^chapter\s+[ivxlc\d]+\b.*"
HEADS = {
    "aesop": r"^THE [A-Z ,'’-]+$|^[A-Z]+ THE CAT$",
    "peter-rabbit": r"^THE TALE OF.*",
    "happy-prince": r"^The (Happy Prince|Nightingale and the Rose|Selfish Giant|Devoted Friend|Remarkable Rocket)\.?$",
    "sherlock": r"^[IVX]+\. (A|THE) [A-Z’' -]{5,}$",
    "time-machine": r"^[IVX]+\.? [A-Z].{3,50}$|^Epilogue$",
    "jungle-book": r"^[“\"]?(Mowgli.s Brothers|Kaa.s Hunting|Tiger! Tiger!|The White Seal|Rikki-Tikki-Tavi|Toomai of the Elephants|Her Majesty.s Servants)[”\"]?$",
    "walden": r"^(Economy|Where I Lived, and What I Lived For|Reading|Sounds|Solitude|Visitors|The Bean-Field|The Village|The Ponds|Baker Farm|Higher Laws|Brute Neighbors|House-Warming|Former Inhabitants.*|Winter Animals|The Pond in Winter|Spring|Conclusion|ON THE DUTY OF CIVIL DISOBEDIENCE)$",
}


def fetch(n):
    url = f"https://www.gutenberg.org/cache/epub/{n}/pg{n}.txt"
    return urllib.request.urlopen(url, timeout=50).read().decode("utf-8-sig")


def body(t):
    t = t.replace("\r", "")
    t = re.split(r"\*\*\* ?START OF.*?\*\*\*", t, maxsplit=1)[-1]
    return re.split(r"\*\*\* ?END OF", t, maxsplit=1)[0]


def split(slug, title, t):
    head = re.compile(HEADS.get(slug, CH), 0 if slug in ("aesop", "sherlock") else re.I)
    skip = re.compile(r"^\[?(Illustration|Picture|Produced by|Transcriber|End of|First published|Frederick Warne|Printed and bound|\[?_?Copyright)", re.I)
    blocks = [re.sub(r"\s+", " ", b).strip().replace("_", "") for b in re.split(r"\n\s*\n", t)]
    chapters, cur = [], None
    for b in blocks:
        if not b or skip.match(b):
            continue
        if len(b) < 90 and head.match(b):
            name = b.rstrip("]. ")
            if name.upper() == name:
                name = re.sub(r"\b[IVXLC]+\b", lambda m: m[0].upper(), name.title().replace("’S", "’s"), flags=re.I)
            cur = {"t": title if len(chapters) == 0 and slug == "peter-rabbit" else name, "p": []}
            chapters.append(cur)
        elif cur and len(b) > 5 and not (not cur["p"] and b.isupper()):
            cur["p"].append(b)
    out = []
    for c in chapters:
        if sum(map(len, c["p"])) < 350:
            continue
        size, part, n = 0, [], 1
        for p in c["p"]:
            if size > 15000:
                out.append({"t": f"{c['t']} ({n})", "p": part})
                part, size, n = [], 0, n + 1
            part.append(p)
            size += len(p)
        out.append({"t": c["t"] + (f" ({n})" if n > 1 else ""), "p": part})
    return out


def run(b):
    n, slug, title, author, lvl = b
    ch = split(slug, title, body(fetch(n)))
    f = OUT / f"{slug}.json"
    f.write_text(json.dumps({"title": title, "author": author, "ch": ch}, ensure_ascii=False, separators=(",", ":")))
    words = sum(len(p.split()) for c in ch for p in c["p"])
    return dict(slug=slug, title=title, author=author, lvl=lvl, words=words, ch=len(ch), kb=f.stat().st_size // 1024), [c["t"] for c in ch][:6]


with ThreadPoolExecutor(5) as ex:
    res = list(ex.map(run, BOOKS))
(OUT / "index.json").write_text(json.dumps([r[0] for r in res], indent=1))
for r, heads in res:
    print(r["slug"], r["words"], r["ch"], r["kb"], heads)
