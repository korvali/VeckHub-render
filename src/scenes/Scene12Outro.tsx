import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';
import {COLORS, FONTS} from '../theme';
import {Globe, Terminal, Sparkles, ArrowRight} from 'lucide-react';

export const Scene12Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoS = spring({frame, fps, config: {damping: 11}});
  const ctaS = spring({frame: frame - 24, fps});
  const pulse = 1 + Math.sin(frame / 14) * 0.035;

  const steps = [
    {label: 'Buka www.veckhub.cc', Icon: Globe, color: COLORS.cyan},
    {label: 'Ketik help', Icon: Terminal, color: COLORS.green},
    {label: 'Ketik perintah', Icon: Sparkles, color: COLORS.purple},
  ];

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 130,
        gap: 28,
      }}
    >
      <div style={{transform: `scale(${logoS * pulse})`}}>
        <VeckHubLogo size={172} glow />
      </div>

      <div
        style={{
          textAlign: 'center',
          transform: `translateY(${interpolate(ctaS, [0, 1], [24, 0])}px)`,
          opacity: ctaS,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 68,
            fontWeight: 900,
            background: 'linear-gradient(135deg, #ffffff 0%, #22d3ee 55%, #4ade80 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.08,
          }}
        >
          Mulai Eksplorasi Sekarang!
        </div>
        <div
          style={{
            marginTop: 14,
            fontFamily: FONTS.mono,
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.cyan,
            padding: '12px 32px',
            borderRadius: 999,
            background: 'rgba(34,211,238,0.12)',
            border: '2px solid rgba(34,211,238,0.45)',
            boxShadow: '0 0 36px rgba(34,211,238,0.22)',
            display: 'inline-block',
          }}
        >
          https://www.veckhub.cc/
        </div>
      </div>

      {/* 3-step CTA strip */}
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 8}}>
        {steps.map(({label, Icon, color}, i) => {
          const s = spring({frame: frame - (42 + i * 14), fps});
          return (
            <React.Fragment key={label}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 24px',
                  borderRadius: 16,
                  background: 'rgba(11,19,41,0.88)',
                  border: `1.5px solid ${color}55`,
                  opacity: s,
                  transform: `scale(${s})`,
                }}
              >
                <Icon size={24} color={color} />
                <span style={{fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: COLORS.text}}>
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && <ArrowRight size={24} color={COLORS.textDim} style={{opacity: s}} />}
            </React.Fragment>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 10,
          fontFamily: FONTS.sans,
          fontSize: 22,
          color: COLORS.textMuted,
          opacity: interpolate(frame, [70, 95], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        Cepat · Privat · 100% Gratis · Tanpa Login
      </div>
    </AbsoluteFill>
  );
};
