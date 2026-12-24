import React from 'react';
import {Composition} from 'remotion';
import './styles.css';
import timelineJson from './data/timeline.json';
import type {ProjectTimeline} from './types';
import {VeckHubPromo} from './VeckHubPromo';

const timeline = timelineJson as ProjectTimeline;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VeckHubPromo"
        component={VeckHubPromo}
        durationInFrames={Math.max(9300, timeline.totalFrames)}
        fps={timeline.fps || 30}
        width={timeline.width || 1920}
        height={timeline.height || 1080}
      />
    </>
  );
};
