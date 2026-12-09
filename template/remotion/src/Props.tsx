import React from 'react';
import {Easing, Img, interpolate, staticFile} from 'remotion';
import {noise2D} from '@remotion/noise';
import {F} from './lib/fonts';
import {C, clamp, idle, ramp} from './lib/kit';
import nvda from './data/nvda.json';

/**
 * Obj: one object on the desk inside its beat window. Slides in from `dir` and lands with a small
 * overshoot, keeps an idle drift while it rests, slides out the opposite way when the next beat
 * arrives. Every object is always moving.
 */
type Dir = 'l' | 'r' | 't' | 'b';
const V: Record<Dir, [number, number]> = {l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1]};
export const Obj: React.FC<{
  t: number; from: number; to: number; dir?: Dir; delay?: number; rot?: number; seed?: number;
  x?: number; y?: number; children: React.ReactNode; z?: number; hold?: boolean;
}> = ({t, from, to, dir = 'b', delay = 0, rot = 0, seed = 1, x = 0, y = 0, children, z = 1, hold = false}) => {
  const a = from + delay;
  if (t < a - 0.02 && !(hold && from <= 0)) return null;
  if (t > to + 0.42) return null;
  const k = from <= 0 && a <= 0 ? 1 : interpolate(t, [a, a + 0.42], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.25))});
  const out = ramp(t, to, to + 0.4, Easing.in(Easing.cubic));
  const [dx, dy] = V[dir];
  const [ox, oy] = V[dir === 'l' ? 'r' : dir === 'r' ? 'l' : dir === 't' ? 'b' : 't'];
  const w = idle(t, seed, 0.8);
  const tx = x + dx * 1300 * (1 - k) + ox * 1300 * out + w.x;
  const ty = y + dy * 1500 * (1 - k) + oy * 1500 * out + w.y;
  const r = rot + (1 - k) * 9 * (dx || dy) + w.r + out * 6;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: z, transform: `translate(${tx}px, ${ty}px) rotate(${r}deg)`, transformOrigin: '50% 45%'}}>
      {children}
    </div>
  );
};

/** Absolutely positioned box. */
export const At: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({
  x, y, w, h, rot = 0, style, children,
}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: rot ? `rotate(${rot}deg)` : undefined, ...style}}>{children}</div>
);

export const Pic: React.FC<{src: string; w: number; h?: number; style?: React.CSSProperties}> = ({src, w, h, style}) => (
  <Img src={staticFile(src)} style={{width: w, height: h, display: 'block', ...style}} />
);

/** A B&W photo print with a white border, a paper clip and an optional caption (no credits on screen, user 2026-12-08). */
export const Print: React.FC<{src: string; w: number; h: number; credit?: string; caption?: string}> = ({src, w, h, caption}) => (
  <div style={{position: 'relative', background: '#F2EFE8', padding: '22px 22px 0', boxShadow: '0 26px 50px rgba(0,0,0,0.6)', width: w + 44}}>
    <Pic src={src} w={w} h={h} style={{objectFit: 'cover', filter: 'contrast(1.05)'}} />
    <div style={{height: caption ? 84 : 28, padding: '14px 2px 0', color: C.ink}}>
      {caption ? <div style={{fontFamily: F.display, fontWeight: 800, fontStretch: '75%', fontSize: 42, lineHeight: 1.05, textTransform: 'uppercase'}}>{caption}</div> : null}
    </div>
    <Clip x={w * 0.68} y={-34} />
  </div>
);

/** A drawn steel paper clip. */
export const Clip: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 8}) => (
  <svg width={70} height={150} viewBox="0 0 70 150" style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 6px 6px rgba(0,0,0,0.5))'}}>
    <path d="M20 140 V30 a15 15 0 0 1 30 0 V120 a10 10 0 0 1 -20 0 V45" fill="none" stroke="#B9BCC2" strokeWidth={6} strokeLinecap="round" />
  </svg>
);

/**
 * Emphasis on a document line: a solid red rule drawn under it, left to right at `at`. (x, y, w, h)
 * is the line's box; the rule sits at its foot. Never a coloured box behind words: that is the
 * caption style (user 2026-12-08).
 */
export const Hi: React.FC<{x: number; y: number; w: number; h: number; t: number; at: number; dur?: number; color?: string}> = ({
  x, y, w, h, t, at, dur = 0.45, color = '#E0322B',
}) => (
  <div style={{position: 'absolute', left: x, top: y + h - 2, height: 6, width: w * ramp(t, at, at + dur, Easing.inOut(Easing.quad)), background: color}} />
);

/** Grey placeholder text lines on a typed page (document texture, not words). */
export const Lines: React.FC<{n: number; w: number; gap?: number; seed?: number}> = ({n, w, gap = 34, seed = 1}) => (
  <div>
    {Array.from({length: n}, (_, i) => (
      <div key={i} style={{height: 11, marginBottom: gap - 11, background: 'rgba(30,28,34,0.32)', width: w * (0.62 + 0.38 * Math.abs(Math.sin(i * 7.3 + seed)))}} />
    ))}
  </div>
);

