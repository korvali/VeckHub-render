import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';
import { VeckHubLogo } from './VeckHubLogo';

interface Stage16x9Props {
  chapterNum: string;
  chapterTitle: string;
  accent?: string;
  progress: number; // 0..1 across full video
  showRain?: boolean;
  children: React.ReactNode;
}

export const Stage16x9: React.FC<Stage16x9Props> = ({
  chapterNum,
  chapterTitle,
  accent = COLORS.cyan,
  progress,
  showRain = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const dx = Math.sin(frame * 0.014) * 50;
  const dy = Math.cos(frame * 0.012) * 32;

  const drops = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => ({
        x: (i * 73 + 11) % 100,
        speed: 10 + ((i * 5) % 16),
        len: 22 + ((i * 9) % 36),
        offset: (i * 47) % 1080,
        op: 0.14 + ((i * 3) % 28) / 100,
      })),
    []
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDeep,
        backgroundImage: `radial-gradient(ellipse at 25% 18%, ${COLORS.bgNavy} 0%, ${COLORS.bgDeep} 74%)`,
        overflow: 'hidden',
        fontFamily: FONT_SANS,
      }}
    >
      {/* Subtle cyber grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(34, 211, 238, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: 0.55,
        }}
      />

      {/* Ambient glows */}
      <div
        style={{
          position: 'absolute',
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: accent,
          opacity: 0.11,
          filter: 'blur(150px)',
          top: -220 + dy,
          left: -160 + dx,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: COLORS.blueBright,
          opacity: 0.09,
          filter: 'blur(150px)',
          bottom: -180 - dy,
          right: -120 - dx,
        }}
      />

      {showRain && (
        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {drops.map((d, i) => {
            const y = ((frame * d.speed + d.offset) % (1080 + d.len)) - d.len;
            const x = (d.x / 100) * 1920;
            return (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x - 3}
                y2={y + d.len}
                stroke={COLORS.cyan}
                strokeWidth={2}
                strokeLinecap="round"
                opacity={d.op}
              />
            );
          })}
        </svg>
      )}

      {/* Top Chapter Header Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 78,
          padding: '0 56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(2, 4, 10, 0.72)',
          borderBottom: '1px solid rgba(34, 211, 238, 0.14)',
          backdropFilter: 'blur(8px)',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <VeckHubLogo size={40} />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 800,
              color: accent,
              padding: '4px 12px',
              borderRadius: 8,
              background: `${accent}1F`,
              border: `1px solid ${accent}55`,
            }}
          >
            CH {chapterNum} / 10
          </span>
          <span style={{ fontSize: 22, fontWeight: 700, color: COLORS.textBright }}>
            {chapterTitle}
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            color: COLORS.textDim,
          }}
        >
          www.veckhub.cc
        </div>

        {/* Video Progress Line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            height: 4,
            width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            background: `linear-gradient(90deg, ${COLORS.cyan}, ${accent})`,
          }}
        />
      </div>

      {/* Main Content Safe Area (centered cleanly without subtitle bar) */}
      <AbsoluteFill
        style={{
          top: 90,
          bottom: 48,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
