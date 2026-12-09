import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {noise2D} from '@remotion/noise';
import {F} from './fonts';
import {FPS} from './timing';

/** Palette (v5): photo-led; red is the graphics accent. The caption colour and its black-on-box look
 * belongs to the captions ONLY (user 2026-12-08) and is deliberately not in this palette. */
export const C = {
  desk: '#0D0E11',
  lamp: '#1C1A17',
  manila: '#C8A46A',
  manilaDark: '#9C7E4E',
  paper: '#E9E3D6',
  ink: '#16151A',
  redact: '#050505',
  red: '#E0322B',
  green: '#76B900',
  white: '#FFFFFF',
  blue: '#2E6BFF',
  teal: '#00B3A1',
  violet: '#7B4DFF',
  orange: '#FF6A1A',
  pink: '#FF3D7F',
};

/** v6 graphics hues (no yellow or gold: that colour is the captions'). */
export const HUES = [C.blue, C.teal, C.violet, C.orange, C.pink, C.green];
/** A stable hue per text: varied across the film, identical on every render. */
export const hueOf = (key: string) => {
  let h = 7;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return HUES[h % HUES.length];
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Seconds since the composition started. */
export const useSec = () => useCurrentFrame() / FPS;

/** 0 -> 1 between a and b (seconds), eased out. */
export const ramp = (t: number, a: number, b: number, ease = Easing.out(Easing.cubic)) =>
  interpolate(t, [a, b], [0, 1], {...clamp, easing: ease});

/** A drop that overshoots a little and settles (paper landing on a desk). */
export const land = (t: number, at: number, dur = 0.38) =>
  interpolate(t, [at, at + dur], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});

/** Slow, never-zero idle wobble for anything resting on the desk. */
export const idle = (t: number, seed: number, amp = 1) => ({
  x: noise2D(`x${seed}`, t * 0.35, 0) * 6 * amp,
  y: noise2D(`y${seed}`, t * 0.35, 0) * 6 * amp,
  r: noise2D(`r${seed}`, t * 0.25, 0) * 0.6 * amp,
});

/**
 * Beat window: an object lives from `from` to `to` (seconds). Returns the entrance (0..1),
 * the exit (0..1), and whether it is on screen at all. Exits are a quick slide-off, so the
 * hand-off between objects is continuous motion, not a cut to an empty desk.
 */
export const win = (t: number, from: number, to: number, inDur = 0.38, outDur = 0.3) => ({
  on: t >= from - 0.05 && t <= to + outDur + 0.05,
  enter: land(t, from, inDur),
  exit: ramp(t, to, to + outDur, Easing.in(Easing.cubic)),
});

/** Film grain + a light vignette on top of everything (outside the camera, so it never scales). */
export const Grain: React.FC<{t: number}> = ({t}) => {
  const seed = Math.floor(t * 12) % 8; // grain re-rolls 12x a second: never frozen
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.1, mixBlendMode: 'overlay'}}>
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${seed})`} />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 75% at 50% 45%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.32) 100%)'}} />
    </AbsoluteFill>
  );
};

/**
 * Overhead camera: a continuous push (never stops) plus a drift, and a small kick at every
 * sentence start so the desk and the props move on one shared clock.
 */
export const Camera: React.FC<{t: number; kicks: number[]; children: React.ReactNode}> = ({t, kicks, children}) => {
  let kick = 0;
  for (const k of kicks) {
    const d = t - k;
    if (d >= 0 && d < 0.9) kick += Math.sin(Math.min(1, d / 0.9) * Math.PI) * (1 - d / 0.9);
  }
  const push = 1.04 + 0.0022 * t; // ~2%/10 s, monotonic
  const s = push + 0.012 * kick;
  const x = noise2D('camx', t * 0.07, 0) * 22;
  const y = noise2D('camy', t * 0.07, 0) * 16 - 4 * kick;
  const r = noise2D('camr', t * 0.05, 0) * 0.5;
  return (
    <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`, transformOrigin: '50% 42%'}}>
      {children}
    </AbsoluteFill>
  );
};

