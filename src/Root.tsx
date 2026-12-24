import React from 'react';
import {Composition} from 'remotion';
import './styles.css';
import timelineJson from './data/timeline.json';
import type {ProjectTimeline} from './types';
import {VeckHubShorts} from './VeckHubShorts';

const timeline = timelineJson as ProjectTimeline;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="VeckHubShorts"
      component={VeckHubShorts}
      durationInFrames={timeline.totalFrames}
      fps={timeline.fps || 30}
      width={timeline.width || 1080}
      height={timeline.height || 1920}
    />
  );
};
