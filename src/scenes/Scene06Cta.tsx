import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';

export const Scene06Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoIn = spring({frame, fps, config: {damping: 11}});
  const ctaIn = spring({frame: Math.max(0, frame - 20), fps, config: {damping: 13}});
  const pulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.95, 1.05]);

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '140px 64px 360px', textAlign: 'center'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 38}}>
        <div style={{transform: `scale(${interpolate(logoIn, [0, 1], [0.5, 1])})`}}>
          <VeckHubLogo size={260} />
        </div>

        <div style={{opacity: ctaIn, transform: `translateY(${interpolate(ctaIn, [0, 1], [30, 0])}px)`}}>
          <div style={{fontSize: 78, fontWeight: 900, lineHeight: 1.08, color: '#f8fafc'}}>
            Yuk Coba
            <br />
            <span style={{color: '#22d3ee'}}>Sekarang!</span>
          </div>
          <div style={{fontSize: 34, color: '#cbd5e1', marginTop: 18}}>
            Praktis • Gratis • Cocok Buat Semua
          </div>
        </div>

        <div
          style={{
            opacity: ctaIn,
            transform: `scale(${pulse})`,
            padding: '26px 56px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, rgba(18,107,255,0.34), rgba(34,211,238,0.28))',
            border: '3px solid #22d3ee',
            boxShadow: '0 0 55px rgba(34,211,238,0.42)',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 48,
            fontWeight: 800,
            color: '#f8fafc',
          }}
        >
          veckhub.cc
        </div>
      </div>
    </AbsoluteFill>
  );
};
