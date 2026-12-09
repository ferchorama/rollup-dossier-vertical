"""Caption pages + type metrics in the rollup-karaoke-captions style, for the Remotion film.

Uses that skill's own build_pages() and font metrics (its default font, cap = 4.537 % of frame height,
pages break on > 0.55 s silence, 8 words, or 86 % of frame width), so the Remotion captions page
exactly like its burner would.

usage: python caption_pages.py <karaoke-skill-dir> <timing-<who>.json> <out captions-<who>.json> [font.ttf]

The optional font overrides the skill default (house default: Montserrat Black, user 2026-12-08).
Pages and metrics are computed with the font actually rendered, so wraps stay right.
Pages also break at every sentence end: a page never carries the first word of the next sentence
(user 2026-12-08, Nvidia: "piled on. An" -> "An" belongs on the next page).
"""
import json
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
skill, timing, out = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
font_override = Path(sys.argv[4]) if len(sys.argv) > 4 else None
sys.path.insert(0, str(skill / "scripts"))
import captionburn as cb  # noqa: E402

W, H = 1080, 1920
take = json.load(open(timing, encoding="utf-8"))
words = [dict(text=w, start=s, end=e) for w, s, e in take["words"]]
# quote marks are not spoken; the reference renders none
for w in words:
    t = cb._norm(w["text"]).replace('"', "")
    w["text"] = t.strip("'") if t.count("'") and (t.startswith("'") or t.endswith("'")) else t
FONT = font_override or cb.FONT
# break at sentence ends too (a short pause between sentences is under the skill's 0.55 s rule)
pages, chunk = [], []
for w in words:
    chunk.append(w)
    if w["text"].rstrip("\"'").endswith((".", "?", "!")):
        pages += cb.build_pages(chunk, W, H, FONT); chunk = []
if chunk:
    pages += cb.build_pages(chunk, W, H, FONT)

font, cap = cb.size_for_cap(FONT, round(cb.CAP_OF_H * H))
tr = cb.TRACKING * font.size
ascent, descent = font.getmetrics()
# a page that cannot wrap (one long word) is scaled to fit the skill's 86 % line limit
for p in pages:
    lw = cb.line_width(font, [w["text"].upper() for w in p["words"]], tr, font.getlength(" ") + tr)
    p["scale"] = round(min(1.0, cb.MAX_LINE * W / lw), 4)
metrics = dict(
    font=FONT.name,
    fontSize=font.size, cap=cap, trackingPx=tr, spacePx=font.getlength(" ") + tr,
    outline=max(1, round(cb.OUTLINE * cap)), padTop=cb.PAD_TOP * cap, padBot=cb.PAD_BOT * cap,
    padX=cb.PAD_X * cap, yellow="#FEEB02", maxLine=cb.MAX_LINE * W,
    # PIL: cap-top sits (ascent - cap) below the ascender line
    capTopFromAscender=ascent - cap, ascent=ascent, descent=descent,
)
json.dump(dict(metrics=metrics, pages=pages), open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{timing}: {len(words)} words -> {len(pages)} pages; font {font.size}px cap {cap}px")
print("scaled:", [(" ".join(w["text"] for w in p["words"]), p["scale"]) for p in pages if p["scale"] < 1])
for p in pages[:3]:
    print(f"  {p['start']:6.2f}-{p['end']:6.2f}  {' '.join(w['text'] for w in p['words'])}")
