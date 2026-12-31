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
MORE = """
2781 just-so|Just So Stories|Rudyard Kipling|B1
7439 english-tales|English Fairy Tales|Joseph Jacobs|B1
1597 andersen|Andersen's Fairy Tales|Hans Christian Andersen|B1
2591 grimm|Grimms' Fairy Tales|Jacob and Wilhelm Grimm|B1
271 black-beauty|Black Beauty|Anna Sewell|B1
16 peter-pan|Peter Pan|J. M. Barrie|B1
12 looking-glass|Through the Looking-Glass|Lewis Carroll|B1
113 secret-garden|The Secret Garden|Frances Hodgson Burnett|B1
146 little-princess|A Little Princess|Frances Hodgson Burnett|B1
479 fauntleroy|Little Lord Fauntleroy|Frances Hodgson Burnett|B1
778 five-children|Five Children and It|E. Nesbit|B1
764 hans-brinker|Hans Brinker, or The Silver Skates|Mary Mapes Dodge|B1
45 anne|Anne of Green Gables|L. M. Montgomery|B2
46 christmas-carol|A Christmas Carol|Charles Dickens|B2
120 treasure-island|Treasure Island|Robert Louis Stevenson|B2
74 tom-sawyer|The Adventures of Tom Sawyer|Mark Twain|B2
514 little-women|Little Women|Louisa May Alcott|B2
289 willows|The Wind in the Willows|Kenneth Grahame|B2
10148 robin-hood|The Merry Adventures of Robin Hood|Howard Pyle|B2
244 study-scarlet|A Study in Scarlet|Arthur Conan Doyle|B2
2097 sign-four|The Sign of the Four|Arthur Conan Doyle|B2
2852 hound|The Hound of the Baskervilles|Arthur Conan Doyle|B2
834 memoirs-holmes|The Memoirs of Sherlock Holmes|Arthur Conan Doyle|B2
108 return-holmes|The Return of Sherlock Holmes|Arthur Conan Doyle|B2
3289 valley-fear|The Valley of Fear|Arthur Conan Doyle|B2
36 war-worlds|The War of the Worlds|H. G. Wells|B2
5230 invisible-man|The Invisible Man|H. G. Wells|B2
159 moreau|The Island of Doctor Moreau|H. G. Wells|B2
43 jekyll|The Strange Case of Dr Jekyll and Mr Hyde|Robert Louis Stevenson|B2
103 eighty-days|Around the World in Eighty Days|Jules Verne|B2
164 leagues|Twenty Thousand Leagues under the Sea|Jules Verne|B2
83 earth-moon|From the Earth to the Moon|Jules Verne|B2
215 call-wild|The Call of the Wild|Jack London|B2
910 white-fang|White Fang|Jack London|B2
62 princess-mars|A Princess of Mars|Edgar Rice Burroughs|B2
558 steps|The Thirty-Nine Steps|John Buchan|B2
1952 wallpaper|The Yellow Wallpaper|Charlotte Perkins Gilman|B2
32 herland|Herland|Charlotte Perkins Gilman|B2
844 earnest|The Importance of Being Earnest (play)|Oscar Wilde|B2
3825 pygmalion|Pygmalion (play)|Bernard Shaw|B2
2542 dolls-house|A Doll's House (play)|Henrik Ibsen|B2
23 douglass|Narrative of the Life of Frederick Douglass|Frederick Douglass|B2
2376 up-slavery|Up from Slavery|Booker T. Washington|B2
64317 gatsby|The Great Gatsby|F. Scott Fitzgerald|C1
148 franklin|The Autobiography of Benjamin Franklin|Benjamin Franklin|C1
345 dracula|Dracula|Bram Stoker|C1
84 frankenstein|Frankenstein|Mary Shelley|C1
209 screw|The Turn of the Screw|Henry James|C1
1695 thursday|The Man Who Was Thursday|G. K. Chesterton|C1
2814 dubliners|Dubliners|James Joyce|C1
160 awakening|The Awakening|Kate Chopin|C1
98 two-cities|A Tale of Two Cities|Charles Dickens|C1
1400 expectations|Great Expectations|Charles Dickens|C1
730 oliver-twist|Oliver Twist|Charles Dickens|C1
1260 jane-eyre|Jane Eyre|Charlotte Brontë|C1
768 wuthering|Wuthering Heights|Emily Brontë|C1
158 emma|Emma|Jane Austen|C1
161 sense|Sense and Sensibility|Jane Austen|C1
521 crusoe|Robinson Crusoe|Daniel Defoe|C1
829 gulliver|Gulliver's Travels|Jonathan Swift|C1
155 moonstone|The Moonstone|Wilkie Collins|C1
1257 musketeers|The Three Musketeers|Alexandre Dumas|C1
1727 odyssey|The Odyssey (prose)|Homer, tr. Samuel Butler|C1
219 darkness|Heart of Darkness|Joseph Conrad|C2
33 scarlet-letter|The Scarlet Letter|Nathaniel Hawthorne|C2
4217 portrait|A Portrait of the Artist as a Young Man|James Joyce|C2
2701 moby-dick|Moby Dick|Herman Melville|C2
1080 proposal|A Modest Proposal|Jonathan Swift|C2
1232 prince|The Prince|Niccolò Machiavelli|C2
132 art-war|The Art of War|Sun Tzu, tr. Lionel Giles|C2
2680 meditations|Meditations|Marcus Aurelius|C2
1228 origin|On the Origin of Species|Charles Darwin|C2
"""
BOOKS += [(int(l.split(" ", 1)[0]), *l.split(" ", 1)[1].split("|")) for l in MORE.strip().splitlines()]
CH = r"^chapter\s+[ivxlc\d]+\b.*"
CAPS = r"^(?!PREFACE|CONTENTS|NOTES|BY |THE END|PART |BOOK )[A-ZÉ][A-ZÉ ,.;:!'’&-]{4,60}$"
ROMAN = r"^[IVXL]+\.?$"
ROMAN_T = r"^[IVXL]+\. .{4,80}$"
HEADS = {
    "just-so": CAPS, "english-tales": CAPS, "andersen": CAPS, "grimm": CAPS, "dubliners": CAPS,
    "black-beauty": r"^\d\d? [A-Z].*", "little-princess": r"^\d+$", "fauntleroy": ROMAN, "gatsby": ROMAN, "screw": ROMAN, "darkness": ROMAN,
    "christmas-carol": r"^STAVE [IVX]+.*", "treasure-island": r"^[IVX]+ [A-Z].*", "little-women": r"^CHAPTER [A-Z-]+ .*", "willows": r"^[IVX]+\. [A-Z ’'.]+$",
    "memoirs-holmes": ROMAN_T, "war-worlds": ROMAN_T, "moreau": ROMAN_T, "return-holmes": r"^THE ADVENTURE OF .*",
    "earnest": r"^(FIRST|SECOND|THIRD) ACT$", "pygmalion": r"^(PREFACE TO .*|ACT [IVX]+)$", "dolls-house": r"^ACT [IVX]+$",
    "awakening": ROMAN, "frankenstein": r"^(Letter|Chapter) \d+$",
    "odyssey": r"^BOOK [IVX]+$", "scarlet-letter": r"^THE CUSTOM-HOUSE$|^[IVXL]+\. [A-Z ’'-]+$", "meditations": r"^THE [A-Z]+ BOOK$", "moonstone": r"^CHAPTER [IVXL]+\b.*|^[IVXL]+$",
    "jekyll": r"^(STORY OF THE DOOR|SEARCH FOR MR\. HYDE|DR\. JEKYLL WAS QUITE AT EASE|THE CAREW MURDER CASE|INCIDENT .*|THE LAST NIGHT|DR\. LANYON’S NARRATIVE|HENRY JEKYLL’S FULL.*)$",
    "war-worlds": r"^[IVX]+\. [A-Z ,’'-]+\.?$",
    "aesop": r"^THE [A-Z ,'’-]+$|^[A-Z]+ THE CAT$",
    "peter-rabbit": r"^THE TALE OF.*",
    "happy-prince": r"^The (Happy Prince|Nightingale and the Rose|Selfish Giant|Devoted Friend|Remarkable Rocket)\.?$",
    "sherlock": r"^[IVX]+\. (A|THE) [A-Z’' -]{5,}$",
    "time-machine": r"^[IVX]+\.? [A-Z].{3,50}$|^Epilogue$",
    "jungle-book": r"^[“\"]?(Mowgli.s Brothers|Kaa.s Hunting|Tiger! Tiger!|The White Seal|Rikki-Tikki-Tavi|Toomai of the Elephants|Her Majesty.s Servants)[”\"]?$",
    "walden": r"^(Economy|Where I Lived, and What I Lived For|Reading|Sounds|Solitude|Visitors|The Bean-Field|The Village|The Ponds|Baker Farm|Higher Laws|Brute Neighbors|House-Warming|Former Inhabitants.*|Winter Animals|The Pond in Winter|Spring|Conclusion|ON THE DUTY OF CIVIL DISOBEDIENCE)$",
}


