# Components (template/remotion/src)

Every function takes `t` (seconds, from `useSec()`) so that everything is a pure function of the
frame. The `random()` and `noise2D()` seeds are strings, so renders are deterministic across
machines and stills match the master.

## Timing helpers: `lib/timing.tsx`

| Export | Does |
|---|---|
| `TAKES.andy / .robbie` | Imports `data/timing-<who>.json` |
| `kw(take, n, word, nth=0, edge='s')` | Time of `word` in sentence `n` (0-based). **Throws if the word isn't there**, so a re-recorded take with different words fails loudly instead of mistiming |
| `sStart(take,n)` / `sEnd(take,n)` | Sentence bounds |
| `FPS` 30, `END_GAP` 0.4, `END_HOLD` 2.5, `totalSec(take)` | Film length |
| `TakeProvider` / `useTake()` | Gives scenes the take for the current composition |

## Kit: `lib/kit.tsx`

| Component | Props | Notes |
|---|---|---|
| `Camera` | `t, kicks[]` | Wraps bg + fg. Push, noise drift, 0.9 s kick at each time in `kicks` |
| `PhotoBg` | `t, layers:{src,from,to,pos?}[]` | See look.md. Only layers within ±0.4 s are mounted |
| `PlaceChip` | `t, from, to, I, text` | Top band chip; `I` = Lucide component |
| `PhotoCredit` | — | **Not used since v6** (user: no credits on screen). Kept in kit.tsx only for reference |
| `Figure` | `text, t, at, size=150, tone='paper'|'ink'|'red', label?, icon?` | Number in Archivo 900. Photo: white on a dark plate + colour edge bar; `ink` (on paper): white on a solid colour plate; `red`: white on red. Colour = `hueOf(text)` |
| `Paper` | `x,y,w,h, rot?, tone='paper'|'manila'|'white'` | Sheet with fibre texture + contact shadow |
| `Stamp` | `text, t, at, color=hueOf(text), size=64, rot` | Status slab: solid colour, Archivo 900 at 118 % width, uppercase, punches in 1.25 → 1; rot clamped ±3°; never wraps. Pass a semantic colour |
| `Redact` | `x,y,w,h, t, at, peel?` | Wipes on at `at`, peels back at `peel` (reveal) |
| `Typed` | `text, t, at, dur, style?` | Barlow 600, builds word by word (no typewriter, no caret) |
| `Marker` | `d (svg path), t, at, dur?, color?, width?` | Hand-drawn stroke (underline, circle a *word*, never circle the background) |
| `Tag` | `children, I?, size=40, color?, bg?` | Label with a Lucide icon, nowrap. No `bg` → `hueOf(text)`: solid colour plate, or (odd-length text) dark glass with a colour edge and colour icon. Never a source citation |
| `Ico` | `I, size=40, color?` | Bare Lucide icon at house stroke |
| `Grain` | `t` | Outside the camera |
| `ramp, land, idle, win, clamp, C` | | Easing helpers + palette |
| `Captions` | `who, t, hideAfter` | Karaoke captions from `data/captions-<who>.json` (made by `tools/caption_pages.py`) |

## Props: `Props.tsx`

| Component | Props | Notes |
|---|---|---|
| `Obj` | `t, from, to, dir='b', delay?, rot?, seed?, x?, y?, z?, hold?` | **Every beat's object goes inside one.** Slide in, overshoot, idle, slide out. `hold` = already on at frame 0 (hook) |
| `At` | `x,y,w?,h?,rot?` | Absolute box |
| `Pic` | `src, w, h?` | `staticFile` image |
| `Print` | `src, w, h, caption?` | B&W print + clip + caption (Archivo narrow). No credit on screen; record it for the post description |
| `Hi` | `x,y,w,h, t, at, dur?, color?` | Red rule drawn under a document line (at the foot of the x,y,w,h box), never a box behind the words. **Coordinates measured** with `scripts/measure_lines.py`, scaled to the displayed image width |
| `Lines` | `n, w, gap?, seed?` | Fake typed lines for filler paper |
| `Chip`, `Server`, `IdCard`, `Cable`, `Dial` | | Drawn objects (GPU, server, badge, cable path, gauge) |
| `PriceLine` | `w, h, t, at, dur?, fromDate?` | Draws the closes from `data/<ticker>.json` |

## Scene pattern (`Scenes.tsx`, PER FILM)

```tsx
/* 10b: "two thousand of them, chained with InfiniBand." (the real v2 scene) */
case 'infiniband': {
  const ib = k(10, 'InfiniBand');
  return (
    <Obj t={t} from={from} to={to} dir="t" seed={15}>
      <Paper x={60} y={340} w={960} h={330} tone="white" rot={1}>
        <At x={20} y={40}><Pic src="img/deepseek_31.png" w={920} /></At>
        {/* boxes measured on the 1326 px crop with measure_lines.py, x 920/1326 */}
        <Hi x={514} y={45} w={256} h={26} t={t} at={from + 0.08} dur={0.35} />   {/* "2048 NVIDIA H800 GPUs" */}
        <Hi x={174} y={96} w={146} h={26} t={t} at={ib - 0.05} dur={0.35} />     {/* "InfiniBand (IB)" on the word */}
      </Paper>
      <At x={130} y={720}><Figure text="2,048" t={t} at={from + 0.1} size={170} label="NVIDIA H800 GPUs" icon={<Ico I={Cpu} size={38} />} /></At>
    </Obj>
  );
}
```

`k(n, 'word')` is `kw(take, n, 'word')` bound to the current take. One object per beat, its key
moment on a spoken word, and a large readable restatement of whatever the document image shows.

## Per-film files (change these; keep the rest)

| File | What changes |
|---|---|
| `src/lib/beats.ts` | The beat list (ids, cuts, whooshes) |
| `src/lib/bgplan.ts` | Photo fallbacks, pos, chip icon + text per beat; END_BG |
| `src/Scenes.tsx` | One `case` per beat |
| `src/EndCard.tsx` | The recap figures |
| `src/Root.tsx` | Composition ids (`<Title>-andy/-robbie`) |
| `src/data/*` | timing-*.json, captions-*.json, price data, bg-available.json, bg-credits.json |
| `public/img, public/bg, public/voice` | This film's assets |
| `render.mjs`, `stills.mjs` | The composition id prefix |
