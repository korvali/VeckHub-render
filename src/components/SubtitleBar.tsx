import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import type {SubtitleCue} from '../types';

export const SubtitleBar: React.FC<{subtitles: SubtitleCue[]}> = ({subtitles}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activeCue = subtitles.find((c) => currentMs >= c.startMs - 80 && currentMs <= c.endMs + 220);
  if (!activeCue) return null;

  const opacity = Math.min(
    interpolate(currentMs, [activeCue.startMs - 80, activeCue.startMs + 100], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    interpolate(currentMs, [activeCue.endMs + 40, activeCue.endMs + 220], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
  );

  const words = activeCue.words && activeCue.words.length > 0 ? activeCue.words : null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 52,
        right: 52,
        bottom: 240,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 60,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: 'rgba(2, 6, 20, 0.9)',
          border: '2px solid rgba(34, 211, 238, 0.42)',
          borderRadius: 24,
          padding: '22px 32px',
          boxShadow: '0 18px 46px rgba(0,0,0,0.8), 0 0 32px rgba(34,211,238,0.18)',
          textAlign: 'center',
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.28,
        }}
      >
        {words ? (
          words.map((w, idx) => {
            const active = currentMs >= w.startMs - 20 && currentMs <= w.endMs + 80;
            const past = currentMs > w.endMs + 80;
            return (
              <span
                key={`${w.text}-${idx}`}
                style={{
                  color: active ? '#22d3ee' : past ? '#f8fafc' : 'rgba(226,232,240,0.58)',
                  textShadow: active ? '0 0 22px rgba(34,211,238,0.6)' : 'none',
                  display: 'inline-block',
                  marginRight: idx < words.length - 1 ? 14 : 0,
                  transform: active ? 'scale(1.06)' : 'scale(1)',
                }}
              >
                {w.text}
              </span>
            );
          })
        ) : (
          <span style={{color: '#f8fafc'}}>{activeCue.text}</span>
        )}
      </div>
    </div>
  );
};
