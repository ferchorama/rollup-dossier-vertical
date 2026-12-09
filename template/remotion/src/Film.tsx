import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Captions} from './Captions';
import {EndCard} from './EndCard';
import {Scene} from './Scenes';
import {buildBeats, END_GAP} from './lib/beats';
import {loadFonts} from './lib/fonts';
import {Camera, Grain, PhotoBg, PlaceChip, useSec} from './lib/kit';
import {END_BG, PLAN, bgFor} from './lib/bgplan';
import {FPS, TAKES, TakeProvider} from './lib/timing';

loadFonts();

/**
 * The film (v2): a real photo of what is being said behind every beat, under a moving camera; one
 * dossier object per beat at 84% with a Lucide place chip in the top band; captions on top;
 * voice + Earshot whooshes on chapter turns and the end card (alternating clean/jump), plus optional
 * soft accents on landings (ACCENTS below). All sounds come from scripts/earshot_sfx.py. Never music.
 */
/** Optional accents (user 2026-12-08): a soft sound where something lands on screen, e.g.
 *  {at: 12.4, src: 'tick_glass', v: 0.35} for a number, 'stamp' for a redaction, 'click' for a button,
 *  'page_turn' for a document. 4-6 per film at most, never over a stressed word. */
const ACCENTS: {at: number; src: string; v: number}[] = [];

export const Film: React.FC<{who: 'andy' | 'robbie'}> = ({who}) => {
  const take = TAKES[who];
  const t = useSec();
  const beats = useMemo(() => buildBeats(take), [take]);
  const endAt = take.speechEnd + END_GAP;
  const kicks = beats.map((b) => b.from).concat([endAt]);
  const whooshes = beats.filter((b) => b.whoosh).map((b) => ({at: b.from, kind: b.whoosh!}));
  whooshes.push({at: endAt, kind: whooshes.length % 2 ? 'jump' : 'clean'});
  // only beats near now are mounted (the current one, the one leaving, the one arriving)
  const live = beats.filter((b) => t >= b.from - 0.5 && t <= b.to + 0.5);
  const layers = useMemo(
    () => beats.map((b) => ({src: bgFor(b.id), from: b.from, to: b.to, pos: PLAN[b.id].pos})).concat([{src: `bg/${END_BG}.jpg`, from: endAt, to: endAt + 10, pos: undefined}]),
    [beats, endAt],
  );
  return (
    <TakeProvider take={take}>
      <AbsoluteFill style={{background: '#000'}}>
        <Camera t={t} kicks={kicks}>
          <PhotoBg t={t} layers={layers} />
          {/* foreground at 84%, nudged down: the top band stays clear so the photo's subject reads */}
          <div style={{position: 'absolute', inset: 0, transform: 'translateY(60px) scale(0.84)', transformOrigin: '50% 50%'}}>
            {live.map((b) => <Scene key={b.id} t={t} b={b} take={take} />)}
          </div>
          {live.map((b) => <PlaceChip key={`c-${b.id}`} t={t} from={b.from} to={b.to} I={PLAN[b.id].I} text={PLAN[b.id].chip} />)}
          <EndCard t={t} at={endAt} />
        </Camera>
        <Grain t={t} />
        <Captions who={who} t={t} hideAfter={endAt} />
        <Audio src={staticFile(`voice/voice-${who}.mp3`)} />
        {whooshes.map((w, i) => (
          <Sequence key={i} from={Math.max(0, Math.round((w.at - 0.12) * FPS))} durationInFrames={Math.round(0.6 * FPS)}>
            <Audio src={staticFile(`sfx/whoosh-${w.kind}.wav`)} volume={0.55} />
          </Sequence>
        ))}
        {ACCENTS.map((a, i) => (
          <Sequence key={`a${i}`} from={Math.max(0, Math.round(a.at * FPS))} durationInFrames={Math.round(1.0 * FPS)}>
            <Audio src={staticFile(`sfx/${a.src}.wav`)} volume={a.v} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </TakeProvider>
  );
};
