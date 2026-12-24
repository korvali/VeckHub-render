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

export const Scene08Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame: frame - 8,
    fps,
    config: { damping: 11, stiffness: 100 },
  });

  const pulse = 1 + Math.sin(frame * 0.14) * 0.03;

  const ctaOp = interpolate(frame, [45, 72], [0, 1], {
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
          padding: '0 64px 230px 64px',
          textAlign: 'center',
        }}
      >
        <div style={{ transform: `scale(${Math.max(0, logoPop)})` }}>
          <VeckHubLogo size={250} />
        </div>

        <h2
          style={{
            marginTop: 42,
            fontFamily: FONT_SANS,
            fontSize: 82,
            fontWeight: 900,
            background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blueAccent})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: -1.5,
          }}
        >
          VeckHub
        </h2>

        <div
          style={{
            marginTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 14,
            fontFamily: FONT_MONO,
            fontSize: 22,
          }}
        >
          {['Gratis', 'Tanpa Login', 'Privasi Lokal', 'Mode AI'].map((tag) => (
            <span
              key={tag}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                color: COLORS.green,
                background: 'rgba(74, 222, 128, 0.12)',
                border: '1px solid rgba(74, 222, 128, 0.35)',
                fontWeight: 700,
              }}
            >
              &#x2713; {tag}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: 58,
            opacity: ctaOp,
            transform: `scale(${pulse})`,
            padding: '28px 46px',
            borderRadius: 26,
            background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blue})`,
            color: COLORS.bgDeep,
            fontFamily: FONT_MONO,
            fontSize: 40,
            fontWeight: 900,
            boxShadow: '0 0 60px rgba(34, 211, 238, 0.45)',
          }}
        >
          www.veckhub.cc
        </div>

        <p
          style={{
            marginTop: 34,
            opacity: ctaOp,
            fontFamily: FONT_MONO,
            fontSize: 28,
            color: COLORS.text,
          }}
        >
          Ketik <span style={{ color: COLORS.cyan, fontWeight: 700 }}>help</span>{' '}
          untuk mulai sekarang!
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
