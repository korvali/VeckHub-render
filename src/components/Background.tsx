import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {THEME} from '../theme';

interface BackgroundProps {
  accentColor?: string;
}

export const Background: React.FC<BackgroundProps> = ({
  accentColor = THEME.cyan,
}) => {
  const frame = useCurrentFrame();
  const driftX = interpolate(Math.sin(frame / 45), [-1, 1], [-40, 40]);
  const driftY = interpolate(Math.cos(frame / 55), [-1, 1], [-30, 30]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 30% 18%, ${THEME.bgPanel} 0%, ${THEME.bgDark} 72%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle cyber grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(34, 211, 238, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          opacity: 0.7,
        }}
      />

      {/* Top ambient orb */}
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: '50%',
          top: -220 + driftY,
          left: -180 + driftX,
          background: `radial-gradient(circle, ${accentColor}26 0%, transparent 68%)`,
          filter: 'blur(40px)',
        }}
      />

      {/* Bottom ambient orb */}
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          bottom: -240 - driftY,
          right: -180 - driftX,
          background: `radial-gradient(circle, ${THEME.blueBrand}2e 0%, transparent 70%)`,
          filter: 'blur(44px)',
        }}
      />
    </AbsoluteFill>
  );
};
