import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import type {SubtitleCue} from '../types';

interface SubtitleBarProps {
  subtitles: SubtitleCue[];
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({subtitles}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // Cari cue aktif berdasarkan waktu saat ini (dengan sedikit toleransi ekor 180ms)
  const activeCue = subtitles.find(
    (c) => currentMs >= c.startMs - 80 && currentMs <= c.endMs + 240
  );

  if (!activeCue) return null;

  const enterOpacity = interpolate(
    currentMs,
    [activeCue.startMs - 80, activeCue.startMs + 120],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const exitOpacity = interpolate(
    currentMs,
    [activeCue.endMs + 60, activeCue.endMs + 240],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const opacity = Math.min(enterOpacity, exitOpacity);
  const words = activeCue.words && activeCue.words.length > 0 ? activeCue.words : null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 42,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 96px',
        pointerEvents: 'none',
        zIndex: 60,
        opacity,
      }}
    >
      <div
        style={{
          maxWidth: 1520,
          background: 'rgba(2, 6, 20, 0.86)',
          border: '1.5px solid rgba(34, 211, 238, 0.34)',
          borderRadius: 18,
          padding: '16px 34px',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 14px 40px rgba(0, 0, 0, 0.7), 0 0 28px rgba(34, 211, 238, 0.14)',
          textAlign: 'center',
          fontSize: 34,
          fontWeight: 600,
          lineHeight: 1.38,
          letterSpacing: '0.1px',
          fontFamily: 'var(--vh-font-sans)',
        }}
      >
        {words ? (
          words.map((w, idx) => {
            const isActive = currentMs >= w.startMs - 20 && currentMs <= w.endMs + 80;
            const isPast = currentMs > w.endMs + 80;
            return (
              <span
                key={`${w.text}-${idx}`}
                style={{
                  color: isActive ? '#22d3ee' : isPast ? '#f8fafc' : 'rgba(226, 232, 240, 0.62)',
                  textShadow: isActive ? '0 0 18px rgba(34,211,238,0.55)' : 'none',
                  marginRight: idx < words.length - 1 ? 10 : 0,
                  display: 'inline-block',
                  transform: isActive ? 'translateY(-1px) scale(1.03)' : 'none',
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
