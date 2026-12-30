"""Turns written numbers, prices, times and spelled names into the words a speaker would say."""
import re
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()
ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "nine": "ninth", "twelve": "twelfth"}


def num(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("-" + ONES[n % 10] if n % 10 else "")
    if n < 1000: return ONES[n // 100] + " hundred" + (" and " + num(n % 100) if n % 100 else "")
    for size, name in ((10**9, "billion"), (10**6, "million"), (1000, "thousand")):
        if n >= size:
            r = n % size
            return num(n // size) + " " + name + ((" and " if r < 100 else " ") + num(r) if r else "")


def year(n):
    a, b = divmod(n, 100)
    if 2000 <= n < 2010: return "two thousand" + (" and " + ONES[b] if b else "")
    if b == 0: return num(a) + " hundred"
    return num(a) + " " + ("oh " + ONES[b] if b < 10 else num(b))


def ordinal(n):
    w = num(n); head, sep, last = re.match(r"(.*?)([- ]?)([a-z]+)$", w).groups()
    return head + sep + (ORD.get(last) or (last[:-1] + "ieth" if last.endswith("y") else last + "th"))


def digits(s): return ", ".join(" ".join("oh" if c == "0" else ONES[int(c)] for c in g) for g in s.split())


def decade(m):
    n = int(m[1]); b = n % 100
    return (num(n // 100) + " hundreds" if b == 0 else num(n // 100) + " " + TENS[b // 10][:-1] + "ies")


def money(m):
    a = int(m[2].replace(",", "")); unit = {"£": "pound", "$": "dollar", "€": "euro"}[m[1]]
    tail = m[4] or ""
    if m[3]: return num(a) + " " + unit + ("s " if a != 1 else " ") + num(int(m[3][1:].ljust(2, "0")))
    return num(a) + tail + " " + unit + ("s" if a != 1 or tail else "")


def clock(m):
    h, mi = int(m[1]), int(m[2]); return num(h) + (" o'clock" if mi == 0 else " oh " + ONES[mi] if mi < 10 else " " + num(mi))


def say(t):
    t = re.sub(r"\b([A-Z](?:-[A-Z]){2,})\b", lambda m: ", ".join(m[1].split("-")), t)
    t = re.sub(r"([£$€])(\d[\d,]*)(\.\d+)?( (?:million|billion|thousand))?(?![\d])", money, t)
    t = re.sub(r"\b0\d{4} \d{3} \d{3}\b|\b0\d{2,4}(?: \d{3,4})+\b|\b\d{3} \d{3}\b", lambda m: digits(m[0]), t)
    t = re.sub(r"\b(\d{1,2}):(\d{2})\b", clock, t)
    t = re.sub(r"\b(1[1-9]\d0|20[1-9]0)s\b", decade, t)
    t = re.sub(r"\b(\d+)(?:st|nd|rd|th)\b", lambda m: ordinal(int(m[1])), t)
    t = re.sub(r"\b(\d+)-(year|week|day|hour|minute|metre|kilometre)", lambda m: num(int(m[1])) + "-" + m[2], t)
    t = re.sub(r"\b(1[1-9]\d\d|20\d\d)\b(?!,\d)(?! (?:tonnes|people|metres|kilometres|pounds|students|years|litres|species|plants|homes|pieces|visitors|copies|kilos|calories))", lambda m: year(int(m[1])), t)
    t = re.sub(r"\b(\d+)\.(\d+)\b", lambda m: num(int(m[1])) + " point " + " ".join(ONES[int(c)] for c in m[2]), t)
    t = re.sub(r"\d[\d,]*", lambda m: num(int(m[0].replace(",", ""))) + ("," if m[0].endswith(",") else ""), t)
    return t.replace("%", " per cent")


if __name__ == "__main__":
    for x in ["It's K-O-W-A-L.", "£1,250 or £4.50, not £2 million", "07700 952 318", "at 6:45, 9:05 and 10:00", "in the 1380s, 1806, 2000, 2015, 1900", "the 21st, 14th and 30th", "about 30,000 tonnes, 1500 tonnes", "a 10-week course, 0.5 or 34%", "50 billion", "952 318. Thanks"]:
        print(x, "->", say(x))
