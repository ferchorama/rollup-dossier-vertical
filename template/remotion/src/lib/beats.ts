/**
 * The beat table: one on-screen object per window, every boundary taken from a spoken word.
 * Pure functions of a Take (no React), so `tools/check-beats.ts` can verify both takes in Node.
 */
export type TakeLike = {
  speechEnd: number;
  words: [string, number, number][];
  sentences: [number, number, number, number][];
};

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

export const kwT = (t: TakeLike, n: number, word: string, nth = 0): number => {
  const [, , a, b] = t.sentences[n];
  let seen = 0;
  for (let i = a; i <= b; i++) {
    if (norm(t.words[i][0]) === norm(word)) {
      if (seen === nth) return t.words[i][1];
      seen++;
    }
  }
  throw new Error(`key word "${word}" not in sentence ${n}`);
};

/** A sentence-start cut: just after the previous sentence ends, at most 0.35 s before the new one. */
const atSentence = (t: TakeLike, n: number) =>
  n === 0 ? 0 : Math.max(t.sentences[n - 1][1] + 0.08, t.sentences[n][0] - 0.35);
/** A mid-sentence cut: 0.12 s before the key word, so the object has landed when it is said. */
const atWord = (t: TakeLike, n: number, w: string) => kwT(t, n, w) - 0.12;

export type BeatId =
  | 'hook' | 'clause' | 'deal' | 'israel' | 'price' | 'beijing' | 'seven' | 'two' | 'congress' | 'quote' | 'why'
  | 'slower' | 'chain' | 'deepseek' | 'infiniband' | 'weird' | 'agree' | 'monday' | 'suit' | 'rehired' | 'taiwan'
  | 'nine' | 'servers' | 'slotkin' | 'tape' | 'filing' | 'calm' | 'ag' | 'noevidence' | 'notsecret'
  | 'nonpublic' | 'gone' | 'next';

export type Beat = {id: BeatId; from: number; to: number; sentence: number; whoosh?: 'clean' | 'jump'};

export const END_GAP = 0.4;

export const buildBeats = (t: TakeLike): Beat[] => {
  const raw: [BeatId, number, number, Beat['whoosh']?][] = [
    ['hook', 0, atSentence(t, 0)],
    ['clause', 1, atSentence(t, 1)],
    ['deal', 2, atSentence(t, 2)],
    ['israel', 2, atWord(t, 2, 'an')],
    ['price', 2, atWord(t, 2, 'for')],
    ['beijing', 3, atSentence(t, 3)],
    ['seven', 4, atSentence(t, 4)],
    ['two', 5, atSentence(t, 5)],
    ['congress', 6, atSentence(t, 6)],
    ['quote', 6, atWord(t, 6, 'They')],
    ['why', 7, atSentence(t, 7), 'clean'],
    ['slower', 8, atSentence(t, 8)],
    ['chain', 9, atSentence(t, 9)],
    ['deepseek', 10, atSentence(t, 10)],
    ['infiniband', 10, atWord(t, 10, 'two')],
    ['weird', 11, atSentence(t, 11)],
    ['agree', 12, atSentence(t, 12)],
    ['monday', 13, atSentence(t, 13), 'jump'],
    ['suit', 14, atSentence(t, 14)],
    ['rehired', 14, atWord(t, 14, 'rehiring')],
    ['taiwan', 15, atSentence(t, 15)],
    ['nine', 15, atWord(t, 15, 'nine')],
    ['servers', 15, atWord(t, 15, 'over')],
    ['slotkin', 16, atSentence(t, 16)],
    ['tape', 17, atSentence(t, 17)],
    ['filing', 18, atSentence(t, 18)],
    ['calm', 19, atSentence(t, 19), 'clean'],
    ['ag', 20, atSentence(t, 20)],
    ['noevidence', 20, atWord(t, 20, 'no')],
    ['notsecret', 21, atSentence(t, 21)],
    ['nonpublic', 21, atWord(t, 21, "it's")],
    ['gone', 22, atSentence(t, 22), 'jump'],
    ['next', 23, atSentence(t, 23)],
  ];
  const endAt = t.speechEnd + END_GAP;
  return raw.map(([id, sentence, from, whoosh], i) => ({
    id, sentence, from: i === 0 ? 0 : from, whoosh,
    to: i + 1 < raw.length ? raw[i + 1][2] : endAt,
  }));
};
