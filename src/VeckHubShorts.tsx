import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timelineJson from './data/timeline.json';
import type {ProjectTimeline} from './types';
import {AnimatedBackground} from './components/AnimatedBackground';
import {SubtitleBar} from './components/SubtitleBar';
import {Scene01Hook} from './scenes/Scene01Hook';
import {Scene02Definisi} from './scenes/Scene02Definisi';
import {Scene03ContohFungsi} from './scenes/Scene03ContohFungsi';
import {Scene04ContohPintar} from './scenes/Scene04ContohPintar';
import {Scene05AmanSeru} from './scenes/Scene05AmanSeru';
import {Scene06Cta} from './scenes/Scene06Cta';

const timeline = timelineJson as ProjectTimeline;

const SCENE_MAP: Record<string, {component: React.FC; accent: string; secondary: string}> = {
  short_01_hook: {component: Scene01Hook, accent: '#22d3ee', secondary: '#fb7185'},
  short_02_definisi: {component: Scene02Definisi, accent: '#22d3ee', secondary: '#4ade80'},
  short_03_contoh_fungsi: {component: Scene03ContohFungsi, accent: '#fbbf24', secondary: '#22d3ee'},
  short_04_contoh_pintar: {component: Scene04ContohPintar, accent: '#a855f7', secondary: '#4ade80'},
  short_05_aman_seru: {component: Scene05AmanSeru, accent: '#22d3ee', secondary: '#4ade80'},
  short_06_cta: {component: Scene06Cta, accent: '#22d3ee', secondary: '#126bff'},
};

export const VeckHubShorts: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const hasRealAudio = timeline.generatedBy === 'edge-tts';
  const progress = Math.min(1, Math.max(0, globalFrame / Math.max(1, timeline.totalFrames)));

  return (
    <AbsoluteFill style={{backgroundColor: '#02040a'}}>
      {timeline.scenes.map((scene) => {
        const entry = SCENE_MAP[scene.id] || {component: Scene01Hook, accent: '#22d3ee', secondary: '#126bff'};
        const SceneComponent = entry.component;
        const audioDelayFrames = Math.round((scene.paddingBeforeSec || 0.2) * fps);
        const fadeOut = interpolate(globalFrame - scene.startFrame, [scene.durationInFrames - 10, scene.durationInFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationInFrames} name={scene.id}>
            <AnimatedBackground accent={entry.accent} secondary={entry.secondary} />

            {/* Top chapter pill safe below phone status bar */}
            <div style={{position: 'absolute', top: 76, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 55}}>
              <div
                style={{
                  background: 'rgba(11,19,41,0.82)',
                  border: `1.5px solid ${entry.accent}66`,
                  borderRadius: 999,
                  padding: '10px 26px',
                  fontFamily: 'var(--vh-font-mono)',
                  fontSize: 22,
                  fontWeight: 700,
                  color: entry.accent,
                  letterSpacing: '1px',
                }}
              >
                ● {scene.chapter}
              </div>
            </div>

            <AbsoluteFill style={{opacity: fadeOut}}>
              <SceneComponent />
            </AbsoluteFill>

            <SubtitleBar subtitles={scene.subtitles} />

            {hasRealAudio && (
              <Sequence from={audioDelayFrames} name={`audio-${scene.id}`}>
                <Audio src={staticFile(scene.audioFile)} volume={1} />
              </Sequence>
            )}
          </Sequence>
        );
      })}

      {/* Bottom progress bar */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, background: 'rgba(255,255,255,0.1)', zIndex: 70}}>
        <div style={{width: `${progress * 100}%`, height: '100%', background: 'linear-gradient(90deg, #126bff, #22d3ee)'}} />
      </div>
    </AbsoluteFill>
  );
};