/** A sheet of paper (or manila) lying on the desk, with a soft contact shadow and fibre texture. */
export const Paper: React.FC<{
  x: number; y: number; w: number; h: number; rot?: number; tone?: 'paper' | 'manila' | 'white';
  style?: React.CSSProperties; children?: React.ReactNode;
}> = ({x, y, w, h, rot = 0, tone = 'paper', style, children}) => {
  const bg = tone === 'manila' ? C.manila : tone === 'white' ? '#F4F1EA' : C.paper;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`,
        background: `linear-gradient(160deg, ${bg} 0%, ${bg} 60%, rgba(0,0,0,0.08) 100%), ${bg}`,
        boxShadow: '0 30px 60px rgba(0,0,0,0.55), 0 6px 14px rgba(0,0,0,0.45)',
        overflow: 'hidden', ...style,
      }}
    >
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.35, mixBlendMode: 'multiply'}}>
        <filter id={`fib${w}${h}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={3} />
          <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0.35 0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#fib${w}${h})`} />
      </svg>
      <div style={{position: 'relative', width: '100%', height: '100%'}}>{children}</div>
    </div>
  );
};

/** A redaction bar that wipes on (left to right) at `at`, and optionally peels back up at `peel`. */
export const Redact: React.FC<{x: number; y: number; w: number; h: number; t: number; at: number; peel?: number}> = ({
  x, y, w, h, t, at, peel,
}) => {
  const on = ramp(t, at, at + 0.22);
  const off = peel === undefined ? 0 : ramp(t, peel, peel + 0.45, Easing.inOut(Easing.cubic));
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w * on, height: h, background: C.redact,
        transformOrigin: '0% 0%', transform: `perspective(600px) rotateX(${off * 75}deg) translateY(${-off * h * 1.2}px)`,
        opacity: 1 - off * 0.9, boxShadow: off > 0 ? `0 ${12 * off}px ${18 * off}px rgba(0,0,0,0.4)` : undefined,
      }}
    />
  );
};

/**
 * A status slab that punches in at `at` (1.25 -> 1 with a quick settle): solid colour, Barlow
 * Condensed ExtraBold uppercase. Replaces the old inked rubber stamp; `rot` is clamped to ±3°.
 */
