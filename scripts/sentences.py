"""Split aligned words into spoken sentences (terminal . ? !, ignoring U.S.). A closing quote
(double or single) after the terminal mark still ends the sentence. Colons do not split: split long
quote sentences in beats.ts with atWord().
usage: python sentences.py words-<who>.json sentences-<who>.json"""
import json, sys
d = json.load(open(sys.argv[1], encoding="utf-8")); W = d["words"]; out = []; cur = []
for i, w in enumerate(W):
    cur.append(i)
    raw = w["w"]; t = raw.rstrip("\"”'’")
    quoted = raw != t  # a closing quote always ends the sentence, even after "U.S."
    if t.endswith((".", "?", "!")) and (quoted or t not in ("U.S.",)):
        out.append(cur); cur = []
if cur: out.append(cur)
S = [dict(n=k, text=" ".join(W[i]["w"] for i in idx), first=idx[0], last=idx[-1],
          s=W[idx[0]]["s"], e=W[idx[-1]]["e"]) for k, idx in enumerate(out)]
json.dump(S, open(sys.argv[2], "w", encoding="utf-8"), indent=1)
for x in S: print(f'{x["n"]:2d} {x["s"]:6.2f}-{x["e"]:6.2f} ({x["e"]-x["s"]:4.1f}s) {x["text"][:90]}')
