# The look: documents on a bright photograph, one type family

This is the approved look as of v4 (2026-12-08). The user approved the concept in v1: *real
documents, highlights, slabs, redaction, evidence*. Each version since came from a user ruling:

| Version | Change (user ruling) |
|---|---|
| v2 | Black desk → a real photo per beat; ransom numbers removed; Lucide icons everywhere |
| v3 | Photo credits on screen |
| v4 | No fonts or text styles from map-story-collage or the old dossier type; captions in the rollup-karaoke-captions layout set in Montserrat Black; brighter photos |
| v6 | No credits or source tags on screen (attribution in the post description); more colour (six hues + red) and more type (Archivo variable widths, Space Grotesk, outline/gradient/two-tone words) |
| v5 | The caption style (black on a `#FEEB02` box) is for captions only: numbers on dark plates with a red bar, red chip icons, red rules instead of highlighter boxes |

**Banned type (user 2026-12-08):**
- *Fonts (graphics):* Libre Caslon, Permanent Marker, Special Elite, Anton, Courier Prime, Newsreader, Montserrat. Captions are the one exception: Montserrat Black, the user's pick.
- *Treatments:* typewriter tags or typed text with a caret, inked rubber stamps, serif numbers with a marker underline, italic display serif, ransom letters, handwritten marker notes.

## Layer stack (bottom → top), in `Film.tsx`

```
<Camera kicks=beat starts>          one clock for everything below (push 1.04 + 0.0022·t, noise drift, kick 0.9 s on each cut)
  <PhotoBg layers=one per beat>     the photo of what is said: cover, blur 1.5px, brightness 1.04, scale 1.06→1.15 + drift, 0.35 s crossfade
                                    light tint .10 (top) → .30 (58%) → .46 (behind captions) → .30 (bottom)
  <div translateY(60px) scale(.84)> the foreground: one object per beat (only beats within ±0.5 s are mounted)
  <PlaceChip>                       top band, left 90 / top 300: dark plate with an 8 px colour edge + Lucide icon 42 in that hue + Barlow Condensed Bold 44
  <EndCard>                         speech end + 0.4 s
</Camera>
<Grain>                             outside the camera: grain 0.10 (re-rolls 12×/s, never frozen) + light vignette 0.32
<Captions>                          outside the camera: karaoke style, box top y 1290
<Audio voice> + whoosh Sequences
```

Bg and fg move on **one** camera clock (user rule): both get the same kick on each cut.

## Geometry (1080x1920)

| Zone | y range | Holds |
|---|---|---|
| Safe top | 0-250 | nothing that is read (the platform UI covers it) |
| Top band | 260-470 | the photo's subject, the PlaceChip at y 300 |
| Object zone | ~470-1250 | the object (designed at full size, rendered at 0.84 → frame floor ≈ 1262) |
| Captions | box 1290-1421 | karaoke line (cap band 1318-1405) |
| Safe bottom | 1450-1920 | nothing that is read (platform caption/buttons) |

Design scenes in 1080-wide coordinates, as if unscaled. Keep every object's design-space bottom at
or above ~1230 (frame ≈ 1250) so it clears the caption box.

## Palette

| Token | Hex | Use |
|---|---|---|
| caption yellow | #FEEB02 | **captions only** (lives in `captions-*.json`, not in the kit palette). Never in a graphic |
| red | #E0322B | **the graphics accent**: number bars, chip icons, rules under document lines, status slabs (DELAYED, NO EVIDENCE), losses |
| plate | rgba(14,14,18,.86) | number plates and chips on the photo |
| hues (v6) | blue #2E6BFF · teal #00B3A1 · violet #7B4DFF · orange #FF6A1A · pink #FF3D7F · green #76B900 | `hueOf(text)`: tags, chip edges/icons, number plates and bars, document headers, gradient words. On manila prefer blue/violet/red |
| paper | #E9E3D6 | document sheets |
| manila | #C8A46A | folders, end card |
| ink | #16151A | text on paper |
| redact | #050505 | redaction bars |
| green | #76B900 | Nvidia, only where the brand itself is meant |
| photo tint | rgba(10,10,14,.10→.46) | over every photo: light, never a dark grade |

## Type: Barlow for graphics, Montserrat Black for captions (OFL, self-hosted in `public/fonts`; a font failure cancels the render)

| Role | Face | Size |
|---|---|---|
| Captions | Montserrat Black 900, uppercase, karaoke layout | cap 87 px (4.537 % of H), box 131 px, outline 5 px |
| Key numbers (`Figure`) | Archivo 900 (normal width), white on a dark plate with a colour edge bar, or on a solid colour plate (on paper), or on red | 77-200 |
| Chips and tags | Barlow Condensed Bold 700, uppercase; tags are solid colour plates or dark glass with a colour edge | 40-66 (floor 36) |
| Status slabs (`Stamp`) | Archivo 900 at 118 % width, uppercase, semantic colour (red alert, orange delay, blue legal, violet secrecy, green Nvidia) | 43-103 |
| Document headers | Space Grotesk 700, or Archivo 900 extended (125 %) / narrow (62 %) in a hue | 40-66 |
| Quotes | Space Grotesk 500-700; the key word may switch to Archivo extended with a gradient fill | 60-108 |
| Headlines and quotes on cards | Barlow 700-800 | 56-104 |
| Body and document mock-ups | Barlow 500-600 | 36-44 |
| End-card handle | Archivo 900 | 112 |


## Photos (see assets.md for sourcing)

- One photo per beat, chosen from the sentence's place, institution, company, thing or person.
  Plan it in `src/lib/bgplan.ts` as an ordered fallback list.
- Use `pos` (object-position) to put the subject in the top band, e.g. a keynote portrait gets
  `'50% 30%'`.
- Keep them bright. If a photo is dark by nature (a stage shot), choose another or reframe it.
  Never darken the whole grade to make text read: text sits on plates and slabs.

## Icons (Lucide, `lucide-react`, strokeWidth 2.2-2.4)

The user asked for many. Every chip, tag and figure label carries one. It names the kind of thing:

| Meaning | Icons used |
|---|---|
| place | MapPin, Landmark (government), Ship (port), Building2, Plane (aviation), Factory |
| law / courts | Scale, Gavel, ScrollText, FileWarning |
| secrecy | Lock, EyeOff |
| speech / testimony | Mic, Quote |
| money / markets | TrendingDown, BadgeDollarSign, CalendarClock |
| tech | Cpu, Network, Cable, Server |
| people | Users, UserCheck |
| deal | Handshake, PenLine |
| investigation | Search, FileSearch |
| time | Hourglass, CalendarClock |

## Motion grammar

- Objects slide in from a side and land with a small back-overshoot. They keep an idle noise drift
  while resting and slide out the opposite way at the next beat. Nothing ever freezes.
- Emphasis on the key word: a red rule drawn under the line (`Hi`), a slab punch (0.16 s, 1.25 → 1), a
  number slab wiping in (then its digits rise), a redaction wipe or peel, text building word by word.
- Camera kick on every cut; a bigger change (photo kind plus whoosh) on chapter turns.

## End card (always)

Manila card on the last photo (END_BG). It holds an "END OF FILE" slab, **@therollupco** in Barlow
Condensed ExtraBold 150, a recap row of 2-3 number slabs (size ~92) with labels, and "THE ROLLUP".
It starts at speech end + 0.4 s, holds 2.5 s, and gets a whoosh. This is the Clav Pump layout
restyled to the theme.
