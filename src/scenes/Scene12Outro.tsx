import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';

export const Scene12Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoIn = spring({frame, fps, config: {damping: 11, stiffness: 85}});
  const ctaIn = spring({frame: Math.max(0, frame - 40), fps, config: {damping: 13}});
  const glowPulse = interpolate(Math.sin(frame / 14), [-1, 1], [0.75, 1.0]);

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 110,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
          textAlign: 'center',
        }}
      >
        <div style={{transform: `scale(${interpolate(logoIn, [0, 1], [0.5, 1])})`}}>
          <VeckHubLogo size={230} />
        </div>

        <div
          style={{
            opacity: ctaIn,
            transform: `translateY(${interpolate(ctaIn, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              letterSpacing: '-2px',
              background: 'linear-gradient(135deg, #f8fafc 0%, #22d3ee 55%, #126bff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Coba VeckHub Sekarang
          </div>
          <div style={{fontSize: 30, color: '#cbd5e1', marginTop: 10}}>
            Satu Terminal Platform untuk Semua Kalangan
          </div>
        </div>

        <div
          style={{
            opacity: ctaIn * glowPulse,
            padding: '20px 48px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, rgba(18,107,255,0.28), rgba(34,211,238,0.22))',
            border: '2px solid #22d3ee',
            boxShadow: '0 0 45px rgba(34,211,238,0.35)',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 38,
            fontWeight: 700,
            color: '#f8fafc',
          }}
        >
          ❯ https://www.veckhub.cc/
        </div>

        <div
          style={{
            display: 'flex',
            gap: 20,
            marginTop: 4,
            opacity: interpolate(frame, [90, 130], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 12,
              background: 'rgba(11,19,41,0.85)',
              border: '1px solid rgba(34,211,238,0.35)',
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 22,
              color: '#22d3ee',
            }}
          >
            1. Ketik <strong>help</strong>
          </div>
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 12,
              background: 'rgba(11,19,41,0.85)',
              border: '1px solid rgba(74,222,128,0.35)',
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 22,
              color: '#4ade80',
            }}
          >
            2. Ketik <strong>perintah</strong>
          </div>
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 12,
              background: 'rgba(11,19,41,0.85)',
              border: '1px solid rgba(168,85,247,0.35)',
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 22,
              color: '#a855f7',
            }}
          >
            3. Selamat Bereksplorasi!
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
