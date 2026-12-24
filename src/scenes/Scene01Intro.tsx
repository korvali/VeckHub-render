import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { VeckHubLogo } from '../components/VeckHubLogo';
import { COLORS, FONT_MONO, FONT_SANS } from '../data/script';

export const Scene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const titleOpacity = interpolate(frame, [28, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleY = interpolate(frame, [28, 52], [42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeOpacity = interpolate(frame, [65, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Background accentColor={COLORS.cyan} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 72px 220px 72px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            color: COLORS.amber,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 42,
            padding: '10px 24px',
            borderRadius: 999,
            background: 'rgba(251, 191, 36, 0.12)',
            border: '1.5px solid rgba(251, 191, 36, 0.35)',
            opacity: interpolate(frame, [0, 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          Terlalu Banyak Tab &amp; Aplikasi?
        </div>

        <div style={{ transform: `scale(${Math.max(0, logoScale)})` }}>
          <VeckHubLogo size={280} />
        </div>

        <h1
          style={{
            marginTop: 48,
            fontFamily: FONT_SANS,
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: -2,
            lineHeight: 1.05,
            background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blueAccent})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          VeckHub
        </h1>

        <p
          style={{
            marginTop: 22,
            fontFamily: FONT_MONO,
            fontSize: 34,
            color: COLORS.text,
            opacity: badgeOpacity,
          }}
        >
          &gt;_ satu terminal, semua tools
        </p>

        <div
          style={{
            marginTop: 42,
            display: 'flex',
            gap: 16,
            opacity: badgeOpacity,
            fontFamily: FONT_MONO,
            fontSize: 24,
            color: COLORS.green,
          }}
        >
          <span
            style={{
              padding: '8px 20px',
              borderRadius: 12,
              background: 'rgba(74, 222, 128, 0.12)',
              border: '1px solid rgba(74, 222, 128, 0.35)',
            }}
          >
            veckhub.cc
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
