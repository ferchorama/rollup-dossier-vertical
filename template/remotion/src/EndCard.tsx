import React from 'react';
import {Easing} from 'remotion';
import {noise2D} from '@remotion/noise';
import {F} from './lib/fonts';
import {C, Figure, Paper, Stamp, ramp} from './lib/kit';

/**
 * End card (user rule): the Clav Pump layout — two rules draw in, a small caps line, @therollupco
 * large, three recap numbers from the film in the accent, THE ROLLUP at the bottom — re-set as the
 * dossier's last page: "END OF FILE" stamped, ransom-note recap numbers. Starts 0.4 s after the
 * last word, holds 2.5 s, never frozen (camera, grain, a breathing handle).
 */
const RECAP = [
  {value: '−45%', label: 'SINCE OCT'},
  {value: '7', label: 'CONDITIONS'},
  {value: '74', label: 'AI SERVERS'},
];

export const EndCard: React.FC<{t: number; at: number}> = ({t, at}) => {
  if (t < at) return null;
  const f = t - at;
  const k = ramp(f, 0, 0.5);
  const rule = (y: number, d: number) => (
    <div style={{position: 'absolute', left: 90, top: y, height: 4, width: 900 * ramp(f, d, d + 0.5, Easing.out(Easing.cubic)), background: C.red, opacity: 0.85}} />
  );
  const breathe = 1 + 0.012 * Math.sin(f * 3.2);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - k) * 1200}px) rotate(${(1 - k) * 4 + noise2D('ec', f * 0.4, 0) * 0.4}deg)`}}>
      <Paper x={60} y={300} w={960} h={960} tone="manila" rot={-1}>
        <div />
      </Paper>
      {rule(470, 0.15)}
      {rule(1130, 0.25)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}>
        <Stamp text="END OF FILE" t={f} at={0.35} size={52} rot={-3} color={C.ink} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center', fontFamily: F.display, fontWeight: 900, fontStretch: '100%', fontSize: 112, lineHeight: 1, color: C.ink, transform: `scale(${breathe})`}}>
        @therollupco
      </div>
      <div style={{position: 'absolute', left: 90, width: 900, top: 760, display: 'flex', justifyContent: 'space-between'}}>
        {RECAP.map((r, i) => (
          <div key={r.label} style={{width: 290, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Figure text={r.value} t={f} at={0.5 + i * 0.15} size={92} tone="ink" />
            <div style={{fontFamily: F.grot, fontWeight: 700, fontSize: 34, color: C.ink, marginTop: 18, textTransform: 'uppercase'}}>{r.label}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1170, textAlign: 'center', fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 50, letterSpacing: '0.18em', color: C.ink, opacity: ramp(f, 0.8, 1.2)}}>
        THE ROLLUP
      </div>
    </div>
  );
};
