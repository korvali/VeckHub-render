import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {VeckHubLogo} from './VeckHubLogo';

interface ChromeBarProps {
  chapter: string;
  sceneIndex: number;
  totalScenes: number;
  globalFrame: number;
  totalFrames: number;
  accent?: string;
}

export const ChromeBar: React.FC<ChromeBarProps> = ({
  chapter,
  sceneIndex,
  totalScenes,
  globalFrame,
  totalFrames,
  accent = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progressPct = Math.min(100, Math.max(0, (globalFrame / Math.max(1, totalFrames - 1)) * 100));

  const elapsedSec = Math.floor(globalFrame / fps);
  const totalSec = Math.floor(totalFrames / fps);
  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* Top HUD */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 48,
          right: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: enterOpacity,
        }}
      >
        {/* Left: Mini brand + chapter pill */}
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '7px 14px 7px 10px',
              borderRadius: 999,
              background: 'rgba(11, 19, 41, 0.72)',
              border: '1px solid rgba(34, 211, 238, 0.25)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <VeckHubLogo size={24} glow={false} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.text,
                letterSpacing: 0.4,
              }}
            >
              VeckHub
            </span>
          </div>

          <div
            style={{
              padding: '7px 16px',
              borderRadius: 999,
              background: `${accent}1A`,
              border: `1px solid ${accent}55`,
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              color: accent,
              letterSpacing: 0.8,
              textTransform: 'uppercase',
            }}
          >
            {String(sceneIndex + 1).padStart(2, '0')} / {chapter}
          </div>
        </div>

        {/* Right: Waveform + time + domain */}
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          {/* Animated mini audio equalizer */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              height: 22,
              padding: '0 10px',
              borderRadius: 999,
              background: 'rgba(11, 19, 41, 0.68)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {[0, 1, 2, 3, 4].map((i) => {
              const h = 5 + Math.abs(Math.sin(frame / 4.2 + i * 1.1)) * 11;
              return (
                <div
                  key={i}
                  style={{
                    width: 3,
                    height: h,
                    borderRadius: 2,
                    background: i % 2 === 0 ? accent : COLORS.sky,
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              padding: '7px 14px',
              borderRadius: 999,
              background: 'rgba(11, 19, 41, 0.68)',
              border: '1px solid rgba(255,255,255,0.1)',
              fontFamily: FONTS.mono,
              fontSize: 13,
              color: COLORS.textMuted,
            }}
          >
            {fmt(elapsedSec)} / {fmt(totalSec)}
          </div>

          <div
            style={{
              padding: '7px 14px',
              borderRadius: 999,
              background: 'rgba(11, 19, 41, 0.68)',
              border: '1px solid rgba(34,211,238,0.2)',
              fontFamily: FONTS.mono,
              fontSize: 13,
              color: COLORS.cyan,
            }}
          >
            veckhub.cc · {sceneIndex + 1}/{totalScenes}
          </div>
        </div>
      </div>

      {/* Bottom sleek progress bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          background: 'rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${COLORS.blue}, ${accent}, ${COLORS.green})`,
            boxShadow: `0 0 12px ${accent}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
