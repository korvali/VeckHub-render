import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

interface AnimatedBackgroundProps {
  accent?: string;
  secondary?: string;
}

const DOTS = Array.from({length: 22}, (_, i) => ({
  id: i,
  x: (i * 113) % 1080,
  y: (i * 167) % 1920,
  size: 3 + (i % 4),
  speed: 0.7 + (i % 5) * 0.25,
}));

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({accent = '#22d3ee', secondary = '#126bff'}) => {
  const frame = useCurrentFrame();
  const gridOffset = (frame * 1.1) % 60;
  const orbY = interpolate(Math.sin(frame / 45), [-1, 1], [-80, 80]);

  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 18%, #0b1329 0%, #02040a 72%)', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage:
            'linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          transform: `translateY(${gridOffset}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: '50%',
          top: -220,
          left: 160,
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          transform: `translateY(${orbY}px)`,
          filter: 'blur(42px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          bottom: -220,
          right: -120,
          background: `radial-gradient(circle, ${secondary}33 0%, transparent 70%)`,
          transform: `translateY(${-orbY}px)`,
          filter: 'blur(44px)',
        }}
      />
      {DOTS.map((d) => {
        const y = (d.y - frame * d.speed + 1920 * 4) % 1920;
        return (
          <div
            key={d.id}
            style={{
              position: 'absolute',
              left: d.x,
              top: y,
              width: d.size,
              height: d.size,
              borderRadius: '50%',
              backgroundColor: d.id % 2 === 0 ? accent : secondary,
              opacity: 0.25,
              boxShadow: `0 0 12px ${accent}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
