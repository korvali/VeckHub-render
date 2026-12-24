import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

interface GlowBackgroundProps {
  primary?: string;
  secondary?: string;
}

export const GlowBackground: React.FC<GlowBackgroundProps> = ({
  primary = COLORS.cyan,
  secondary = COLORS.blueBright,
}) => {
  const frame = useCurrentFrame();
  const dx = Math.sin(frame * 0.03) * 45;
  const dy = Math.cos(frame * 0.025) * 35;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDeep,
        backgroundImage: `radial-gradient(ellipse at 35% 18%, ${COLORS.bgNavy} 0%, ${COLORS.bgDeep} 74%)`,
        overflow: 'hidden',
      }}
    >
      {/* Dot matrix background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(34, 211, 238, 0.14) 1.6px, transparent 1.6px)',
          backgroundSize: '48px 48px',
          opacity: 0.35,
          transform: `translateY(${(frame * 0.6) % 48}px)`,
        }}
      />

      {/* Glowing blobs */}
      <div
        style={{
          position: 'absolute',
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: primary,
          opacity: 0.14,
          filter: 'blur(145px)',
          top: -160 + dy,
          left: -180 + dx,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: secondary,
          opacity: 0.12,
          filter: 'blur(150px)',
          bottom: 100 - dy,
          right: -190 - dx,
        }}
      />
    </AbsoluteFill>
  );
};
