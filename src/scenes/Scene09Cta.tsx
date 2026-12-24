import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';
import {VeckHubLogo} from '../components/VeckHubLogo';

export const Scene09Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const textSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: {damping: 12, stiffness: 110},
  });
  const btnSpring = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: {damping: 10, stiffness: 120},
  });

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.tealBrand} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '100px 64px 280px',
          gap: 32,
          textAlign: 'center',
        }}
      >
        <VeckHubLogo size={310} delay={0} glow />

        <div
          style={{
            opacity: textSpring,
            transform: `translateY(${(1 - textSpring) * 28}px)`,
          }}
        >
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 88,
              fontWeight: 800,
              background: `linear-gradient(135deg, ${THEME.cyan}, ${THEME.blueBrand})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VeckHub
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: THEME.fontSans,
              fontSize: 40,
              fontWeight: 700,
              color: THEME.white,
              lineHeight: 1.3,
            }}
          >
            Satu Terminal. Berbagai Tools.
            <br />
            Gratis · Tanpa Login · 100% Lokal
          </div>
        </div>

        <div
          style={{
            transform: `scale(${btnSpring})`,
            background: `linear-gradient(135deg, ${THEME.blueBrand}, ${THEME.tealBrand})`,
            color: THEME.bgDark,
            fontFamily: THEME.fontMono,
            fontSize: 44,
            fontWeight: 800,
            padding: '26px 56px',
            borderRadius: 999,
            boxShadow: '0 20px 60px rgba(25, 213, 232, 0.45)',
          }}
        >
          veckhub.cc
        </div>

        <div
          style={{
            fontFamily: THEME.fontMono,
            fontSize: 24,
            color: THEME.dim,
          }}
        >
          Coba langsung di browser kamu sekarang!
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
