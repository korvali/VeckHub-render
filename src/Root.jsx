import React from 'react';
import { Composition } from 'remotion';
import { VeckHubVideo } from './VeckHubVideo';
import timelineData from './timeline.json';

export const RemotionRoot = () => {
  const fps = timelineData.fps || 30;
  const width = timelineData.width || 720;
  const height = timelineData.height || 1280;
  const minFrames = fps * 60; // minimal 1 menit
  const durationInFrames = Math.max(minFrames, timelineData.totalFrames || fps * 90);

  return (
    <>
      <Composition
        id="VeckHubTutorial"
        component={VeckHubVideo}
        durationInFrames={durationInFrames}
        fps={fps}
        width={width}
        height={height}
      />
    </>
  );
};
