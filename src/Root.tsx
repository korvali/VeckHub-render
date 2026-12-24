import React from 'react';
import { Composition } from 'remotion';
import timingJson from './timing.json';
import { TimingManifest } from './theme';
import { VeckHubPemula } from './VeckHubPemula';

const timing = timingJson as TimingManifest;

export const RemotionRoot: React.FC = () => (
  <Composition
    id="VeckHubPemula"
    component={VeckHubPemula}
    durationInFrames={timing.totalFrames}
    fps={timing.fps}
    width={1080}
    height={1920}
  />
);
