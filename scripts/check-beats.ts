// Verifies the beat table for both takes: every window 0.5..4.0 s, contiguous, ordered, ids unique.
// run: node "5 build/tools/check-beats.ts"   (Node 24 strips the types natively)
import {readFileSync} from 'node:fs';
import {buildBeats} from '../remotion/src/lib/beats.ts';

const base = new URL('../remotion/src/data/', import.meta.url);
let fail = 0;
for (const who of ['andy', 'robbie']) {
  const take = JSON.parse(readFileSync(new URL(`timing-${who}.json`, base), 'utf8'));
  const beats = buildBeats(take);
  const ids = new Set<string>();
  const long: string[] = [];
  beats.forEach((b, i) => {
    const d = b.to - b.from;
    if (ids.has(b.id)) { console.log(`FAIL ${who} duplicate ${b.id}`); fail++; }
    ids.add(b.id);
    if (d > 4.0 || d < 0.5) { long.push(`${b.id} ${d.toFixed(2)}s`); fail++; }
    if (i > 0 && Math.abs(beats[i - 1].to - b.from) > 1e-9) { console.log(`FAIL ${who} gap before ${b.id}`); fail++; }
  });
  const w = beats.filter((b) => b.whoosh).length + 1; // + end card
  const max = Math.max(...beats.map((b) => b.to - b.from));
  console.log(`${who}: ${beats.length} beats, longest ${max.toFixed(2)}s, whooshes ${w}, end card at ${beats.at(-1)!.to.toFixed(2)}s` + (long.length ? `  OUT OF RANGE: ${long.join(', ')}` : ''));
}
process.exit(fail ? 1 : 0);
