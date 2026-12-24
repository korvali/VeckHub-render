import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';
import {VeckHubLogo} from '../components/VeckHubLogo';

const PAIN_TAGS = [
  '20+ Tab Terbuka',
  'Iklan Mengganggu',
  'Wajib Daftar Akun',
  'Limit Pemakaian',
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const introOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const revealFrame = Math.round(fps * 4.5);
  const painOpacity = interpolate(
    frame,
    [revealFrame - 12, revealFrame + 10],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const logoPhase = interpolate(
    frame,
    [revealFrame - 4, revealFrame + 14],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.cyan} />

      {/* Phase 1: Pain Points */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 72px 220px',
          opacity: introOpacity * painOpacity,
        }}
      >
        <div
          style={{
            fontFamily: THEME.fontSans,
            fontSize: 66,
            fontWeight: 800,
            color: THEME.white,
            textAlign: 'center',
            lineHeight: 1.15,
            marginBottom: 48,
          }}
        >
          Capek Buka Puluhan Tab
          <span style={{color: THEME.rose}}> Cuma Buat Tools?</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          {PAIN_TAGS.map((tag, i) => {
            const p = spring({
              frame: Math.max(0, frame - (12 + i * 10)),
              fps,
              config: {damping: 14, stiffness: 120},
            });
            return (
              <div
                key={tag}
                style={{
                  transform: `scale(${p})`,
                  fontFamily: THEME.fontMono,
                  fontSize: 30,
                  fontWeight: 700,
                  color: THEME.rose,
                  background: 'rgba(251, 113, 133, 0.12)',
                  border: '2px solid rgba(251, 113, 133, 0.42)',
                  padding: '16px 28px',
                  borderRadius: 18,
                }}
              >
                ✕ {tag}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Phase 2: VeckHub Reveal */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 72px 220px',
          opacity: logoPhase,
        }}
      >
        <VeckHubLogo size={310} delay={revealFrame} />
        <div
          style={{
            marginTop: 42,
            fontFamily: THEME.fontMono,
            fontSize: 92,
            fontWeight: 800,
            letterSpacing: -1,
            background: `linear-gradient(135deg, ${THEME.cyan}, ${THEME.blueBrand})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          VeckHub
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: THEME.fontSans,
            fontSize: 36,
            fontWeight: 600,
            color: THEME.cyanSoft,
            textAlign: 'center',
          }}
        >
          Satu Terminal. Semua Tools.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
