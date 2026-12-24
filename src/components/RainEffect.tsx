import React from 'react';
import {useCurrentFrame} from 'remotion';

interface RainEffectProps {
  speed?: number;
  count?: number;
  opacity?: number;
}

export const RainEffect: React.FC<RainEffectProps> = ({
  speed = 1.6,
  count = 64,
  opacity = 0.72,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        opacity,
        zIndex: 4,
      }}
    >
      {Array.from({length: count}, (_, i) => {
        const left = ((i * 73) % 100) + '%';
        const len = 18 + (i % 5) * 9;
        const dropSpeed = (8 + (i % 6) * 2.4) * speed;
        const topPx = ((frame * dropSpeed + i * 91) % 620) - 40;
        const dropAlpha = 0.25 + (i % 4) * 0.16;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left,
              top: topPx,
              width: 2.2,
              height: len,
              borderRadius: 2,
              background: 'linear-gradient(180deg, transparent 0%, #22d3ee 100%)',
              opacity: dropAlpha,
              transform: 'rotate(8deg)',
              boxShadow: '0 0 8px rgba(34,211,238,0.55)',
            }}
          />
        );
      })}
    </div>
  );
};
