import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timelineJson from './data/timeline.json';
import type {ProjectTimeline} from './types';
import {AnimatedBackground} from './components/AnimatedBackground';
import {ProgressChrome} from './components/ProgressChrome';
import {SceneTransition} from './components/SceneTransition';
import {SubtitleBar} from './components/SubtitleBar';
import {Scene01Intro} from './scenes/Scene01Intro';
import {Scene02Definisi} from './scenes/Scene02Definisi';
import {Scene03Mengapa} from './scenes/Scene03Mengapa';
import {Scene04Privasi} from './scenes/Scene04Privasi';
import {Scene05Gratis} from './scenes/Scene05Gratis';
import {Scene06Terminal} from './scenes/Scene06Terminal';
import {Scene07Produktivitas} from './scenes/Scene07Produktivitas';
import {Scene08ModeAI} from './scenes/Scene08ModeAI';
import {Scene09Addon} from './scenes/Scene09Addon';
import {Scene10Article} from './scenes/Scene10Article';
import {Scene11PwaEasterEgg} from './scenes/Scene11PwaEasterEgg';
import {Scene12Outro} from './scenes/Scene12Outro';

const timeline = timelineJson as ProjectTimeline;

const SCENE_MAP: Record<string, {component: React.FC; accent: string; secondary: string}> = {
  scene_01_intro: {component: Scene01Intro, accent: '#22d3ee', secondary: '#126bff'},
  scene_02_definisi: {component: Scene02Definisi, accent: '#22d3ee', secondary: '#0284c7'},
  scene_03_mengapa: {component: Scene03Mengapa, accent: '#22d3ee', secondary: '#fb7185'},
  scene_04_privasi: {component: Scene04Privasi, accent: '#4ade80', secondary: '#a855f7'},
  scene_05_gratis: {component: Scene05Gratis, accent: '#4ade80', secondary: '#fbbf24'},
  scene_06_terminal: {component: Scene06Terminal, accent: '#22d3ee', secondary: '#0284c7'},
  scene_07_produktivitas: {component: Scene07Produktivitas, accent: '#fbbf24', secondary: '#22d3ee'},
  scene_08_mode_ai: {component: Scene08ModeAI, accent: '#a855f7', secondary: '#22d3ee'},
  scene_09_addon: {component: Scene09Addon, accent: '#4ade80', secondary: '#22d3ee'},
  scene_10_article: {component: Scene10Article, accent: '#3b82f6', secondary: '#a855f7'},
  scene_11_pwa_easteregg: {component: Scene11PwaEasterEgg, accent: '#22d3ee', secondary: '#fbbf24'},
  scene_12_outro: {component: Scene12Outro, accent: '#22d3ee', secondary: '#126bff'},
};

export const VeckHubPromo: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const hasRealAudio = timeline.generatedBy === 'edge-tts';

  return (
    <AbsoluteFill style={{backgroundColor: '#02040a'}}>
      {timeline.scenes.map((scene, index) => {
        const entry = SCENE_MAP[scene.id] || {
          component: Scene01Intro,
          accent: '#22d3ee',
          secondary: '#126bff',
        };
        const SceneComponent = entry.component;
        const audioDelayFrames = Math.round((scene.paddingBeforeSec || 0.4) * fps);

        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
            name={scene.id}
          >
            <AnimatedBackground accent={entry.accent} secondaryAccent={entry.secondary} />

            <SceneTransition>
              <SceneComponent />
            </SceneTransition>

            <SubtitleBar subtitles={scene.subtitles} />

            <ProgressChrome
              chapter={scene.chapter}
              sceneIndex={index}
              totalScenes={timeline.scenes.length}
              globalFrame={globalFrame}
              totalFrames={timeline.totalFrames}
            />

            {hasRealAudio && (
              <Sequence from={audioDelayFrames} name={`audio-${scene.id}`}>
                <Audio src={staticFile(scene.audioFile)} volume={1} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
