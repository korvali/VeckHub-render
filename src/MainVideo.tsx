import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import timelineRaw from './data/timeline.json';
import {TimelineData, SceneData} from './types';
import {COLORS} from './theme';
import {Backdrop} from './components/Backdrop';
import {ChromeBar} from './components/ChromeBar';
import {SubtitleOverlay} from './components/SubtitleOverlay';

import {Scene01Intro} from './scenes/Scene01Intro';
import {Scene02Definition} from './scenes/Scene02Definition';
import {Scene03WhyTerminal} from './scenes/Scene03WhyTerminal';
import {Scene04Advantages} from './scenes/Scene04Advantages';
import {Scene05Privacy} from './scenes/Scene05Privacy';
import {Scene06GettingStarted} from './scenes/Scene06GettingStarted';
import {Scene07Commands} from './scenes/Scene07Commands';
import {Scene08MemoryEasterEgg} from './scenes/Scene08MemoryEasterEgg';
import {Scene09AIMode} from './scenes/Scene09AIMode';
import {Scene10AddonPWA} from './scenes/Scene10AddonPWA';
import {Scene11ArticlesLegal} from './scenes/Scene11ArticlesLegal';
import {Scene12Outro} from './scenes/Scene12Outro';

const timeline = timelineRaw as TimelineData;

const SCENE_MAP: Record<string, {Component: React.FC; accent: string; secondary: string}> = {
  '01-intro': {Component: Scene01Intro, accent: COLORS.cyan, secondary: COLORS.blue},
  '02-definition': {Component: Scene02Definition, accent: COLORS.cyan, secondary: COLORS.purple},
  '03-why-terminal': {Component: Scene03WhyTerminal, accent: COLORS.amber, secondary: COLORS.cyan},
  '04-advantages': {Component: Scene04Advantages, accent: COLORS.green, secondary: COLORS.cyan},
  '05-privacy': {Component: Scene05Privacy, accent: COLORS.sky, secondary: COLORS.purple},
  '06-getting-started': {Component: Scene06GettingStarted, accent: COLORS.cyan, secondary: COLORS.green},
  '07-commands': {Component: Scene07Commands, accent: COLORS.cyan, secondary: COLORS.blue},
  '08-memory-easteregg': {Component: Scene08MemoryEasterEgg, accent: COLORS.amber, secondary: COLORS.cyan},
  '09-ai-mode': {Component: Scene09AIMode, accent: COLORS.purple, secondary: COLORS.cyan},
  '10-addon-pwa': {Component: Scene10AddonPWA, accent: COLORS.green, secondary: COLORS.sky},
  '11-articles-legal': {Component: Scene11ArticlesLegal, accent: COLORS.sky, secondary: COLORS.amber},
  '12-outro': {Component: Scene12Outro, accent: COLORS.cyan, secondary: COLORS.green},
};

const SceneWrapper: React.FC<{
  scene: SceneData;
  sceneIndex: number;
  totalScenes: number;
  totalFrames: number;
}> = ({scene, sceneIndex, totalScenes, totalFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const meta = SCENE_MAP[scene.id] ?? {
    Component: Scene01Intro,
    accent: COLORS.cyan,
    secondary: COLORS.blue,
  };
  const {Component, accent, secondary} = meta;

  const fadeIn = interpolate(frame, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(
    frame,
    [Math.max(0, scene.durationInFrames - 14), scene.durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const sceneOpacity = Math.min(fadeIn, fadeOut);
  const leadInFrames = Math.round((scene.leadInMs / 1000) * fps);

  return (
    <AbsoluteFill style={{opacity: sceneOpacity}}>
      <Backdrop accent={accent} secondary={secondary} />

      {/* Main animated scene visual */}
      <Component />

      {/* Top HUD & bottom progress bar */}
      <ChromeBar
        chapter={scene.chapter}
        sceneIndex={sceneIndex}
        totalScenes={totalScenes}
        globalFrame={scene.startFrame + frame}
        totalFrames={totalFrames}
        accent={accent}
      />

      {/* Exact edge-tts WordBoundary synchronized subtitles */}
      <SubtitleOverlay cues={scene.cues} accent={accent} />

      {/* Audio narration (only mounted once scripts/generate_tts.py generates MP3s) */}
      {scene.hasAudio && (
        <Sequence from={leadInFrames}>
          <Audio src={staticFile(scene.audioFile)} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bgDeep}}>
      {timeline.scenes.map((scene, idx) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
          name={`${scene.id} - ${scene.chapter}`}
        >
          <SceneWrapper
            scene={scene}
            sceneIndex={idx}
            totalScenes={timeline.scenes.length}
            totalFrames={timeline.totalFrames}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
