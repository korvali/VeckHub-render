import React from 'react';
import { Composition } from 'remotion';
import timingJson from './timing.json';
import { TimingManifest } from './data/script';
import { VeckHubPromo } from './VeckHubPromo';

const timing = timingJson as TimingManifest;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="VeckHubPromo"
      component={VeckHubPromo}
      durationInFrames={timing.totalFrames}
      fps={timing.fps}
      width={1080}
      height={1920}
    />
  );
};
