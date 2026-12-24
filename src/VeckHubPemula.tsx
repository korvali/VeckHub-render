import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import timingJson from './timing.json';
import { COLORS, TimingManifest } from './theme';
import { CaptionBar } from './components/CaptionBar';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02Analogy } from './scenes/Scene02Analogy';
import { Scene03Prompt } from './scenes/Scene03Prompt';
import { Scene04Commands } from './scenes/Scene04Commands';
import { Scene05AiMode } from './scenes/Scene05AiMode';
import { Scene06Outro } from './scenes/Scene06Outro';

const timing = timingJson as TimingManifest;

const SCENE_MAP: Record<string, { component: React.FC; accent: string }> = {
  scene_01: { component: Scene01Hook, accent: COLORS.amber },
  scene_02: { component: Scene02Analogy, accent: COLORS.cyan },
  scene_03: { component: Scene03Prompt, accent: COLORS.green },
  scene_04: { component: Scene04Commands, accent: COLORS.amber },
  scene_05: { component: Scene05AiMode, accent: COLORS.purple },
  scene_06: { component: Scene06Outro, accent: COLORS.cyan },
};

export const VeckHubPemula: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
    {timing.scenes.map((scene) => {
      const entry = SCENE_MAP[scene.id] || SCENE_MAP.scene_01;
      const Comp = entry.component;
      return (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
          name={scene.title}
        >
          <Comp />
          <CaptionBar text={scene.text} accent={entry.accent} />
          {timing.hasAudio && (
            <Audio src={staticFile(scene.audioFile)} volume={1} />
          )}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
