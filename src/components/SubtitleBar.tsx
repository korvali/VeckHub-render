import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_SANS } from '../data/script';

interface SubtitleBarProps {
  text: string;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({ text }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [0, 12, durationInFrames - 12, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Tampilkan kalimat aktif secara dinamis mengikuti progres scene
  const cleanText = text
    .replace(/veckhub dot cc/gi, 'veckhub.cc')
    .replace(/www dot veckhub dot cc/gi, 'www.veckhub.cc')
    .replace(/strip strip hujan/gi, '--hujan');

  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 18)));
  const words = cleanText.split(' ');
  const chunkSize = 8;
  const totalChunks = Math.ceil(words.length / chunkSize);
  const currentChunkIdx = Math.min(
    totalChunks - 1,
    Math.floor(progress * totalChunks)
  );
  const displayedText = words
    .slice(currentChunkIdx * chunkSize, (currentChunkIdx + 1) * chunkSize)
    .join(' ');

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        bottom: 130,
        opacity,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: 'rgba(2, 4, 10, 0.86)',
          border: '1.5px solid rgba(34, 211, 238, 0.35)',
          borderRadius: 22,
          padding: '20px 30px',
          maxWidth: 940,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.35,
          color: COLORS.textBright,
          boxShadow: '0 14px 40px rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {displayedText}
      </div>
    </div>
  );
};
