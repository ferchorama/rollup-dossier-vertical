// Stills at frame 0, the midpoint of every beat, and the end card; then one contact sheet.
// usage: node stills.mjs <andy|robbie> <outDir> [extra seconds, comma-separated]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {readFileSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {buildBeats, END_GAP} from './src/lib/beats.ts';

const [who = 'andy', outDir = '../../6 checks/stills', extra = ''] = process.argv.slice(2);
const take = JSON.parse(readFileSync(`src/data/timing-${who}.json`, 'utf8'));
const beats = buildBeats(take);
const times = [{name: '00-frame0', s: 0}];
beats.forEach((b, i) => times.push({name: `${String(i + 1).padStart(2, '0')}-${b.id}`, s: (b.from + b.to) / 2}));
times.push({name: '99-endcard', s: take.speechEnd + END_GAP + 1.6});
extra.split(',').filter(Boolean).forEach((s) => times.push({name: `x-${s}`, s: Number(s)}));

mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: `Nvidia-${who}`, chromiumOptions: {gl: 'angle'}});
for (const {name, s} of times) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(s * 30));
  await renderStill({composition, serveUrl, frame, output: path.join(outDir, `${name}.jpg`), imageFormat: 'jpeg', jpegQuality: 85, chromiumOptions: {gl: 'angle'}});
  process.stdout.write('.');
}
console.log(`\n${times.length} stills -> ${outDir}`);
