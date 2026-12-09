# Template: Nvidia Secret Clause v2 (the worked example)

This is a full, working Remotion 4.0.547 project. To start a new film:

```
cp -r template/remotion "vertical/<date>/<Title>/5 build/remotion"
cd ".../5 build/remotion" && npm ci
```

Then fill `public/voice/voice-<who>.mp3`, `public/img/` (document crops, portraits, logos) and
`public/bg/` (photos), and write `src/data/bg-available.json` (the ids present in `public/bg`).

| File | Keep / PER FILM |
|---|---|
| `src/lib/kit.tsx`, `src/Props.tsx`, `src/Captions.tsx`, `src/Film.tsx`, `src/lib/fonts.ts`, `src/lib/timing.tsx` | keep (house components). `Desk` and `Ransom` in kit.tsx are v1 only and banned |
| `src/lib/beats.ts` | **PER FILM**: the beat list |
| `src/lib/bgplan.ts` | **PER FILM**: photo fallbacks, pos, chip icon + text |
| `src/Scenes.tsx` | **PER FILM**: one `case` per beat (read it as the example of how scenes are written) |
| `src/EndCard.tsx` | **PER FILM**: recap figures only; keep the layout |
| `src/Root.tsx`, `render.mjs`, `stills.mjs` | **PER FILM**: composition id prefix (`Nvidia-`) |
| `src/data/timing-*.json` | **PER FILM**: from scripts/words.py + sentences.py |
| `src/data/nvda.json` | **PER FILM**: price data, if the story has a ticker |
| `public/fonts`, `public/sfx` | keep (OFL fonts; Earshot-made SFX, recipes + hashes in `sfx/sfx_manifest.json`; `python -I scripts/earshot_sfx.py verify template/remotion/public/sfx`) |

Rendering will fail loudly (by design) if a beat has no photo in `public/bg`, a key word is missing
from the take, or a font fails to load.
