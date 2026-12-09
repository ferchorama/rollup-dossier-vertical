import React, {createContext, useContext} from 'react';
import andy from '../data/timing-andy.json';
import robbie from '../data/timing-robbie.json';

/** One take's clock. Words: [text, start, end]. Sentences: [start, end, firstWord, lastWord]. */
export type Take = {
  who: 'andy' | 'robbie';
  speechEnd: number;
  words: [string, number, number][];
  sentences: [number, number, number, number][];
};
export const TAKES: Record<'andy' | 'robbie', Take> = {andy: andy as Take, robbie: robbie as Take};

export const FPS = 30;
export const END_GAP = 0.4; // end card starts this long after the last word
export const END_HOLD = 2.5; // and holds this long
export const totalSec = (t: Take) => t.speechEnd + END_GAP + END_HOLD;

const Ctx = createContext<Take>(TAKES.andy);
export const TakeProvider: React.FC<{take: Take; children: React.ReactNode}> = ({take, children}) => (
  <Ctx.Provider value={take}>{children}</Ctx.Provider>
);
export const useTake = () => useContext(Ctx);

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Sentence n's start / end. */
export const sStart = (t: Take, n: number) => t.sentences[n][0];
export const sEnd = (t: Take, n: number) => t.sentences[n][1];

/**
 * Onset of a key word inside sentence n (first match of `word`, case/punctuation-insensitive).
 * `nth` picks a later repeat. Throws if absent, so a storyboard typo can never silently drift.
 */
export const kw = (t: Take, n: number, word: string, nth = 0, edge: 's' | 'e' = 's'): number => {
  const [, , a, b] = t.sentences[n];
  let seen = 0;
  for (let i = a; i <= b; i++) {
    if (norm(t.words[i][0]) === norm(word)) {
      if (seen === nth) return edge === 's' ? t.words[i][1] : t.words[i][2];
      seen++;
    }
  }
  throw new Error(`key word "${word}" not in sentence ${n} of ${t.who}`);
};
