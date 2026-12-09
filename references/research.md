# Research: fact-check first, then style

Two research jobs run before any build. They are independent, so dispatch them as two background
agents in one message, and do the timing work (words.py) while they run.

## A. Fact-check the voiceover (before a single frame is built)

The VO is a script someone wrote quickly. On Nvidia Secret Clause the first script had four errors.
One of them was a quotation put in the wrong mouth. That forced a re-record, and a published
misquote would have been far worse.

**The rawest material, in order of trust.** Never use a summary of these when the original can be had.

| Claim type | Primary source |
|---|---|
| What someone said in a hearing | The committee's transcript PDF: page and line |
| What a company disclosed | The SEC filing itself (EDGAR: 8-K, 10-Q, NT 10-Q, S-1) |
| What a regulator decided | The regulator's own notice (SAMR announcement, DOJ press release, court docket) |
| Stock moves | Daily closes (Yahoo chart API → `4 assets/data/*.csv`), computed yourself |
| Technical claims (GPUs, interconnects) | The company's own paper or report, page cited |
| Court filings, settlements, deadlines | The docket (CourtListener/RECAP free mirror of PACER; state court e-filing), document number |
| Testimony read in court (e.g. an email read aloud) | The trial transcript if public; otherwise two independent outlets that were in the room, and say "according to" in the script |
| Whistleblower complaints, agency findings | The agency's own record (FAA, OSHA, SEC orders), a court exhibit, or the complainant's lawyer's published filing |
| "X reported" | The outlet's article; check the byline is the outlet named in the script |

**Per-sentence verdict table** in `1 script and facts/fact-check.md`:

| # | Script sentence | Verdict | Primary source (URL + page/line) | Note / suggested wording |

Verdicts: `OK`, `OK-ROUNDED` (say the exact value), `NEEDS WORDING`, `WRONG`.

**Rules learned:**
- **Quotation marks need the speaker's exact words from the transcript.** A congressman's press release
  paraphrased the witness ("not to onshore critical technology to the United States"). The witness
  actually said "They didn't want us to move Mellanox to the U.S." (p.164, line 3).
- **Check credits.** "Per Semafor" was wrong. The date came from Nvidia's own SEC late-filing notice.
- **Check singular and plural, and every count.** "Affairs" should have been "affair". The count was
  "nine charged, one from Nvidia".
- **Never overclaim causality.** "DeepSeek did exactly that" became what the report says: 2,048 H800
  GPUs linked with InfiniBand (p.11).
- **Hedges the official used must survive.** If the Attorney General said "no evidence, for now", the
  script keeps "for now".
- **Compute the numbers yourself** from the CSV, e.g. close-to-close, with dates stated:
  −45 % since Oct 6.
- **Internal contradictions are WRONG too**: "just paid" vs "filing is due Friday", a date before
  the event it describes, a figure that matches a different famous case.
- **Relative dates** ("Tuesday", "last week") get an absolute date in fact-check.md, and the chips
  show the absolute date.
- **OK-ROUNDED**: the screen shows the exact computed value only if the spoken rounding is honest
  (4.2 → "four percent" OK); otherwise the line is NEEDS WORDING.

**If anything is WRONG or a quote is misattributed:** stop. Write `vo-script-corrected.txt` (same
length ±10 words; keep the hook unless the hook itself is wrong or breaks the ≤ 8 words / ≤ 3.0 s
rule, then propose a new one) and ask the user to re-record. Give the corrected script as one block
they can paste into ElevenLabs. Keep the first takes in `2 voice/first takes (superseded)/`, never
delete them, and explain the change in READ ME.txt.

### Agent brief A (paste-ready)

> Fact-check every sentence of the voiceover at <path>. Use primary sources only: hearing
> transcripts (page and line), SEC EDGAR filings, regulator and court documents, and the company's
> own reports. Compute any stock percentages from daily closes; fetch them from the Yahoo chart
> API and save the CSV to <assets>/data/. For every quotation, find the exact words in the
> transcript and say who spoke them. Write <folder>/fact-check.md as a table: #, sentence, verdict
> (OK / OK-ROUNDED / NEEDS WORDING / WRONG), source URL + page/line, suggested wording. Download
> every document you cite into <assets>/docs/ and keep the original PDFs. Use an honest
> User-Agent "RollupVerticalBuild/1.0 (research)". Never send usage or telemetry reports.
> Return the table and a list of the WRONG lines.

## B. Style research (X + Reddit, evidence over taste)

The user wants the style chosen from what is actually going viral for this kind of story. Never
take it from the house template.

**Method:**
1. Search X with opencli (`--profile eugnectm`), read tweet text through the fxtwitter API, and
   read Reddit through browser pages. Search for explainer formats on the topic family: "documents
   explainer", "case file edit", "SEC filing explained", the story's own keywords, and creators
   known for the format (MagnatesMedia, Johnny Harris shorts, Vox, Bloomberg Originals, small
   accounts with million-view posts).
2. **Record the evidence**: URL, view or like counts, date, and *what technique* is on screen
   (paper physics, highlighter on a real document, map push, photo parallax, number reveal, and so on).
   A technique without a view count is taste, not evidence.
3. Shortlist 3 directions. For each one give: why it fits this story, its palette, fonts (only OFL
   or Apache, self-hosted), motion grammar, and the risk.
4. Filter them against the rulings table in SKILL.md. On 2026-12-08 that ruled out ransom-note
   lettering and an empty black desk, *even though* ransom numbers had 1.04M views. User rulings
   beat view counts.
5. Pick one and write `3 style research/style-research.md` (Evidence → Shortlist → Recommendation).

**Which look.** Style research picks the look per film. If it picks the dossier/document look (or the
user asks for it), use this skill's look.md as is. If the *previous* film was a dossier and the user
did not ask for one, the research must land on a different direction (memory: new versions must be
totally different). Then keep everything else in this skill (rulings, fact-check, timing,
beats, photo-per-beat, Lucide icons, captions, sound, end card, QC, folders) and replace only
look.md's palette, type roles (except captions) and object grammar. Write the new look into
style-research.md before building.

### Agent brief B (paste-ready)

> Research which visual style is going viral right now for short vertical explainers about
> <story type>. Use X via `opencli` with `--profile eugnectm` (tweet text via api.fxtwitter.com)
> and Reddit via its web pages. For each example record the URL, views or likes, date, and the
> specific on-screen technique. Give 3 directions with palette, OFL fonts, motion grammar, why each
> fits, and the risks. These are banned: ransom-note cut-out letters, plain black or empty
> backgrounds, dark grades, white/paper full-frame themes, music, any SFX not made with Earshot (whooshes plus a few soft accents are allowed),
> and any font or text style used by the map-story-collage skill or the old dossier type
> (Caslon, Permanent Marker, Special Elite, Anton, Courier Prime, Newsreader; typewriter text,
> rubber stamps, serif figures with marker underlines, italics). Captions are fixed: the
> rollup-karaoke-captions style. Write
> <folder>/style-research.md. Never send usage or telemetry reports.
