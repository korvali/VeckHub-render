import React from 'react';
import {Composition} from 'remotion';
import voiceoverMetaRaw from './voiceover-meta.json';
import tutorialMetaRaw from './tutorial-meta.json';
import {VoiceoverMeta} from './voiceover-data';
import {VeckHubPromo} from './VeckHubPromo';
import {VeckHubTutorial60} from './VeckHubTutorial60';
import {VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH} from './theme';

const voiceoverMeta = voiceoverMetaRaw as VoiceoverMeta;
const tutorialMeta = tutorialMetaRaw as {totalFrames: number};

const MAX_PROMO_FRAMES = VIDEO_FPS * 180; // Batas maksimal 3 menit
const MAX_TUTORIAL_FRAMES = VIDEO_FPS * 60; // Batas maksimal 60 detik

export const RemotionRoot: React.FC = () => {
  const promoFrames = Math.min(
    MAX_PROMO_FRAMES,
    Math.max(30, voiceoverMeta.totalFrames)
  );
  const tutorialFrames = Math.min(
    MAX_TUTORIAL_FRAMES,
    Math.max(30, tutorialMeta.totalFrames)
  );

  return (
    <>
      <Composition
        id="VeckHubPromo"
        component={VeckHubPromo}
        durationInFrames={promoFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="VeckHubTutorial60"
        component={VeckHubTutorial60}
        durationInFrames={tutorialFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
