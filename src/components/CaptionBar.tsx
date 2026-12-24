import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_SANS } from '../theme';

export const CaptionBar: React.FC<{ text: string; accent?: string }> = ({
  text,
  accent = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [0, 10, durationInFrames - 10, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const clean = text.replace(/veckhub dot cc/gi, 'veckhub.cc');
  const words = clean.split(' ');
  const chunkSize = 7;
  const totalChunks = Math.ceil(words.length / chunkSize);
  const progress = Math.min(0.999, Math.max(0, frame / Math.max(1, durationInFrames - 14)));
  const activeChunk = Math.floor(progress * totalChunks);
  const displayed = words.slice(activeChunk * chunkSize, (activeChunk + 1) * chunkSize).join(' ');

  return (
    <div
      style={{
        position: 'absolute',
        left: 52,
        right: 52,
        bottom: 118,
        display: 'flex',
        justifyContent: 'center',
        opacity,
      }}
    >
      <div
        style={{
          background: 'rgba(2, 4, 10, 0.88)',
          border: `2px solid ${accent}66`,
          borderRadius: 24,
          padding: '20px 30px',
          maxWidth: 940,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontSize: 36,
          fontWeight: 800,
          lineHeight: 1.32,
          color: COLORS.textBright,
          boxShadow: `0 14px 44px rgba(0, 0, 0, 0.72), 0 0 28px ${accent}22`,
        }}
      >
        {displayed}
      </div>
    </div>
  );
};
