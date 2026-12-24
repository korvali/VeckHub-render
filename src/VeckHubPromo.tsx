import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import timingJson from './timing.json';
import { TimingManifest } from './data/script';
import { SubtitleBar } from './components/SubtitleBar';
import { Scene01Intro } from './scenes/Scene01Intro';
import { Scene02Definition } from './scenes/Scene02Definition';
import { Scene03WhyVeckHub } from './scenes/Scene03WhyVeckHub';
import { Scene04Privacy } from './scenes/Scene04Privacy';
import { Scene05TerminalDemo } from './scenes/Scene05TerminalDemo';
import { Scene06AiMode } from './scenes/Scene06AiMode';
import { Scene07AddonDocs } from './scenes/Scene07AddonDocs';
import { Scene08Outro } from './scenes/Scene08Outro';

const timing = timingJson as TimingManifest;

const SCENE_COMPONENTS: Record<string, React.FC> = {
  scene_01: Scene01Intro,
  scene_02: Scene02Definition,
  scene_03: Scene03WhyVeckHub,
  scene_04: Scene04Privacy,
  scene_05: Scene05TerminalDemo,
  scene_06: Scene06AiMode,
  scene_07: Scene07AddonDocs,
  scene_08: Scene08Outro,
};

export const VeckHubPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#02040a' }}>
      {timing.scenes.map((scene) => {
        const Component = SCENE_COMPONENTS[scene.id] || Scene01Intro;
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
            name={scene.title}
          >
            <Component />
            <SubtitleBar text={scene.text} />
            {timing.hasAudio && (
              <Audio src={staticFile(scene.audioFile)} volume={1} />
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
