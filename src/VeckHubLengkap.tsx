import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import timingJson from './timing.json';
import { COLORS, TimingManifest } from './theme';
import { Stage16x9 } from './components/Stage16x9';
import { Subtitle16x9 } from './components/Subtitle16x9';
import { Chapter01Opening } from './scenes/Chapter01Opening';
import { Chapter02Definition } from './scenes/Chapter02Definition';
import { Chapter03Interface } from './scenes/Chapter03Interface';
import { Chapter04HelpEcho } from './scenes/Chapter04HelpEcho';
import { Chapter05Commands } from './scenes/Chapter05Commands';
import { Chapter06History } from './scenes/Chapter06History';
import { Chapter07EasterEgg } from './scenes/Chapter07EasterEgg';
import { Chapter08AiMode } from './scenes/Chapter08AiMode';
import { Chapter09AddonDocs } from './scenes/Chapter09AddonDocs';
import { Chapter10PrivacyOutro } from './scenes/Chapter10PrivacyOutro';

const timing = timingJson as TimingManifest;

const CHAPTER_MAP: Record<string, { component: React.FC; accent: string; rain?: boolean }> = {
  chapter_01: { component: Chapter01Opening, accent: COLORS.cyan },
  chapter_02: { component: Chapter02Definition, accent: COLORS.blueBright },
  chapter_03: { component: Chapter03Interface, accent: COLORS.cyan },
  chapter_04: { component: Chapter04HelpEcho, accent: COLORS.green },
  chapter_05: { component: Chapter05Commands, accent: COLORS.amber },
  chapter_06: { component: Chapter06History, accent: COLORS.amber },
  chapter_07: { component: Chapter07EasterEgg, accent: COLORS.cyan, rain: true },
  chapter_08: { component: Chapter08AiMode, accent: COLORS.purple },
  chapter_09: { component: Chapter09AddonDocs, accent: COLORS.green },
  chapter_10: { component: Chapter10PrivacyOutro, accent: COLORS.green },
};

export const VeckHubLengkap: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
    {timing.scenes.map((scene, idx) => {
      const cfg = CHAPTER_MAP[scene.id] || CHAPTER_MAP.chapter_01;
      const Comp = cfg.component;
      const progress = (idx + 1) / timing.scenes.length;

      return (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
          name={`${scene.num} - ${scene.title}`}
        >
          <Stage16x9
            chapterNum={scene.num}
            chapterTitle={scene.title}
            accent={cfg.accent}
            progress={progress}
            showRain={cfg.rain}
          >
            <Comp />
          </Stage16x9>
          <Subtitle16x9 text={scene.text} accent={cfg.accent} />
          {timing.hasAudio && (
            <Audio src={staticFile(scene.audioFile)} volume={1} />
          )}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
