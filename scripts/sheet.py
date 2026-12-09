"""Contact sheet: python sheet.py <dir> <out.jpg> [cols] [thumb_w]"""
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6; tw = int(sys.argv[4]) if len(sys.argv) > 4 else 300
fs = sorted(glob.glob(os.path.join(d, "*.jpg"))); th = int(tw * 1920 / 1080)
rows = (len(fs) + cols - 1) // cols; sh = Image.new("RGB", (cols * (tw + 6), rows * (th + 30)), (25, 25, 25)); dr = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    im = Image.open(f).convert("RGB").resize((tw, th)); x = (i % cols) * (tw + 6); y = (i // cols) * (th + 30)
    sh.paste(im, (x, y + 26)); dr.text((x + 4, y + 6), os.path.basename(f)[:-4], fill=(255, 255, 0))
sh.save(out, quality=82); print(out, len(fs))