TOC = {"hans-brinker", "robin-hood"}  # headings are the lines of the table of contents
WHOLE = {"wallpaper": None, "proposal": None, "franklin": "HIS AUTOBIOGRAPHY"}
STOP = re.compile(r"^(NOTES AND REFERENCES|FOOTNOTES:?|APPENDIX|INDEX|GLOSSARY.*|THE END|TRANSCRIBER.*|FULL PROJECT GUTENBERG.*)\.?$", re.I)


def fetch(n):
    if len(sys.argv) > 1 and (Path(sys.argv[1]) / f"{n}.txt").exists():
        return (Path(sys.argv[1]) / f"{n}.txt").read_text("utf-8-sig", errors="replace")
    url = f"https://www.gutenberg.org/cache/epub/{n}/pg{n}.txt"
    return urllib.request.urlopen(url, timeout=50).read().decode("utf-8-sig")


def body(t):
    t = t.replace("\r", "")
    t = re.split(r"\*\*\* ?START OF.*?\*\*\*", t, maxsplit=1)[-1]
    return re.split(r"\*\*\* ?END OF", t, maxsplit=1)[0]


def nice(b, slug):
    name = b.rstrip("]. ")
    if re.fullmatch(r"[IVXLC]+|\d+", name): return f"Chapter {name}"
    name = re.sub(r"^CHAPTER\b", "Chapter", name)
    k = re.match(r"(Chapter [IVXLC\d]+[.:]? )?(.*)", name)
    if k[2] and k[2].upper() == k[2]:
        name = (k[1] or "") + re.sub(r"\b[IVXLC]+\b", lambda m: m[0].upper(), k[2].title().replace("’S", "’s").replace("'S", "'s"), flags=re.I)
    return name


