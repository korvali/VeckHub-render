import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';
import {COLORS, FONTS} from '../theme';
import {Sparkles, Terminal, ShieldCheck, Zap, Globe} from 'lucide-react';

export const Scene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = spring({frame, fps, config: {damping: 12, stiffness: 90}});
  const titleSpring = spring({frame: frame - 14, fps, config: {damping: 14, stiffness: 100}});
  const subOpacity = interpolate(frame, [26, 46], [0, 1], {extrapolateRight: 'clamp'});
  const pulse = 1 + Math.sin(frame / 14) * 0.04;
  const ringRotate = frame * 0.35;

  const chips = [
    {label: 'Terminal All-in-One', Icon: Terminal, color: COLORS.cyan, delay: 40},
    {label: '100% Gratis & Tanpa Login', Icon: Zap, color: COLORS.green, delay: 52},
    {label: 'Privasi Client-Side', Icon: ShieldCheck, color: COLORS.sky, delay: 64},
    {label: 'Mode AI & Persona', Icon: Sparkles, color: COLORS.purple, delay: 76},
    {label: 'www.veckhub.cc', Icon: Globe, color: COLORS.amber, delay: 88},
  ];

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 120,
      }}
    >
      {/* Orbital rings behind logo */}
      <div
        style={{
          position: 'relative',
          width: 260,
          height: 260,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: -16,
            borderRadius: '50%',
            border: '2px dashed rgba(34, 211, 238, 0.32)',
            transform: `rotate(${ringRotate}deg) scale(${logoSpring})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: -44,
            borderRadius: '50%',
            border: '1px solid rgba(18, 107, 255, 0.25)',
            transform: `rotate(${-ringRotate * 0.6}deg) scale(${logoSpring * pulse})`,
          }}
        />
        <div style={{transform: `scale(${logoSpring * pulse})`}}>
          <VeckHubLogo size={200} glow />
        </div>
      </div>

      {/* Main Title */}
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 96,
          fontWeight: 900,
          letterSpacing: -2,
          background: 'linear-gradient(135deg, #ffffff 0%, #22d3ee 55%, #126BFF 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          transform: `translateY(${interpolate(titleSpring, [0, 1], [28, 0])}px)`,
          opacity: titleSpring,
          lineHeight: 1.05,
        }}
      >
        VeckHub
      </div>

      {/* Subtitle */}
      <div
        style={{
          marginTop: 14,
          fontFamily: FONTS.mono,
          fontSize: 28,
          color: COLORS.textBody,
          opacity: subOpacity,
          letterSpacing: 0.4,
        }}
      >
        <span style={{color: COLORS.cyan}}>$</span> panduan lengkap · mengapa harus{' '}
        <span style={{color: COLORS.cyan, fontWeight: 700}}>VeckHub</span>?
      </div>

      {/* Floating Feature Chips */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 14,
          marginTop: 40,
          maxWidth: 1320,
        }}
      >
        {chips.map(({label, Icon, color, delay}, i) => {
          const s = spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 120}});
          const floatY = Math.sin(frame / 22 + i * 1.4) * 4;
          return (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 22px',
                borderRadius: 999,
                background: 'rgba(11, 19, 41, 0.85)',
                border: `1.5px solid ${color}55`,
                boxShadow: `0 10px 28px rgba(0,0,0,0.45), 0 0 18px ${color}18`,
                transform: `translateY(${interpolate(s, [0, 1], [20, 0]) + floatY}px) scale(${s})`,
                opacity: s,
              }}
            >
              <Icon size={20} color={color} />
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 18,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
