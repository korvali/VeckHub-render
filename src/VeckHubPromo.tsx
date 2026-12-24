import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import voiceoverMetaRaw from './voiceover-meta.json';
import {SCENE_CAPTIONS, SceneId, VoiceoverMeta} from './voiceover-data';
import {THEME} from './theme';
import {SubtitleBar} from './components/SubtitleBar';
import {Scene01Hook} from './scenes/Scene01Hook';
import {Scene02Definition} from './scenes/Scene02Definition';
import {Scene03Why} from './scenes/Scene03Why';
import {Scene04Privacy} from './scenes/Scene04Privacy';
import {Scene05AiMode} from './scenes/Scene05AiMode';
import {Scene06TerminalUx} from './scenes/Scene06TerminalUx';
import {Scene07AddonRain} from './scenes/Scene07AddonRain';
import {Scene08Docs} from './scenes/Scene08Docs';
import {Scene09Cta} from './scenes/Scene09Cta';

const voiceoverMeta = voiceoverMetaRaw as VoiceoverMeta;

const SCENE_COMPONENTS: Record<SceneId, React.FC> = {
  '01-hook': Scene01Hook,
  '02-definition': Scene02Definition,
  '03-why': Scene03Why,
  '04-privacy': Scene04Privacy,
  '05-ai-mode': Scene05AiMode,
  '06-terminal-ux': Scene06TerminalUx,
  '07-addon-rain': Scene07AddonRain,
  '08-docs': Scene08Docs,
  '09-cta': Scene09Cta,
};

export const VeckHubPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = Math.min(100, Math.max(0, (frame / durationInFrames) * 100));

  return (
    <AbsoluteFill style={{backgroundColor: THEME.bgDark}}>
      <Series>
        {voiceoverMeta.scenes.map((scene, index) => {
          const SceneComponent = SCENE_COMPONENTS[scene.id];
          return (
            <Series.Sequence
              key={scene.id}
              durationInFrames={scene.frames}
              name={scene.title}
            >
              <SceneComponent />
              {voiceoverMeta.hasAudio && (
                <Audio src={staticFile(scene.audioFile)} volume={1} />
              )}
              <SubtitleBar
                text={SCENE_CAPTIONS[scene.id]}
                sceneLabel={scene.title}
                stepIndex={index}
                totalSteps={voiceoverMeta.scenes.length}
              />
            </Series.Sequence>
          );
        })}
      </Series>

      {/* Top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 56,
          right: 56,
          height: 8,
          borderRadius: 999,
          background: 'rgba(255, 255, 255, 0.14)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${THEME.blueBrand}, ${THEME.cyan})`,
            borderRadius: 999,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