def split(slug, title, t):
    strict = slug in HEADS and slug not in ("happy-prince", "time-machine", "jungle-book", "walden")
    head = re.compile(HEADS.get(slug, CH), 0 if strict else re.I)
    if slug in TOC:
        k = re.search(r"^ *contents\.? *$", t, re.I | re.M).end()
        names = [re.sub(r"\s+", " ", l).strip(" .") for l in re.split(r"\n\s*\n\s*\n\s*\n", t[k:].lstrip("\n"))[0].split("\n") if l.strip()]
        head = re.compile("^(" + "|".join(re.escape(re.sub(r"^[IVXL\d]+\.? +", "", x)) for x in names if len(x) > 5) + r")\.?$", re.I)
    skip = re.compile(r"^\[?(Illustration|Picture|Produced by|Transcriber|End of|First published|Frederick Warne|Printed and bound|\[?_?Copyright|cover$|Contents)", re.I)
    clean = lambda b: re.sub(r"\s+", " ", re.sub(r"\[Illustration[^\]]*\]|\[\d+\]", "", b)).strip().replace("_", "")
    chapters, cur = [], None
    if slug in WHOLE:
        if WHOLE[slug]: t = t.split(WHOLE[slug], 1)[1]
        cur = {"t": title, "p": []}; chapters.append(cur); head = re.compile("(?!)")
    for raw in re.split(r"\n\s*\n", t):
        b = clean(raw)
        if not b or skip.match(b):
            continue
        if (STOP.match(b) or (slug == "awakening" and b == "BEYOND THE BAYOU")) and sum(len(c["p"]) for c in chapters) > 30:
            break
        if len(b) < (300 if head.pattern == CH else 90) and head.match(b):
            cur = {"t": title if len(chapters) == 0 and slug == "peter-rabbit" else nice(b, slug), "p": []}
            chapters.append(cur)
        elif cur and not cur["p"] and len(b) < 90 and len(cur["t"]) < 16 and (b.isupper() or not re.search(r"[.!?”\"’:;,]$", b)):
            cur["t"] += ": " + nice(b, slug)
        elif cur and len(b) > 5 and not (not cur["p"] and b.isupper()):
            cur["p"].append(b)
    out, last = [], chapters[-1]["t"] if len(chapters) > 3 else None
    for n, c in enumerate(chapters):
        if c["t"] in ("To My Dear Little May", "Preparer’s Note") or len(re.findall("chapter", c["t"], re.I)) > 1 or (n < len(chapters) / 2 and last == c["t"] and len(chapters) > 3):
            continue
        if sum(map(len, c["p"])) < 350:
            continue
        if len(c["t"]) > 110: c["t"] = c["t"][:107].rsplit(" ", 1)[0] + " ..."
        size, part, n = 0, [], 1
        for p in c["p"]:
            if size > 15000:
                out.append({"t": f"{c['t']} ({n})", "p": part})
                part, size, n = [], 0, n + 1
            part.append(p)
            size += len(p)
        out.append({"t": c["t"] + (f" ({n})" if n > 1 else ""), "p": part})
    one = next((k for k, c in enumerate(out) if re.match(r"Chapter (I|1)\b", c["t"])), 0)
    if one and re.match(r"Chapter \w", out[0]["t"]):
        out = out[one:]  # leftovers of the table of contents
    return out


def run(b):
    n, slug, title, author, lvl = b
    ch = split(slug, title, body(fetch(n)))
    f = OUT / f"{slug}.json"
    f.write_text(json.dumps({"title": title, "author": author, "ch": ch}, ensure_ascii=False, separators=(",", ":")))
    words = sum(len(p.split()) for c in ch for p in c["p"])
    return dict(slug=slug, title=title, author=author, lvl=lvl, words=words, ch=len(ch), kb=f.stat().st_size // 1024), [c["t"][:40] for c in ch][:3] + ["..."] + [c["t"][:40] for c in ch][-2:]


# books that are already there stay as they are, so that saved places in them do not move
have = {b["slug"]: b for b in json.loads((OUT / "index.json").read_text())} if (OUT / "index.json").exists() else {}
with ThreadPoolExecutor(5) as ex:
    res = list(ex.map(lambda b: (have[b[1]], []) if b[1] in have and (OUT / f"{b[1]}.json").exists() else run(b), BOOKS))
(OUT / "index.json").write_text(json.dumps([r[0] for r in res], indent=1))
for r, heads in res:
    print(r["slug"], r["words"], r["ch"], r["kb"], heads)
