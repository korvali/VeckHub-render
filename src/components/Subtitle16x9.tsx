import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_SANS } from '../theme';

export const Subtitle16x9: React.FC<{ text: string; accent?: string }> = ({
  text,
  accent = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [0, 12, durationInFrames - 12, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const clean = text
    .replace(/www dot veckhub dot cc/gi, 'www.veckhub.cc')
    .replace(/veckhub dot cc/gi, 'veckhub.cc')
    .replace(/strip strip hujan/gi, '--hujan')
    .replace(/minus nol koma lima/gi, '-0.5')
    .replace(/plus dua/gi, '+2');

  const words = clean.split(' ');
  const chunkSize = 13;
  const totalChunks = Math.ceil(words.length / chunkSize);
  const progress = Math.min(0.999, Math.max(0, frame / Math.max(1, durationInFrames - 18)));
  const activeIdx = Math.floor(progress * totalChunks);
  const line = words.slice(activeIdx * chunkSize, (activeIdx + 1) * chunkSize).join(' ');

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: 120,
        right: 120,
        display: 'flex',
        justifyContent: 'center',
        opacity,
        zIndex: 20,
      }}
    >
      <div
        style={{
          background: 'rgba(2, 4, 10, 0.88)',
          border: `1.5px solid ${accent}55`,
          borderRadius: 16,
          padding: '12px 28px',
          maxWidth: 1500,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontSize: 25,
          fontWeight: 600,
          color: COLORS.textBright,
          boxShadow: '0 10px 30px rgba(0,0,0,0.72)',
        }}
      >
        {line}
      </div>
    </div>
  );
};
