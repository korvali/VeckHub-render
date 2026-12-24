import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

interface AnimatedBackgroundProps {
  accent?: string;
  secondaryAccent?: string;
}

const PARTICLES = Array.from({length: 28}, (_, i) => ({
  id: i,
  x: (i * 173) % 1920,
  y: (i * 97) % 1080,
  size: 2 + (i % 4),
  speed: 0.35 + (i % 5) * 0.14,
  opacity: 0.16 + (i % 4) * 0.08,
}));

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  accent = '#22d3ee',
  secondaryAccent = '#126bff',
}) => {
  const frame = useCurrentFrame();
  const gridOffset = (frame * 0.7) % 64;
  const orb1X = interpolate(Math.sin(frame / 120), [-1, 1], [-80, 120]);
  const orb1Y = interpolate(Math.cos(frame / 140), [-1, 1], [-60, 80]);
  const orb2X = interpolate(Math.cos(frame / 110), [-1, 1], [60, -100]);
  const orb2Y = interpolate(Math.sin(frame / 130), [-1, 1], [40, -90]);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse at 30% 20%, #0b1329 0%, #02040a 72%)',
        overflow: 'hidden',
      }}
    >
      {/* Animated subtle cyber grid */}
      <div
        style={{
          position: 'absolute',
          inset: -64,
          backgroundImage:
            'linear-gradient(rgba(34,211,238,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.055) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          transform: `translate(${gridOffset}px, ${gridOffset}px)`,
          maskImage:
            'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.12) 85%)',
        }}
      />

      {/* Glowing Orbs */}
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          top: -180,
          left: -120,
          background: `radial-gradient(circle, ${accent}2b 0%, transparent 68%)`,
          transform: `translate(${orb1X}px, ${orb1Y}px)`,
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 780,
          height: 780,
          borderRadius: '50%',
          bottom: -240,
          right: -140,
          background: `radial-gradient(circle, ${secondaryAccent}30 0%, transparent 68%)`,
          transform: `translate(${orb2X}px, ${orb2Y}px)`,
          filter: 'blur(46px)',
        }}
      />

      {/* Floating Particles */}
      {PARTICLES.map((p) => {
        const y = (p.y - frame * p.speed + 1080 * 4) % 1080;
        const twinkle = interpolate(
          Math.sin(frame / 20 + p.id),
          [-1, 1],
          [0.35, 1]
        );
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.id % 3 === 0 ? secondaryAccent : accent,
              opacity: p.opacity * twinkle,
              boxShadow: `0 0 ${p.size * 3}px ${accent}`,
            }}
          />
        );
      })}

      {/* Subtle scanline texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.014) 0px, rgba(255,255,255,0.014) 1px, transparent 1px, transparent 4px)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
