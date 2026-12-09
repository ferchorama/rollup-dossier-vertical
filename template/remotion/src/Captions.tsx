import React from 'react';
import {F} from './lib/fonts';
import andy from './data/captions-andy.json';
import robbie from './data/captions-robbie.json';

/**
 * Captions in the rollup-karaoke-captions style (user, 2026-12-08), reproduced natively so there is
 * no second encode:
 *   Montserrat Black 900 (user: "Montserrat", "a bolder version"; the skill's face is Barlow Bold), UPPERCASE, cap height 4.537 % of frame height (87 px at 1920), tracking -0.01 em;
 *   inactive words white with a thin black outline (0.061 cap); the spoken word black on a
 *   #FEEB02 box (pad 0.3265 cap above, 0.1837 below, 0.1224 at the sides), square corners;
 *   one centred line, no shadow, no scrim, no animation: only the box moves, cutting word to word.
 * Pages come from that skill's own build_pages() (tools/caption_pages.py): break on > 0.55 s
 * silence, at 8 words, at 86 % of frame width, or at a sentence end (a page never carries the next
 * sentence's first word); a one-word page wider than 86 % gets a `scale`.
 *
 * Placement: the skill's bottom rim (88.5 %) sits under the platform UI on a 9:16 feed, and its
 * mid position (66.8 %) would cut into the graphics, so the box sits just under the foreground:
 * box top at y 1290 (cap band 1318-1405, baseline 73 %).
 */
type W = {text: string; start: number; end: number};
type Page = {start: number; end: number; words: W[]; scale?: number};
type M = {
  fontSize: number; cap: number; trackingPx: number; spacePx: number; outline: number;
  padTop: number; padBot: number; padX: number; yellow: string; ascent: number; descent: number;
};
const DATA = {andy, robbie} as unknown as Record<'andy' | 'robbie', {metrics: M; pages: Page[]}>;

export const BOX_TOP = 1290;

export const Captions: React.FC<{who: 'andy' | 'robbie'; t: number; hideAfter: number}> = ({who, t, hideAfter}) => {
  const {metrics: m, pages} = DATA[who];
  if (t >= hideAfter) return null;
  const p = pages.find((x) => t >= x.start && t < x.end);
  if (!p) return null;
  // the box sits on the last word whose start has passed; it holds until the next word starts
  let active = 0;
  p.words.forEach((w, i) => { if (t >= w.start) active = i; });

  const capTop = BOX_TOP + m.padTop;
  // line box = ascent + descent with no leading, so the ascender line is the block's top edge
  // and cap-top sits (ascent - cap) below it (same relation captionburn uses with PIL)
  const blockTop = capTop - (m.ascent - m.cap);
  const boxH = m.cap + m.padTop + m.padBot;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: blockTop, display: 'flex', justifyContent: 'center', gap: m.spacePx, transform: `scale(${p.scale ?? 1})`, transformOrigin: `50% ${BOX_TOP - blockTop + boxH / 2}px`}}>
      {p.words.map((w, i) => {
        const on = i === active;
        return (
          <div key={i} style={{position: 'relative', whiteSpace: 'nowrap'}}>
            {on ? (
              <div style={{position: 'absolute', left: -m.padX, right: -m.padX + m.trackingPx, top: m.ascent - m.cap - m.padTop, height: boxH, background: m.yellow}} />
            ) : null}
            <span
              style={{
                position: 'relative', display: 'block', fontFamily: F.cap, fontWeight: 900, fontSize: m.fontSize,
                lineHeight: `${m.ascent + m.descent}px`, letterSpacing: `${m.trackingPx}px`, textTransform: 'uppercase',
                color: on ? '#000' : '#FFF',
                WebkitTextStroke: on ? undefined : `${m.outline * 2}px #000`, paintOrder: 'stroke fill',
              }}
            >
              {w.text}
            </span>
          </div>
        );
      })}
    </div>
  );
};
