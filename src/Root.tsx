import React from 'react';
import {Composition} from 'remotion';
import voiceoverMetaRaw from './voiceover-meta.json';
import {VoiceoverMeta} from './voiceover-data';
import {VeckHubPromo} from './VeckHubPromo';
import {VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH} from './theme';

const voiceoverMeta = voiceoverMetaRaw as VoiceoverMeta;
const MAX_FRAMES = VIDEO_FPS * 180; // Batas maksimal 3 menit

export const RemotionRoot: React.FC = () => {
  const durationInFrames = Math.min(
    MAX_FRAMES,
    Math.max(30, voiceoverMeta.totalFrames)
  );

  return (
    <Composition
      id="VeckHubPromo"
      component={VeckHubPromo}
      durationInFrames={durationInFrames}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
