import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

/** Self-hosted fonts (OFL / Apache), loaded once before the first frame renders. */
const FACES: [string, string, FontFaceDescriptors?][] = [
  // one family for everything (user 2026-12-08): Barlow = the rollup-karaoke-captions face.
  // Never the fonts of map-story-collage (Caslon, Permanent Marker, Special Elite, Anton) or of the
  // old dossier look (Courier Prime, Newsreader, Special Elite, Anton) for graphics. Captions are the
  // exception the user named: Montserrat Black.
  ['Barlow', 'fonts/Barlow-Medium.ttf', {weight: '500'}],
  ['Barlow', 'fonts/Barlow-SemiBold.ttf', {weight: '600'}],
  ['Barlow', 'fonts/Barlow-Bold.ttf', {weight: '700'}],
  ['Barlow', 'fonts/Barlow-ExtraBold.ttf', {weight: '800'}],
  ['Montserrat', 'fonts/Montserrat-Black.ttf', {weight: '900'}], // captions only (user: "Montserrat", bolder)
  ['Barlow Condensed', 'fonts/BarlowCondensed-SemiBold.ttf', {weight: '600'}],
  ['Barlow Condensed', 'fonts/BarlowCondensed-Bold.ttf', {weight: '700'}],
  ['Barlow Condensed', 'fonts/BarlowCondensed-ExtraBold.ttf', {weight: '800'}],
  // v6 (user: "more color and variety of text styles"): Archivo is variable on width AND weight
  // (62-125 %, 100-900) -> extended black numbers/slabs, normal-width headlines, narrow labels.
  ['Archivo', 'fonts/Archivo-VF.ttf', {weight: '100 900', stretch: '62% 125%'}],
  ['Space Grotesk', 'fonts/SpaceGrotesk-VF.ttf', {weight: '300 700'}], // quotes, document text
];

let started = false;
export const loadFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const h = delayRender('fonts');
  Promise.all(
    FACES.map(([family, file, desc]) => {
      const url = staticFile(file).replace(/\[/g, '%5B').replace(/\]/g, '%5D');
      const f = new FontFace(family, `url(${url})`, desc);
      return f.load().then((loaded) => document.fonts.add(loaded));
    }),
  )
    .then(() => continueRender(h))
    // a missing face must stop the render, never fall back silently (captions must be Montserrat Black)
    .catch((e) => cancelRender(e));
};

export const F = {
  cap: 'Montserrat',                               // captions only: Montserrat Black 900 in the karaoke style
  body: 'Barlow, sans-serif',                      // body lines, quotes, document mock-ups (500-800)
  head: 'Barlow, sans-serif',                      // headlines on cards (700-800)
  label: '"Barlow Condensed", Barlow, sans-serif', // chips, tags, slabs (600-800, uppercase)
  big: '"Barlow Condensed", Barlow, sans-serif',   // condensed display (800)
  display: 'Archivo, sans-serif',                   // v6: numbers, slabs, headlines (use fontStretch)
  grot: '"Space Grotesk", sans-serif',              // v6: quotes and document text
};
