# QC and delivery: what shows it is right (besides you or the user)

Each check is an instrument reading, not a judgement call. Run them in this order. A failure sends
you back to the step that caused it.

| Check | Instrument | Pass |
|---|---|---|
| Words are where the voice says them | MMS_FA alignment vs Whisper (no prompt) vs silencedetect | sentence ends agree ±0.1 s |
| Beat windows | `node scripts/check-beats.ts` | 0.5-4.0 s, both takes |
| Types | `npx tsc --noEmit` | clean |
| Layout | stills at frame 0, every beat midpoint, each key word + 0.3 s, end card → `python scripts/sheet.py` contact sheets (**open and look at them**) | nothing off-frame, no overlap, highlights on the spoken words, figures readable on the photo, chip clear of the object, photo subject visible in the top band |
| Highlight placement | `python -I scripts/measure_lines.py crop.png --line N --scale s` | `Hi` boxes equal the measured boxes |
| Frozen frames | `ffmpeg -i master.mp4 -vf freezedetect=n=0.001:d=0.5 -f null -` | no `freeze_start` (the end-card hold moves too: grain + idle) |
| Motion | per-second mean abs frame difference | no second near 0 |
| GPU tiling and black frames | extract 1 frame per 2 s from the **master** (not the stills) and look at them | no tiles, no black |
| Length | ffprobe | < 90 s |
| Loudness | `deliver.sh` prints ebur128 | −14 LUFS ±0.5, TP ≤ −1.5 dBTP after AAC |
| Format | ffprobe | h264 high, yuv420p, color_range tv, 1080x1920, 30 fps, AAC 48 kHz, faststart |
| Sound | listen to whoosh positions (or check they're at chapter starts in beats.ts) | Earshot files only (`earshot_sfx.py verify` passes), whooshes ~5 times, accents 4-6 at most, never music |
| Credits | nothing on screen: no `PhotoCredit`, no `Photo:` text, no source tags (`grep -rn --include=*.tsx "Photo:\|P\.[0-9]" src` prints nothing); `Photo credits for post description.txt` lists every photo used | complete, off screen |
| Photo text | full-size look at each bg photo for legible text that contradicts its line | none |

## Stills workflow

```
cd "5 build/remotion"
node stills.mjs andy "../../6 checks/stills-andy-v2" 3.4,14.2     # extra seconds after the key words
python "<skill>/scripts/sheet.py" "../../6 checks/stills-andy-v2" "../../6 checks/sheet-andy-v2.jpg" 6 270
```

Read every sheet with your own eyes (Read tool on the jpg). Defects found this way on the first
build: a covered hook label, wrong highlight offsets, late chips, a quote too small for a phone,
off-edge tags, an invisible stamp on a photo, a number hidden behind cards, an end-card overflow,
a clipped stamp. None of them would show in a type check.

## Render

`node render.mjs andy ../renders/master-andy-v2.mp4` (crf 14, concurrency 6, gl angle). On Windows
use `--gl=angle`; the default produced tiled frames on other builds. Render both takes. Keep the
masters in `5 build/renders/`.

## Deliver

```
bash "<skill>/scripts/deliver.sh" ../renders/master-andy-v2.mp4 "<vertical root>/<date>/<date> - <Title> - FINAL v2 - Andy.mp4"
```

Two-pass loudnorm with **TP −2.0** (at −1.5 the AAC encode overshot to −1.4), full→tv range,
NVENC p5 cq 19, AAC 256k, +faststart. The script prints duration, format and measured loudness:
paste those numbers into the reply to the user.

## Never

- Delete an earlier FINAL or master. New versions sit alongside the old ones (`v2` next to `v1`).
- Report "done" before the masters pass freezedetect and the sampled frames have been looked at.
