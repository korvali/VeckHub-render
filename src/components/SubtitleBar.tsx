import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {THEME} from '../theme';

interface SubtitleBarProps {
  text: string;
  sceneLabel: string;
  stepIndex: number;
  totalSteps: number;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  text,
  sceneLabel,
  stepIndex,
  totalSteps,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, 12], [20, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: 52,
        right: 52,
        bottom: 110,
        opacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 8px',
        }}
      >
        <span
          style={{
            fontFamily: THEME.fontMono,
            fontSize: 22,
            fontWeight: 700,
            color: THEME.cyan,
            letterSpacing: 1.4,
            textTransform: 'uppercase',
          }}
        >
          {String(stepIndex + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')} · {sceneLabel}
        </span>
        <span
          style={{
            fontFamily: THEME.fontMono,
            fontSize: 20,
            color: THEME.dimmer,
          }}
        >
          veckhub.cc
        </span>
      </div>

      <div
        style={{
          background: 'rgba(2, 4, 10, 0.86)',
          border: `1.5px solid ${THEME.borderCyan}`,
          borderRadius: 24,
          padding: '24px 30px',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.7)',
        }}
      >
        <div
          style={{
            fontFamily: THEME.fontSans,
            fontSize: 33,
            lineHeight: 1.38,
            fontWeight: 600,
            color: THEME.white,
            textAlign: 'center',
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};
