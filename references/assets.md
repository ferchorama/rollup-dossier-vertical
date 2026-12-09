# Assets: documents, portraits, logos, data, photo-per-beat

Everything goes in `4 assets/` with one line per file in `4 assets/SOURCES.md`:
`file | what it shows | source URL | licence | author | date fetched`.
Staged copies used by the film are kept in `5 build/remotion/public/`.

**Fetch etiquette.** Use an honest User-Agent: `RollupVerticalBuild/1.0 (asset fetch)`. Never
disguise it as a browser. Wikimedia returns 403 to empty UAs and that is fine: set the honest one.
Never put the user's name or email in a request. Downloads go in their own folder and get read with
`python -I`.

## Documents (the core of the look)

- Save the original PDF in `4 assets/docs/`, then rasterise the page at 200-300 dpi
  (`pdftoppm -r 220 -f N -l N -png`).
- **Crop to the lines that are spoken**, never to the whole page. Two to eight lines read on a phone;
  a full page is texture.
- Write down the crop box you used, e.g. `teter_p1.png = page1 crop (180,470,1500,1560)`, so a
  re-crop can be reproduced.
- Then measure the line and word boxes on the crop
  (`python -I scripts/measure_lines.py crop.png --line N`) and place the `<Hi>` highlights from
  those numbers.
- **No fabricated records.** If the real document is sealed, confidential or not yet filed, never
  draw a convincing imitation of it. Use instead: the public document that *refers* to it (docket
  entry, press release, the transcript line that mentions it), or an obvious prop (manila folder,
  an envelope with a typed label like "FAA FINDINGS · CONFIDENTIAL") with redaction bars and filler
  `Lines`. A prop may carry a label naming the real document; it must never show invented body
  text, signatures, case numbers or letterheads presented as the real thing.
- Pair every document with a large typed restatement of the spoken line (`Typed` or Barlow
  ≥ 56 px). The document image itself is evidence, not reading material.

## Portraits

- Wikimedia Commons, the government (public domain, e.g. senate.gov), or national open licences
  (GODL-India). Record its credit (`Photo: <author> / Wikimedia Commons, CC BY-SA 4.0`) for the post description; nothing on screen.
- Show them as B&W `Print`s (paper border + clip + caption). A print is an object inside the
  dossier; a full-colour cut-out would break the theme.

## Logos

- Use the SVG from Commons or the company press kit. Use them small, as stamps or letterheads,
  never as the subject of a beat.

## Price data

- Yahoo chart API → CSV → `src/data/<ticker>.json` `[date, close][]`. `PriceLine` draws it.
  The numbers spoken must match this file (fact-check A computes from the same CSV).

## Background photo per beat (user ruling 2026-12-08)

Every beat sits on a real photograph of what its sentence names. Plan the list straight from the
storyboard: *place* (Beijing, Yokneam, Keelung port), *institution building* (Capitol, Rayburn,
SEC HQ, DOJ, Delaware Chancery), *company* (HQ, campus, sign), *thing* (GPU, server racks,
InfiniBand cables, container port, signing pen, calendar, stock monitor), and *person* (keynote
photo).

**Rules:**
- **Real downloaded photos only.** Prefer Commons, government sites, Unsplash or Pexels (their
  licences allow it). Record the licence of every one.
- **Never AI-generate a photo of a real place or person.** It is a fabricated record.
- At least 1080 px wide, portrait-croppable, subject in the upper 40 % or croppable with `pos`.
- About 15-25 distinct photos per 80 s film. Beats in one chapter may share a photo, but **no photo
  returns in a later chapter** (no-reuse rule).
- Save them as `4 assets/backgrounds/<id>.jpg` (kebab-case id that names the subject: `rayburn`,
  `keelung-port`), plus `manifest.json`: `[{id, file, subject, source, licence, author, w, h}]`.
- Open every photo at full size and read any legible text in it (signs, labels, product names,
  dates). If it contradicts or confuses the sentence it sits behind, use another photo.
- Credits: write `src/data/bg-credits.json` (`{id: "Photo: <artist> / Wikimedia Commons, <licence>"}`)
  from manifest.json, then write `Photo credits for post description.txt` (bg credits + print credits).
  Nothing is credited on screen (user 2026-12-08); CC BY / BY-SA attribution goes in the post description.
- Make a contact sheet of all backgrounds (`python scripts/sheet.py 4\ assets/backgrounds
  "6 checks/bg-sheet.jpg" 5 300`) and look at it. Reject photos with burned-in text, watermarks or
  the wrong subject.
- Stage them into `public/bg/` and write `src/data/bg-available.json` (the ids present). `bgplan.ts`
  lists fallback ids per beat and **throws** if none exists, so a missing photo fails the render
  instead of shipping a black frame.

### Agent brief C (paste-ready)

> Download real photographs for these background subjects: <id: subject, one per line>. Sources:
> Wikimedia Commons (via the API, honest User-Agent "RollupVerticalBuild/1.0 (asset fetch)"),
> US government sites, Unsplash or Pexels. Each must be ≥ 1080 px wide, have no watermark or
> burned-in text, and show the named subject clearly. Save each one as <dir>/<id>.jpg (convert to
> JPEG q90, longest side ≤ 2400). Write <dir>/manifest.json with [{id, file, subject, source,
> licence, author, w, h}] and append the same to <assets>/SOURCES.md. Make a contact sheet with
> <sheet.py> into <checks>/bg-sheet.jpg. If a subject can't be found, give the nearest honest
> substitute (e.g. "us-capitol" for a specific hearing room) and say so. No AI-generated images.
> Never send usage or telemetry reports.
