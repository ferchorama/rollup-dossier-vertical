"""Measure where the text lines (and the words in one line) sit in a document crop, by ink projection.

Use it before placing a <Hi> highlight box. Guessing positions from a scaled screenshot put the
highlights on the wrong words.

  python -I measure_lines.py <crop.png>                 # every text line: y0 y1 x0 x1 (crop pixels)
  python -I measure_lines.py <crop.png> --line 7        # the words in line 7: x0 x1 for each
  python -I measure_lines.py <crop.png> --scale 0.5     # multiply every number by the on-screen scale

The on-screen scale is the image's rendered width divided by its natural width. With the
foreground at 0.84 that factor is already inside the 1080 frame, so use the scene's own `w`.
"""
import argparse
import sys

import numpy as np
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")


def runs(mask, min_len, max_gap):
    """Return the (start, end) runs of True values, merging gaps of at most max_gap."""
    out, start, gap = [], None, 0
    for i, v in enumerate(mask):
        if v:
            if start is None:
                start = i
            gap = 0
        elif start is not None:
            gap += 1
            if gap > max_gap:
                end = i - gap
                if end - start + 1 >= min_len:
                    out.append((start, end))
                start, gap = None, 0
    if start is not None:
        end = len(mask) - 1 - gap
        if end - start + 1 >= min_len:
            out.append((start, end))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("crop")
    ap.add_argument("--line", type=int, help="1-based line to split into words")
    ap.add_argument("--scale", type=float, default=1.0)
    ap.add_argument("--ink", type=int, default=110, help="grey level below which a pixel counts as ink")
    a = ap.parse_args()

    g = np.asarray(Image.open(a.crop).convert("L"), dtype=np.int16)
    ink = g < a.ink
    rows = ink.sum(axis=1) > max(2, g.shape[1] * 0.004)
    lines = runs(rows, min_len=4, max_gap=2)
    s = a.scale
    if a.line is None:
        print(f"{len(lines)} lines in {g.shape[1]}x{g.shape[0]} (scale {s})")
        for n, (y0, y1) in enumerate(lines, 1):
            cols = np.where(ink[y0:y1 + 1].any(axis=0))[0]
            print(f"{n:3d}  y {y0 * s:7.1f}-{y1 * s:7.1f}   x {cols[0] * s:7.1f}-{cols[-1] * s:7.1f}")
        return
    y0, y1 = lines[a.line - 1]
    band = ink[y0:y1 + 1]
    # a word gap is wider than a letter gap: about a third of the line height
    words = runs(band.any(axis=0), min_len=2, max_gap=max(3, (y1 - y0) // 3))
    print(f"line {a.line}: y {y0 * s:.1f}-{y1 * s:.1f}, {len(words)} words")
    for n, (x0, x1) in enumerate(words, 1):
        print(f"{n:3d}  x {x0 * s:7.1f}-{x1 * s:7.1f}")


if __name__ == "__main__":
    main()
