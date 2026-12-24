import React from 'react';
import {Composition} from 'remotion';
import timelineRaw from './data/timeline.json';
import {TimelineData} from './types';
import {MainVideo} from './MainVideo';

const timeline = timelineRaw as TimelineData;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VeckHubTutorial"
        component={MainVideo}
        durationInFrames={Math.max(1, timeline.totalFrames)}
        fps={timeline.fps || 30}
        width={timeline.width || 1920}
        height={timeline.height || 1080}
      />
    </>
  );
};
