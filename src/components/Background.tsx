import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLORS } from '../data/script';

interface BackgroundProps {
  accentColor?: string;
  showRain?: boolean;
}

export const Background: React.FC<BackgroundProps> = ({
  accentColor = COLORS.cyan,
  showRain = false,
}) => {
  const frame = useCurrentFrame();

  const rainDrops = useMemo(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 97 + 13) % 100),
      speed: 14 + ((i * 7) % 18),
      len: 28 + ((i * 11) % 44),
      offset: (i * 53) % 1920,
      opacity: 0.14 + ((i * 3) % 24) / 100,
    }));
  }, []);

  const driftX = Math.sin(frame * 0.015) * 35;
  const driftY = Math.cos(frame * 0.012) * 28;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDeep,
        backgroundImage: `radial-gradient(ellipse at 30% 20%, ${COLORS.bgNavy} 0%, ${COLORS.bgDeep} 72%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle cyber grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.04) 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          opacity: 0.65,
        }}
      />

      {/* Ambient glowing orbs */}
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: accentColor,
          opacity: 0.11,
          filter: 'blur(130px)',
          top: -120 + driftY,
          left: -180 + driftX,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 640,
          height: 640,
          borderRadius: '50%',
          background: COLORS.blueAccent,
          opacity: 0.09,
          filter: 'blur(140px)',
          bottom: 120 - driftY,
          right: -180 - driftX,
        }}
      />

      {/* Easter egg rain overlay (matches VeckHub --hujan) */}
      {showRain && (
        <svg
          width="1080"
          height="1920"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {rainDrops.map((d, idx) => {
            const y = ((frame * d.speed + d.offset) % (1920 + d.len)) - d.len;
            const xPx = (d.x / 100) * 1080;
            return (
              <line
                key={idx}
                x1={xPx}
                y1={y}
                x2={xPx - 4}
                y2={y + d.len}
                stroke={COLORS.cyan}
                strokeWidth={2.5}
                strokeLinecap="round"
                opacity={d.opacity}
              />
            );
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};
