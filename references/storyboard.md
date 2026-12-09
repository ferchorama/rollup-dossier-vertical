# Storyboard and beats

## Timing comes from the voice

1. `python -I tools/words.py <voice.mp3> <script.txt> <out-words.json> [spoken.json]` (the skill's
   scripts are copied into `5 build/tools/`). First write `2 voice/spoken.json` with how every
   number, money amount and symbol is voiced (`{"2021,": "twenty twenty one"}`); the script stops on
   any digit without an entry, and spells 2-5 letter ALL-CAPS acronyms letter by letter. This force-aligns the
   *known script* with torchaudio MMS_FA (wav2vec2) on GPU. It cross-checks with faster-whisper
   large-v3 (VAD on, **no initial_prompt**) and with ffmpeg silencedetect, and prints the speech end.
   - Whisper with a prompt hallucinated an opening that was never spoken, and fuzzy matching then
     reported 100 %. Alignment can't invent words; Whisper is only the witness.
   - A ~0.2 s systematic Whisper offset is Whisper's bias. Trust MMS_FA.
2. `python -I tools/sentences.py words-<who>.json sentences-<who>.json > sentences-<who>.txt`.
   A closing quote mark (double or single) ends a sentence even after "U.S.". Colons do not split:
   a lead-in + quotation ("…read an email aloud: 'Nobody…'") is one sentence; split it in beats.ts
   with `atWord(n, 'Nobody')`.
3. Combine them into `src/data/timing-<who>.json`: `{who, speechEnd, words:[w,s,e][], sentences:[s,e,first,last][]}`.

Do this for **every take** (Andy and Robbie). One storyboard drives both takes through `kw()`.

## Hook check (rule: first sentence ≤ 8 words, ends ≤ 3.0 s)

Count the words in the script's first sentence *before* timing; if > 8 it fails regardless of
speed. Then read its end time off sentences-*.txt. If it misses either limit, tell the user the
exact numbers and offer a rewritten first sentence (≤ 8 words, facts verified) for a re-record, or
a faster re-generate. Never time-stretch or cut inside a word. Build on the take you have meanwhile;
the user decides. (Nvidia: Andy 3.04 s, Robbie 3.30 s. Both were reported.)

## Length check

Speech end + 2.9 s must land 45-90 s. Over 90: ask the user which lines to cut. Under 45 (a
~70-word script runs ~30 s): tell the user before building; never pad with holds or slow-motion.
At ~2.6 words/s, 60-90 s needs ~160-230 words.

## Beat table (`src/lib/beats.ts`, PER FILM)

A beat = one object on screen. It is declared as `{id, cut: atSentence(n) | atWord(n, 'word'), whoosh?}`.

- `atSentence(n)` = max(previous sentence end + 0.08, start − 0.35). The object is up just before
  the sentence starts.
- `atWord(n, 'word')` = word start − 0.12. Use it to split a long sentence on its turn word.
- A beat ends where the next one starts. The last beat ends at speech end.
- **Window 0.5-4.0 s.** `node tools/check-beats.ts` checks both takes and fails on any violation
  (Node 24 strips TS types natively; no build step).
- `whoosh: 'clean' | 'jump'` on chapter-turn beats only (~4 per film), alternating. The end card
  adds one more automatically, so ~5 in the film.

**Splitting long sentences.** At 4.2-4.4 s, split on a word that turns the meaning ("…report: **two**
thousand…", "**rehiring**", "**over** seventy…"). Each half gets a *different* object.
Never stretch one graphic.

## Storyboard table (`3 style research/storyboard.md`)

One row per beat:

| # | beat id | spoken text | object (what the sentence names) | key word → action | bg photo | chip (icon + text) |
|---|---|---|---|---|---|---|
| 1 | hook | "Nvidia is down forty five percent since October." | NVDA price line on a case-file card | "forty" → Figure −45% | jensen-huang-computex | TrendingDown · NASDAQ: NVDA |
| 9 | congress | "Last week, Nvidia's lawyer told Congress about one:" | hearing transcript page | "lawyer" → Hi, "week" → Hi | rayburn | Landmark · U.S. HOUSE · DEC 2 |
| 10 | quote | "They didn't want us to move Mellanox to the U.S." | transcript p.164 + large typed quote | "They" → typing starts | us-capitol | Mic · NVIDIA'S LAWYER |
| 14 | deepseek | "DeepSeek's own report:" | DeepSeek report p.11 crop | "report" → Hi on "2048 NVIDIA H800 GPUs" | hangzhou | MapPin · DEEPSEEK · HANGZHOU |
| 15 | infiniband | "two thousand of them, chained with InfiniBand." | same report, different crop + cable drawing | "InfiniBand" → Hi + Cable draws | datacenter-racks | Cable · INFINIBAND |

**Rules for the object column:**
- **Concrete and literal to the sentence.** It shows the document, place, person or number that is
  spoken. Never an abstract shape.
- **Key moment on the key word** via `kw(take, n, 'word')`. The object enters on the sentence's
  first noun (an object entering on the last word left the frame empty for 2 s), and its emphasis
  (stamp, underline, highlight, redaction peel) lands on the key word.
- **No object, photo or document crop twice** across the film. The same *source* may return as a
  different crop with a different action, and it must be a deliberate callback.
- Frame 0 is fully built (the `hold` prop on Obj), so the first frame of the feed already shows the
  hook object. There is no host on camera in a VO film, so frame 0 shows the story's protagonist:
  a person's photo (Print, or the bg photo) when the story has one, else the company/place.
- Captions show the script's words as written (the script spells numbers out: "FORTY FIVE"); the
  numerals belong to the number slab on screen. On-screen numbers match what is *spoken*
  ("almost six percent" → −5.7 % is fine only if the fact-check says 5.7; "four percent" spoken
  for a computed 4.2 → show 4.2 % only if the script rounds honestly, else ask).
- Numbers are number slabs (`Figure`; never ransom tiles). Each one gets an icon label that says what the
  number counts.

## Chapters

Group the beats into 4-6 chapters (setup → the clause → why it matters → this week → the counter →
what's next). Chapter turns get the whoosh, a background change of *kind* (place → institution), and
a camera kick. Inside a chapter the background may stay on one photo while the objects change.