export const Stamp: React.FC<{text: string; t: number; at: number; color?: string; size?: number; rot?: number; solid?: boolean}> = ({
  text, t, at, color, size = 64, rot = -2,
}) => {
  color = color ?? hueOf(text);
  const k = interpolate(t, [at, at + 0.16], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  const light = color === C.paper || color === C.white;
  return (
    <div
      style={{
        display: 'inline-block', whiteSpace: 'nowrap', background: color, color: light ? C.ink : C.white,
        fontFamily: F.display, fontWeight: 900, fontStretch: '118%', fontSize: size * 0.86, lineHeight: 1, textTransform: 'uppercase',
        letterSpacing: '0', padding: `${size * 0.16}px ${size * 0.28}px ${size * 0.12}px`,
        transform: `rotate(${Math.max(-3, Math.min(3, rot))}deg) scale(${1.25 - 0.25 * k})`, opacity: Math.min(1, k * 1.4),
        boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
      }}
    >
      {text}
    </div>
  );
};

/** Text that builds word by word from `at` to `at + dur` (each word rises and fades in). */
export const Typed: React.FC<{text: string; t: number; at: number; dur: number; style?: React.CSSProperties}> = ({
  text, t, at, dur, style,
}) => {
  const words = text.split(' ');
  const step = dur / Math.max(1, words.length);
  return (
    <span style={{fontFamily: F.body, fontWeight: 600, ...style}}>
      {words.map((w, i) => {
        const k = ramp(t, at + i * step, at + i * step + 0.18);
        return (
          <span key={i} style={{display: 'inline-block', opacity: k, transform: `translateY(${(1 - k) * 12}px)`, whiteSpace: 'pre'}}>
            {w}{i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
};

/** A red marker stroke drawn along a path between `at` and `at + dur`. */
export const Marker: React.FC<{d: string; t: number; at: number; dur?: number; w?: number; h?: number; color?: string; width?: number; style?: React.CSSProperties}> = ({
  d, t, at, dur = 0.35, w = 1080, h = 1920, color = C.red, width = 12, style,
}) => {
  const k = ramp(t, at, at + dur, Easing.inOut(Easing.quad));
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={0.92} />
    </svg>
  );
};

/** A label plate: Barlow Condensed Bold uppercase with a Lucide icon. >= 36 px. */
export const Tag: React.FC<{children: React.ReactNode; color?: string; bg?: string; size?: number; style?: React.CSSProperties; I?: React.ComponentType<{size?: number; strokeWidth?: number; color?: string}>}> = ({
  children, color, bg, size = 40, style, I,
}) => {
  // v6: with no explicit colours a tag takes its text's hue, alternating two looks:
  // a solid colour plate, or a dark glass plate with a thick colour edge and a colour icon.
  const key = String(Array.isArray(children) ? children.join('') : children);
  const hue = hueOf(key);
  const glass = bg === undefined && key.length % 2 === 1;
  const plate = bg ?? (glass ? 'rgba(14,14,18,0.88)' : hue);
  const ink = color ?? C.white;
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.3, background: plate, color: ink, fontFamily: F.label, fontWeight: 700, fontSize: size * 1.08, lineHeight: 1, textTransform: 'uppercase', padding: `${size * 0.22}px ${size * 0.36}px ${size * 0.18}px`, letterSpacing: '0.02em', boxShadow: '0 8px 16px rgba(0,0,0,0.35)', whiteSpace: 'nowrap', borderLeft: glass ? `${Math.round(size * 0.2)}px solid ${hue}` : undefined, ...style}}>
      {I ? <I size={size * 1.05} strokeWidth={2.4} color={glass ? hue : ink} /> : null}
      {children}
    </div>
  );
};

/* ───────────────────────── type + photo layer (user rulings, 2026-12-08) ─────────────────────────
 * No ransom letters, no black desk, no fonts or text styles from map-story-collage or the old
 * dossier look (typewriter tags, rubber stamps, serif figures with marker underlines, italics).
 * Everything is Barlow / Barlow Condensed; numbers sit on a dark plate with a red bar (never the
 * captions' black-on-box look); every beat sits on a bright real photo; labels carry Lucide icons.
 */

/**
 * Key number: Barlow Condensed ExtraBold. On a photo: white digits on a dark plate with a red bar
 * on its left edge. `tone="ink"` (on paper): ink digits, no plate, the same red bar. `tone="red"`:
 * white on a red slab. The bar drops in, the plate wipes, then the digits rise one by one.
 * Never the black-on-box caption look (user 2026-12-08).
 */
export const Figure: React.FC<{
  text: string; t: number; at: number; size?: number; tone?: 'ink' | 'paper' | 'red';
  label?: string; icon?: React.ReactNode; underline?: boolean;
}> = ({text, t, at, size = 150, tone = 'paper', label, icon}) => {
  const red = tone === 'red';
  const hue = red ? C.red : hueOf(text);
  const chars = [...text];
  const wipe = ramp(t, at - 0.04, at + 0.22, Easing.out(Easing.cubic));
  const onPhoto = tone !== 'ink';
  return (
    <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start'}}>
      {label ? (
        <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.label, fontWeight: 700, fontSize: 40, lineHeight: 1, textTransform: 'uppercase', letterSpacing: '0.02em', color: onPhoto ? '#FFFFFF' : C.ink, opacity: ramp(t, at, at + 0.25), marginBottom: 10, textShadow: onPhoto ? '0 2px 8px rgba(0,0,0,0.8)' : undefined}}>
          {icon}
          {label}
        </div>
      ) : null}
      <div style={{position: 'relative', display: 'flex', alignItems: 'baseline', padding: `${size * 0.06}px ${size * 0.12}px ${size * 0.02}px ${size * 0.12 + (red || tone === 'ink' ? 0 : Math.max(8, size * 0.07))}px`}}>
        {(
          <div style={{position: 'absolute', inset: 0, background: red ? C.red : tone === 'ink' ? hue : 'rgba(14,14,18,0.88)', transformOrigin: '0% 50%', transform: `scaleX(${wipe})`, boxShadow: '0 12px 28px rgba(0,0,0,0.35)'}} />
        )}
        {red || tone === 'ink' ? null : (
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.max(8, size * 0.07), background: hue, transformOrigin: '50% 0%', transform: `scaleY(${ramp(t, at - 0.08, at + 0.12, Easing.out(Easing.cubic))})`}} />
        )}
        {chars.map((ch, i) => {
          const k = ramp(t, at + 0.08 + i * 0.035, at + 0.08 + i * 0.035 + 0.24, Easing.out(Easing.back(1.4)));
          return (
            <span key={i} style={{
              position: 'relative', fontFamily: F.display, fontWeight: 900, fontStretch: '100%', fontSize: size * 0.86, lineHeight: 1.08,
              color: '#FFFFFF', opacity: k, display: 'inline-block', whiteSpace: 'pre',
              transform: `translateY(${(1 - k) * size * 0.25}px)`, fontVariantNumeric: 'lining-nums',
            }}>{ch}</span>
          );
        })}
      </div>
    </div>
  );
};

