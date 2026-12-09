# Folder layout, naming, READ ME, memory

## Tree (user rule: everything inside the date folder; never `vertical/work/`)

```
<vertical root>\<date>\
  <date> - <Title> - FINAL v1 - Andy.mp4          finals at the date root
  <date> - <Title> - FINAL v1 - Robbie.mp4
  <date> - <Title> - FINAL v2 - Andy.mp4          new versions sit beside old ones; nothing deleted
  <Title> VO - corrected.txt                      only if the script was corrected (paste-ready for ElevenLabs)
  ElevenLabs_...mp3                               the user's originals stay where they put them
  <Title>\
    READ ME.txt
    1 script and facts\   script.txt, vo-script-corrected.txt, fact-check.md
    2 voice\              voice-andy.mp3, voice-robbie.mp3, words-*.json, sentences-*.json/.txt, first takes (superseded)\
    3 style research\     style-research.md, storyboard.md
    4 assets\             docs\ portraits\ logos\ backgrounds\(+manifest.json) fonts\ sfx\ data\  SOURCES.md
    5 build\              remotion\ (the project), tools\ (copies of the skill scripts used), renders\ (masters),
                          v1 source\ (snapshot of src before a new version changes it)
    6 checks\             stills-<who>-vN\, sheet-<who>-vN-*.jpg, bg-sheet.jpg, master-<who>-vN-frames\
```

Copy the voice files into `2 voice/` under plain names. Never move or rename the user's originals.

## Versioning

- Before changing the code for vN+1, snapshot `src/`, `stills.mjs` and `render.mjs` into
  `5 build/vN source/`.
- A new version must be **a totally different, high-impact approach** when the user asks for a new
  version unprompted. When the user lists specific changes (as with v2: no ransom, photos, icons),
  make those changes and keep what was approved.
- Name finals `<date> - <Title> - FINAL vN - <Andy|Robbie>.mp4`. `<date>` is the date folder the
  user's VO files sit in (the build day), not the story's date. `<Title>` is 2-4 words naming the
  story ("Nvidia Secret Clause"), chosen by you and stated in the reply so the user can rename it.

## READ ME.txt (plain text, for a human opening the folder)

Write these sections: the finished films (paths) → the look in one paragraph → what's in each
folder → why the VO was re-recorded (if it was), quoting the primary source → what changed per
version → rebuild commands.

## Memory

Write a memory only for a new *user ruling* (feedback) or a project decision that the repo doesn't
record. Add the ruling to this skill's rulings table in the same turn. Don't save code structure or
fix history; the skill and the build folder hold those.
