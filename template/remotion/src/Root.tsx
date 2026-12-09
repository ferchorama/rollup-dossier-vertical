import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {FPS, TAKES, totalSec} from './lib/timing';

export const Root: React.FC = () => (
  <>
    {(['andy', 'robbie'] as const).map((who) => (
      <Composition
        key={who}
        id={`Nvidia-${who}`}
        component={Film}
        defaultProps={{who}}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={Math.ceil(totalSec(TAKES[who]) * FPS)}
      />
    ))}
  </>
);
