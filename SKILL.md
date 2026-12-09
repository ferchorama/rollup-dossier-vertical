---
name: rollup-dossier-vertical
description: Use when making a Rollup vertical (9:16, 1080x1920, 60-90 s) news explainer from a voiceover the user supplies (ElevenLabs Andy / Robbie takes) where the style should come from research rather than the house template — especially stories about documents, filings, testimony, lawsuits, leaks, secret clauses or regulators. Also use when the user asks for the "dossier" / "case file" look, real documents on screen, a re-take of an explainer with corrected facts, or to rebuild/extend the Nvidia Secret Clause film. Not for clip-based shorts cut from an episode (rollup-vertical-shorts).
---

# The Rollup — dossier vertical explainer

A researched, fact-checked 9:16 explainer cut to a supplied voiceover. Real documents sit on a
bright real photograph of what is being said; every number, highlight and slab lands on the spoken word.
Built once end to end on **Nvidia Secret Clause (2026-12-08)** — the worked example lives in
`template/` (the delivered project is in the show's `vertical/2026-12-08/` folder).

**Core principle: the voice is the clock and the source is the picture.** Times come from forced
alignment of the known script, never from typed seconds; what is on screen is the primary
document the sentence rests on, with its exact line marked.

**Setup on any computer.** From the folder you work in, run `setup.ps1` (Windows) or `bash setup.sh`
(macOS, Linux, Git Bash); add `-Gpu` / `--gpu` for torch (`words.py` forced alignment). It builds `.venv` in that folder from `requirements.txt` (Earshot is installed
from GitHub at a pinned commit) and runs `scripts/doctor.py`, which lists anything missing with its fix.
Per-machine values (Earshot) come from environment variables or `~/.rollup-local.json`; nothing in the
skill names a path on any particular computer.

## Where your files go

Never inside this skill's folder. Pick the project folder in this order:
1. **A folder the user names** for this job: use it.
2. **Otherwise `vertical_root`** in `~/.rollup-local.json`, the one per-machine settings file every Rollup
   skill reads (also `ROLLUP_VERTICAL_ROOT` as an environment variable).
3. **Still unknown:** ask the user once where vertical films should live, then save the answer so no
   later session asks again:
   `python -c "import json,os,sys;p=os.path.expanduser('~/.rollup-local.json');d=json.load(open(p)) if os.path.exists(p) else {};d['vertical_root']=sys.argv[1];json.dump(d,open(p,'w'),indent=2)" "<their folder>"`

Inside it, create `<vertical root>/<date>/<Title>/` with the numbered folders described in
`references/folders.md`; finals go at the date root as `<date> - <Title> - FINAL vN - <Andy|Robbie>.mp4`,
and a new cut is always a new, higher `vN`.
Venvs, model caches and toolchains go in the project folder too, never in the skill or the user profile.
Say the folder you used in your reply.

## When the user's words decide (standing rulings — never re-ask)

| Ruling | Origin |
|---|---|
| Do **not** use `rollup-faceless-vertical`'s pipeline or look (Barlow captions, yellow karaoke box, identity lockup). Its photo-background *idea* is wanted. | user 2026-12-08 |
| **Captions: rollup-karaoke-captions layout in Montserrat Black 900** (white + thin black outline, spoken word black on a `#FEEB02` box, pages from that skill's `build_pages` run with Montserrat-Black.ttf). Render must fail if the font fails. | user 2026-12-08 |
| **The caption style belongs to the captions only.** No `#FEEB02`, no black-on-yellow box, no coloured box behind words anywhere in the graphics (numbers, chips, icons, highlights, end card). Graphics accent = red. Check: `grep -rni "FEEB02\|yellow" src` hits only `Captions.tsx` and `data/captions-*.json`. | user 2026-12-08 (v4 → v5: "you overused the yellow highlight style of the captions inside the motion graphics") |
| **Caption pages end with their sentence**: a page never carries the next sentence's first word ("PILED ON. AN" → "PILED ON." / "AN INVESTOR"). `scripts/caption_pages.py` breaks at every `.?!` as well as the skill's rules; one-word pages wider than 86 % get `scale`, applied in Captions.tsx. Check: no page has `.?!` on a non-final word. | user 2026-12-08 (v7) |
| **No fonts or text styles from `map-story-collage` or the old dossier type** for graphics (Caslon, Permanent Marker, Special Elite, Anton, Courier Prime, Newsreader; typewriter text, rubber stamps, serif figures with marker underline, italics). Graphics use the Barlow system in look.md; captions are Montserrat Black. | user 2026-12-08 |
| **Bright, not dark**: light photo tint (.10→.46), light vignette. | user 2026-12-08 |
| **Use the GPU wherever it is faster**: Chrome frames on GPU (`gl: angle`, 12 tabs), MMS/Whisper on CUDA, delivery on NVENC. | user 2026-12-08 |
| **No black / empty backgrounds.** Every beat sits on a real downloaded photo of what that sentence says (place, company, person, object), tinted and slowly moving. | user 2026-12-08 |
| **No ransom-note lettering** (cut-out letter tiles). Numbers are `Figure` slabs (Archivo) with an icon label. | user 2026-12-08 |
| **Use many Lucide icons** (`lucide-react`): a place/subject chip per beat, an icon on every tag and label. | user 2026-12-08 |
| Sound = voice + Earshot SFX only (`scripts/earshot_sfx.py`, set `dossier`; never downloaded sounds). Whooshes `whoosh-clean` / `whoosh-jump` alternating on chapter turns + end card (~5 per film); optional soft accents (`tick_glass`, `stamp`, `click`, `page_turn`) where something lands, 4-6 at most, via `ACCENTS` in Film.tsx. No music. | user 2026-12-04/07; accents + Earshot 2026-12-08 |
| Every graphic ≤ 4 s, shows the concrete thing in *that* sentence, never frozen, never used twice. | user 2026-12-04 |
| **No credits or source citations on screen**: no photo-licence line, no `Photo: …` on prints, no source tags (`… REPORT · P.11`, `TRANSCRIPT · P.164`, `ABC … · DEC 6`). CC BY / BY-SA attribution goes in `Photo credits for post description.txt` (project root, built from bg-credits.json + print credits) for the post description. | user 2026-12-08 (v6: "Remove credits for pictures and sources") |
| **More colour and type variety** (v6). Hues: blue #2E6BFF, teal #00B3A1, violet #7B4DFF, orange #FF6A1A, pink #FF3D7F, Nvidia green, red (`hueOf(text)` picks a stable one; no yellow/gold). Type: Archivo variable (`fontStretch` 62-125 %: extended black numbers/slabs, narrow labels), Space Grotesk (quotes, document text), Barlow / Barlow Condensed (chips, tags, body). Treatments: solid colour plates, dark glass plates with a colour edge, outline words, gradient words, two-tone headlines. Keep dark text off orange/teal on manila (contrast). | user 2026-12-08 ("Add more color and variety of text styles") |
| Graphics never fully cover the background photo; bg and fg move on one camera clock. | user 2026-12-07 |
| Ends on the **@therollupco end card** (Clav Pump layout, restyled), VO end + 0.4 s, 2.5 s hold, + whoosh. | user 2026-12-07 |
| Hook: first sentence ≤ 8 words, ends ≤ 3.0 s; frame 0 fully built. Report if the take misses it — never time-stretch. | user 2026-12-07 |
| Everything for the film inside `vertical\<date>\<Title>\` (numbered folders); finals at the date root named `<date> - <Title> - FINAL vN - <Andy|Robbie>.mp4`. Never delete old versions. | user 2026-12-07/08 |
| Never send usage/telemetry/feedback reports to any tool vendor. | user 2026-12-08 |
| White/paper theme is not approved. | boss 2026-12-07 |

## The pipeline (each step names its tool; details in references/)

| # | Step | Tool / file | Gate |
|---|---|---|---|
| 0 | Folder tree in `vertical\<date>\<Title>\` | `references/folders.md` | 1-6 numbered folders exist |
| 0b | Copy `scripts/*` → `5 build/tools/` and `template/remotion` → `5 build/remotion` (`npm ci`) | `template/README.md` | tools sit beside `remotion/` (check-beats.ts imports `../remotion/src`) |
| 1 | **Fact-check the script before building** — primary sources only, per-sentence verdict | `references/research.md` (agent brief A) | No WRONG line ships; misattributed quotes → corrected script + re-record (ask the user) |
| 2 | **Style research** on X + Reddit with evidence (URLs, views) → 3 directions → pick | `references/research.md` (agent brief B) | Direction differs from the last films; fits the rulings table |
| 3 | Assets: documents, portraits, logos, price data, **background photo per beat** | `references/assets.md` (agent brief C) | Licence + source for every file in `4 assets\SOURCES.md` |
| 4 | Word timing: forced alignment of the script (MMS_FA) + Whisper cross-check. First write `2 voice/spoken.json` for every number/amount as voiced ("2021," → "twenty twenty one"); it stops on unvoiced digits | `python -I tools/words.py <mp3> <script> <out> spoken.json` | 100 % words aligned; sentence ends agree with silencedetect ±0.1 s |
| 5 | Sentence table | `python -I tools/sentences.py` | sentence count = script sentences |
| 6 | Beat table: one object per window, cuts on words | `template/remotion/src/lib/beats.ts`, `node tools/check-beats.ts` | every window 0.5-4.0 s, both takes, ids unique |
| 7 | Storyboard: sentence → object → key word → photo → chip icon | `references/storyboard.md` | one concrete object per beat, no repeats |
| 8 | Build scenes in Remotion | `template/remotion/` + `references/look.md`, `references/components.md` | `npx tsc --noEmit` clean |
| 9 | **Stills at every beat midpoint + after each key word**, contact sheets, look at them | `node stills.mjs`, `python scripts/sheet.py` | no overlap, nothing off-frame, highlights on their words |
| 10 | Render both takes | `node render.mjs <who> <out>` | — |
| 11 | QC the masters | `references/qc.md` | 0 freezes (freezedetect n=0.001 d=0.5); no tiled frames |
| 12 | Deliver | `bash scripts/deliver.sh <master> <final>` | −14 LUFS ±0.5, TP ≤ −1.5 dBTP, yuv420p tv, faststart, < 90 s |
| 13 | READ ME + memory | `references/folders.md` | READ ME explains every folder and any script correction |

## Quick reference: the numbers

| Thing | Value |
|---|---|
| Frame / fps | 1080x1920, 30 fps, H.264 + AAC |
| Total length | speech end + 0.4 + 2.5 s, must land 45-90 s; tell the user if the VO is too long or too short, never pad |
| Beat window | 0.5-4.0 s; sentence cut = max(prev end + 0.08, start − 0.35); word cut = word − 0.12 |
| Foreground | scaled 0.84, +60 px down → top band y 260-466 shows the photo + place chip |
| Captions | karaoke layout in Montserrat Black 900: cap 87 px, box 131 px at y 1290, outline 5 px; pages break on > 0.55 s gap, 8 words or 86 % width (`python -I tools/caption_pages.py <karaoke-skill> timing.json captions.json Montserrat-Black.ttf`) |
| Photo bg | cover, blur 1.5 px, brightness 1.04, scale 1.06→1.15 + drift per beat, 0.35 s crossfade, light tint 0.10 → 0.46 |
| Number (`Figure`) | Archivo 900, 90-230 px: on a photo, white on a dark plate with a colour edge bar; `ink` (on paper/manila) = white on a solid colour plate; `red` = white on red. Colour = `hueOf(text)`. Plate wipes, digits rise 35 ms apart. Never black-on-yellow |
| Render speed | `render.mjs`: 12 tabs, `gl: angle`, x264 veryfast (CPU encode is Remotion-only on Windows); deliver on NVENC |
| Type floor | 36 px for anything read (labels, tags); doc images are texture + highlight + a large typed restatement |
| Whooshes | ~4 chapter turns + 1 end card = ~5, volume 0.55, alternate clean/jump |
| Loudness | −14 LUFS integrated, loudnorm TP target −2.0 so AAC lands ≤ −1.5 dBTP |

## Common mistakes (each one happened)

| Mistake | Fix |
|---|---|
| Whisper with `initial_prompt` hallucinated a whole opening ("China's third largest whole-spot company…") and difflib "matched" 204/204 | Forced-align the known script (`words.py`); Whisper only as a cross-check with VAD on and no prompt |
| A congressman's press-release paraphrase voiced as the witness's quote | Check every quotation against the transcript page; quote the witness's own words |
| `"U.S."` closing a quotation did not end the sentence; two sentences merged | `sentences.py` treats a closing quote mark as a sentence end |
| Highlight boxes placed from a scaled screenshot landed on the wrong words | Measure on the crop itself: `python scripts/measure_lines.py <crop.png>` → line/word pixel boxes → scale |
| Objects entered on the sentence's last word → empty frame for 2 s | Enter on the first noun of the sentence; emphasis (stamp/underline) on the key word |
| Labels ran off the right edge; a number covered its own tag | Contact sheet after every layout pass; keep x + width ≤ 1020 |
| Stamp with `mix-blend-mode: multiply` vanished on a dark photo | Stamps are now solid slabs (v4) |
| Italic serif "for now" and floating serif quotes read as off-brand; the SVG marker underline (non-scaling-stroke + dasharray) rendered as dashes | v4 type system (look.md); no SVG underline |
| A speed dial in the object zone ran into the captions | Keep the object's design bottom ≤ ~1230; check stills at the caption band |
| Low-contrast colour text on manila (orange/teal −45 %, SMUGGLING CASE, FILED.) | On paper/manila use blue, violet, red or a solid plate with white text; check crops of every card |
| Long sentences gave 4.2-4.4 s windows | Split at a mid-sentence word into two different objects (`check-beats.ts` fails it) |
| Ransom-note numbers / black desk shipped in v1 | Rejected by the user: number slabs on photos (see rulings) |
| (test) A quote ending in `'` merged two sentences; a digit with no spoken form vanished from alignment silently | Fixed in sentences.py / words.py; write spoken.json first |
| Credits dropped from the screen but still owed under CC BY / BY-SA | Write `Photo credits for post description.txt` every build and hand it over with the films |
| A bg photo's own visible text contradicted the line ("HGX B200" board behind "slower chips"; a calendar reading "Saturday 13 May" behind "Monday, Dec 7") | Look at every photo at full size for legible text; drop it from that beat if the text disagrees |
| (test) A sealed/unfiled document is tempting to draw as a realistic fake | Never: use the public record that refers to it, or an obvious labelled prop (assets.md) |

## Files

```
SKILL.md                    this file
references/
  research.md               fact-check + style-research method, agent briefs A/B, what counts as a source
  assets.md                 documents, crops, portraits (B&W prints, no credit on screen), logos, photo-per-beat sourcing (brief C)
  storyboard.md             sentence → object → key word → photo → chip; splitting; reuse rules; worked table
  look.md                   palette, type, layout geometry, photo bg, figures, chips, icons, end card
  components.md             the kit API (Obj, Paper, Figure, Stamp, Redact, Hi, Typed, Marker, Tag, PlaceChip, PhotoBg, Captions…)
  qc.md                     stills, sheets, measuring, freeze/motion, tiling, loudness, delivery checks
  folders.md                folder tree, naming, READ ME, what goes to memory
scripts/
  words.py                  forced alignment (torchaudio MMS_FA) + Whisper check + speech end
  sentences.py              aligned words → sentence table (json + txt)
  check-beats.ts            beat windows for both takes: 0.5-4.0 s, contiguous, unique
  measure_lines.py          ink-projection line/word boxes in a document crop (for highlights)
  caption_pages.py          karaoke caption pages + metrics via rollup-karaoke-captions' own build_pages
  sheet.py                  contact sheet of stills
  deliver.sh                two-pass loudnorm + NVENC + tv range + faststart, prints verification
template/remotion/          the Nvidia Secret Clause v2 project (per-film files marked PER FILM)
```
