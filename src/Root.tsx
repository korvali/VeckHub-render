import React from 'react';
import { Composition } from 'remotion';
import timingJson from './timing.json';
import { TimingManifest } from './theme';
import { VeckHubLengkap } from './VeckHubLengkap';

const timing = timingJson as TimingManifest;

export const RemotionRoot: React.FC = () => (
  <Composition
    id="VeckHubLengkap"
    component={VeckHubLengkap}
    durationInFrames={timing.totalFrames}
    fps={timing.fps}
    width={1920}
    height={1080}
  />
);
