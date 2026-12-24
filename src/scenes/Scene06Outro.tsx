import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GlowBackground } from '../components/GlowBackground';
import { VeckHubLogo } from '../components/VeckHubLogo';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

export const Scene06Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 10, stiffness: 120 },
  });
  const pulse = 1 + Math.sin(frame * 0.22) * 0.04;
  const ringScale = interpolate(frame % 60, [0, 60], [0.85, 1.45]);
  const ringOp = interpolate(frame % 60, [0, 60], [0.55, 0]);

  return (
    <AbsoluteFill>
      <GlowBackground primary={COLORS.cyan} secondary={COLORS.green} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 64px 230px 64px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 42,
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: 320,
              height: 320,
              borderRadius: '50%',
              border: `4px solid ${COLORS.cyan}`,
              transform: `scale(${ringScale})`,
              opacity: ringOp,
            }}
          />
          <div style={{ transform: `scale(${Math.max(0, logoPop)})` }}>
            <VeckHubLogo size={260} />
          </div>
        </div>

        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 72,
            fontWeight: 900,
            color: COLORS.textBright,
            lineHeight: 1.12,
            marginBottom: 44,
          }}
        >
          Gampang Banget, <span style={{ color: COLORS.green }}>Kan?</span>
        </h2>

        <div
          style={{
            transform: `scale(${pulse})`,
            padding: '28px 48px',
            borderRadius: 28,
            background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blue})`,
            color: COLORS.bgDeep,
            fontFamily: FONT_MONO,
            fontSize: 44,
            fontWeight: 900,
            boxShadow: '0 0 64px rgba(34, 211, 238, 0.5)',
          }}
        >
          veckhub.cc
        </div>

        <div
          style={{
            marginTop: 34,
            fontFamily: FONT_MONO,
            fontSize: 30,
            color: COLORS.textBright,
          }}
        >
          Langsung ketik{' '}
          <span style={{ color: COLORS.green, fontWeight: 900 }}>help</span>!
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