/** A GPU package: dark substrate, die, gold pins, an optional green label. */
export const Chip: React.FC<{s?: number; label?: string; glow?: number}> = ({s = 200, label, glow = 0}) => (
  <div style={{width: s, height: s, position: 'relative'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(145deg,#2B2E33,#16181B)', borderRadius: 10, boxShadow: `0 18px 30px rgba(0,0,0,0.6), 0 0 ${40 * glow}px rgba(118,185,0,${0.7 * glow})`}} />
    {Array.from({length: 10}, (_, i) => (
      <React.Fragment key={i}>
        <div style={{position: 'absolute', left: s * 0.1 + i * s * 0.085, top: -s * 0.05, width: s * 0.04, height: s * 0.07, background: '#C9A44C'}} />
        <div style={{position: 'absolute', left: s * 0.1 + i * s * 0.085, bottom: -s * 0.05, width: s * 0.04, height: s * 0.07, background: '#C9A44C'}} />
      </React.Fragment>
    ))}
    <div style={{position: 'absolute', left: s * 0.22, top: s * 0.22, width: s * 0.56, height: s * 0.56, background: 'linear-gradient(135deg,#4A4F57,#2A2D33)', border: `2px solid ${C.green}`, borderRadius: 4}} />
    {label ? <div style={{position: 'absolute', left: 0, right: 0, top: s * 0.4, textAlign: 'center', fontFamily: F.body, fontWeight: 700, fontSize: s * 0.16, color: C.green}}>{label}</div> : null}
  </div>
);

/** A 1U rack server, seen from the front. */
export const Server: React.FC<{w?: number}> = ({w = 300}) => (
  <div style={{width: w, height: w * 0.16, background: 'linear-gradient(180deg,#3A3D43,#1E2024)', borderRadius: 4, position: 'relative', boxShadow: '0 6px 10px rgba(0,0,0,0.6)'}}>
    {Array.from({length: 8}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: w * 0.06 + i * w * 0.075, top: '30%', width: w * 0.05, height: '40%', background: '#111'}} />
    ))}
    <div style={{position: 'absolute', right: w * 0.05, top: '38%', width: 8, height: 8, borderRadius: 4, background: C.green}} />
  </div>
);

/** A blank ID card with a silhouette (no faces: these people are not named). */
export const IdCard: React.FC<{w?: number; tag?: string}> = ({w = 230, tag}) => (
  <div style={{width: w, height: w * 1.28, background: C.paper, boxShadow: '0 10px 20px rgba(0,0,0,0.55)', position: 'relative', overflow: 'hidden'}}>
    <svg viewBox="0 0 100 100" style={{position: 'absolute', left: '15%', top: '10%', width: '70%'}}>
      <rect width="100" height="100" fill="#2A2A2E" />
      <circle cx="50" cy="40" r="18" fill="#6B6B70" />
      <path d="M18 100 C18 70 82 70 82 100 Z" fill="#6B6B70" />
    </svg>
    <div style={{position: 'absolute', left: '12%', right: '12%', top: '72%'}}>
      <div style={{height: 8, background: 'rgba(30,28,34,0.35)', marginBottom: 10}} />
      <div style={{height: 8, width: '60%', background: 'rgba(30,28,34,0.35)'}} />
    </div>
    {tag ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '18%', background: C.green, color: '#0A0A0A', fontFamily: F.body, fontWeight: 700, fontSize: w * 0.15, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{tag}</div> : null}
  </div>
);

/** NVDA closing-price line from the raw daily data (4 assets/data/nvda_daily.csv). */
export const PriceLine: React.FC<{w: number; h: number; t: number; at: number; dur?: number; fromDate?: string; stroke?: number}> = ({
  w, h, t, at, dur = 0.9, fromDate = '2026-10-01', stroke = 7,
}) => {
  const d = (nvda as [string, number][]).filter(([dt]) => dt >= fromDate);
  const ys = d.map((x) => x[1]);
  const lo = Math.min(...ys) * 0.96;
  const hi = Math.max(...ys) * 1.02;
  const pts = d.map(([, v], i) => `${(i / (d.length - 1)) * w},${h - ((v - lo) / (hi - lo)) * h}`).join(' ');
  const k = ramp(t, at, at + dur, Easing.inOut(Easing.quad));
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{overflow: 'visible'}}>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={w} y1={h * g} y2={h * g} stroke="rgba(30,28,34,0.18)" strokeWidth={2} />)}
      <polyline points={pts} fill="none" stroke={C.red} strokeWidth={stroke} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
    </svg>
  );
};
export const NVDA = nvda as [string, number][];

/** A thick network cable between points, drawing on between at..at+dur. */
export const Cable: React.FC<{d: string; t: number; at: number; dur?: number; w?: number; color?: string}> = ({d, t, at, dur = 0.5, w = 16, color = '#1A1B1E'}) => {
  const k = ramp(t, at, at + dur, Easing.inOut(Easing.quad));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 8px 6px rgba(0,0,0,0.55))'}}>
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      <path d={d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={w * 0.25} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} transform="translate(-3,-3)" />
    </svg>
  );
};

/** A speed dial; needle at v (0..1). Continuous micro-jitter so it never freezes. */
export const Dial: React.FC<{s: number; v: number; t: number; label: string}> = ({s, v, t, label}) => {
  const a = -120 + 240 * Math.min(1, Math.max(0, v + noise2D('dial', t * 3, 0) * 0.015));
  return (
    <div style={{width: s, height: s * 0.78, position: 'relative'}}>
      <svg width={s} height={s * 0.7} viewBox="0 0 200 140">
        <path d="M20 130 A80 80 0 1 1 180 130" fill="none" stroke={C.paper} strokeWidth={10} />
        <path d="M140 50 A80 80 0 0 1 180 130" fill="none" stroke={C.red} strokeWidth={10} />
        <line x1={100} y1={110} x2={100 + 70 * Math.sin((a * Math.PI) / 180)} y2={110 - 70 * Math.cos((a * Math.PI) / 180)} stroke={C.white} strokeWidth={6} strokeLinecap="round" />
        <circle cx={100} cy={110} r={9} fill={C.white} />
      </svg>
      <div style={{textAlign: 'center', fontFamily: F.label, fontSize: 40, color: C.paper, marginTop: -6}}>{label}</div>
    </div>
  );
};
