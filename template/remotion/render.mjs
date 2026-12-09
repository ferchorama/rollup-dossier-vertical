// Full render of one cut: node render.mjs <andy|robbie> <out.mp4>
// GPU first: frames are drawn by Chrome on the GPU (gl: angle) with 12 tabs in parallel (i7-10700,
// 16 threads; at 6 the GPU idled at ~38 %). Remotion's own encode is CPU-only on Windows, so it uses
// a fast x264 preset at high quality and stays out of the way; the delivery encode (tools/deliver.sh)
// is NVENC on the RTX 3060. Override tabs with RENDER_TABS.
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [who, out] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: `Nvidia-${who}`, chromiumOptions: {gl: 'angle'}});
let last = -1;
const t0 = Date.now();
await renderMedia({
  composition, serveUrl, codec: 'h264', crf: 14, outputLocation: out, chromiumOptions: {gl: 'angle'},
  concurrency: Number(process.env.RENDER_TABS ?? 12), x264Preset: 'veryfast', audioCodec: 'aac', audioBitrate: '320k',
  onProgress: ({progress}) => { const p = Math.floor(progress * 10); if (p !== last) { last = p; process.stdout.write(`${p * 10}% `); } },
});
console.log(`\n${who} -> ${out} (${composition.durationInFrames} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
