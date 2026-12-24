import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {VeckHubLogo} from './VeckHubLogo';

interface ProgressChromeProps {
  chapter: string;
  sceneIndex: number;
  totalScenes: number;
  globalFrame: number;
  totalFrames: number;
}

export const ProgressChrome: React.FC<ProgressChromeProps> = ({
  chapter,
  sceneIndex,
  totalScenes,
  globalFrame,
  totalFrames,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, globalFrame / Math.max(1, totalFrames)));
  const dotPulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.45, 1]);

  return (
    <>
      {/* Top Bar Chrome */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 52,
          right: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 55,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(11, 19, 41, 0.72)',
            border: '1px solid rgba(34, 211, 238, 0.25)',
            borderRadius: 999,
            padding: '8px 18px 8px 10px',
            backdropFilter: 'blur(8px)',
          }}
        >
          <VeckHubLogo size={32} glow={false} spinRing={false} />
          <span
            style={{
              fontFamily: 'var(--vh-font-mono)',
              fontWeight: 700,
              fontSize: 19,
              background: 'linear-gradient(135deg, #22d3ee, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VeckHub
          </span>
          <span style={{color: 'rgba(255,255,255,0.28)', fontSize: 15}}>|</span>
          <span
            style={{
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 15,
              color: 'rgba(226,232,240,0.75)',
            }}
          >
            veckhub.cc
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(11, 19, 41, 0.72)',
            border: '1px solid rgba(34, 211, 238, 0.25)',
            borderRadius: 999,
            padding: '8px 20px',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#22d3ee',
              opacity: dotPulse,
              boxShadow: '0 0 10px #22d3ee',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 15,
              fontWeight: 600,
              color: '#22d3ee',
              letterSpacing: '0.6px',
            }}
          >
            {chapter}
          </span>
          <span
            style={{
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 14,
              color: 'rgba(255,255,255,0.45)',
            }}
          >
            {String(sceneIndex + 1).padStart(2, '0')}/{String(totalScenes).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Bottom Video Progress Bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 6,
          backgroundColor: 'rgba(255,255,255,0.08)',
          zIndex: 70,
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #126bff 0%, #0fa8f5 50%, #22d3ee 100%)',
            boxShadow: '0 0 14px rgba(34,211,238,0.8)',
          }}
        />
      </div>
    </>
  );
};