/**
 * The background: a real photo of what this beat says, lightly tinted, a touch of blur, one slow
 * move per beat (scale 1.06 -> 1.15 plus a drift), cross-fading 0.35 s into the next. Kept bright
 * (user 2026-12-08: "too dark"); the tint only deepens a little behind the caption band.
 */
export const PhotoBg: React.FC<{t: number; layers: {src: string; from: number; to: number; pos?: string}[]}> = ({t, layers}) => (
  <AbsoluteFill style={{background: '#2A2B30'}}>
    {layers.map((l, i) => {
      if (t < l.from - 0.4 || t > l.to + 0.4) return null;
      const fadeIn = l.from <= 0 ? 1 : ramp(t, l.from - 0.2, l.from + 0.15, Easing.inOut(Easing.quad));
      const p = Math.min(1, Math.max(0, (t - l.from + 0.2) / Math.max(0.5, l.to - l.from + 0.6)));
      const s = 1.06 + 0.09 * p;
      const dx = (i % 2 ? -1 : 1) * 26 * p;
      return (
        <AbsoluteFill key={i} style={{opacity: fadeIn}}>
          <Img src={staticFile(l.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: l.pos ?? '50% 35%', transform: `translate(${dx}px, ${-12 * p}px) scale(${s})`, filter: 'blur(1.5px) brightness(1.04)'}} />
        </AbsoluteFill>
      );
    })}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,10,14,0.10) 0%, rgba(10,10,14,0.16) 30%, rgba(10,10,14,0.30) 58%, rgba(10,10,14,0.46) 72%, rgba(10,10,14,0.30) 100%)'}} />
  </AbsoluteFill>
);

/** A Lucide icon at house stroke (2). */
export const Ico: React.FC<{I: React.ComponentType<{size?: number; strokeWidth?: number; color?: string}>; size?: number; color?: string}> = ({I, size = 40, color = 'currentColor'}) => (
  <I size={size} strokeWidth={2} color={color} />
);

/**
 * Place/subject chip in the top band, over the photo: a dark plate with a colour edge, a Lucide icon in that hue, a Barlow Condensed label. Slides in from the left on its beat, slides out on the next.
 */
export const PlaceChip: React.FC<{t: number; from: number; to: number; I: React.ComponentType<{size?: number; strokeWidth?: number; color?: string}>; text: string}> = ({t, from, to, I, text}) => {
  const k = from <= 0 ? 1 : ramp(t, from, from + 0.3, Easing.out(Easing.cubic));
  const out = ramp(t, to - 0.05, to + 0.2, Easing.in(Easing.cubic));
  if (t < from - 0.05 || t > to + 0.25) return null;
  return (
    <div style={{position: 'absolute', left: 90, top: 300, transform: `translateX(${(1 - k) * -700 + out * -700}px)`, display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(12,12,16,0.82)', borderLeft: `8px solid ${hueOf(text)}`, padding: '12px 22px 10px 16px', boxShadow: '0 10px 24px rgba(0,0,0,0.35)'}}>
      <div style={{display: 'flex'}}><I size={42} strokeWidth={2.4} color={hueOf(text)} /></div>
      <div style={{fontFamily: F.label, fontWeight: 700, fontSize: 44, lineHeight: 1, textTransform: 'uppercase', color: '#FFFFFF', letterSpacing: '0.02em', whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
};

/**
 * Licence credit for the background photo on screen (CC BY / BY-SA require it). Lives outside the
 * camera so it never shakes; small, under the place chip, fading with its photo.
 */
export const PhotoCredit: React.FC<{t: number; layers: {src: string; from: number; to: number}[]; credits: Record<string, string>; hideAfter?: number}> = ({t, layers, credits, hideAfter = Infinity}) => {
  if (t >= hideAfter) return null; // the end card is opaque: no photo on screen, no credit
  const l = [...layers].reverse().find((x) => t >= x.from - 0.05);
  if (!l) return null;
  const id = l.src.replace(/^bg\//, '').replace(/\.jpg$/, '');
  const text = credits[id];
  if (!text) throw new Error(`no credit for background ${id}`);
  const k = l.from <= 0 ? 1 : ramp(t, l.from, l.from + 0.3);
  return (
    <div style={{position: 'absolute', left: 92, top: 392, fontFamily: F.body, fontWeight: 500, fontSize: 22, color: '#FFFFFF', opacity: 0.85 * k, textShadow: '0 1px 4px rgba(0,0,0,0.95)', whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};
