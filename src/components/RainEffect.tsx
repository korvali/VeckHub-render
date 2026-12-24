import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {THEME, VIDEO_HEIGHT, VIDEO_WIDTH} from '../theme';

const DROPS = Array.from({length: 56}, (_, i) => {
  const seed = (i + 1) * 9301 + 49297;
  const x = (seed * 17) % VIDEO_WIDTH;
  const speed = 14 + (i % 7) * 4.2;
  const len = 28 + (i % 5) * 14;
  const offset = (seed * 31) % VIDEO_HEIGHT;
  const opacity = 0.22 + (i % 6) * 0.08;
  return {x, speed, len, offset, opacity};
});

export const RainEffect: React.FC<{opacity?: number}> = ({opacity = 0.85}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT}>
        {DROPS.map((d, idx) => {
          const y = (d.offset + frame * d.speed) % (VIDEO_HEIGHT + d.len) - d.len;
          return (
            <line
              key={idx}
              x1={d.x}
              y1={y}
              x2={d.x - 4}
              y2={y + d.len}
              stroke={THEME.cyan}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeOpacity={d.opacity}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
