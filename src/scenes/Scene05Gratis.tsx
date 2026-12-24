import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const KPIS = [
  {metric: 'Rp 0', label: '100% Gratis', desc: 'Tanpa biaya tersembunyi atau paket berbayar', color: '#4ade80'},
  {metric: '0', label: 'Tanpa Login', desc: 'Tidak perlu daftar akun atau verifikasi email', color: '#22d3ee'},
  {metric: '∞', label: 'Tanpa Limit', desc: 'Bebas dipakai kapan saja tanpa batas harian', color: '#fbbf24'},
  {metric: 'Semua', label: 'Untuk Semua Kalangan', desc: 'Pelajar, kreator, pekerja, hingga developer', color: '#a855f7'},
];

export const Scene05Gratis: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        padding: '110px 96px 175px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 46,
      }}
    >
      <div style={{textAlign: 'center'}}>
        <h2 style={{fontSize: 66, fontWeight: 900, color: '#f8fafc'}}>
          Benar-Benar <span style={{color: '#4ade80'}}>Gratis</span> untuk Semua
        </h2>
        <div style={{fontSize: 27, color: 'rgba(226,232,240,0.7)', marginTop: 10}}>
          Buka halaman, langsung dapatkan akses penuh seketika
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 28,
          width: '100%',
          maxWidth: 1680,
        }}
      >
        {KPIS.map((k, idx) => {
          const p = spring({
            frame: Math.max(0, frame - 20 - idx * 32),
            fps,
            config: {damping: 12, stiffness: 95},
          });
          const floatY = Math.sin(frame / 22 + idx * 1.1) * 6;
          return (
            <div
              key={k.label}
              style={{
                background: 'linear-gradient(155deg, rgba(11,19,41,0.92), rgba(6,13,31,0.95))',
                border: `2px solid ${k.color}55`,
                borderRadius: 26,
                padding: '42px 28px',
                textAlign: 'center',
                boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 35px ${k.color}18`,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [45, 0]) + floatY}px) scale(${interpolate(p, [0, 1], [0.88, 1])})`,
              }}
            >
              <div
                style={{
                  fontSize: 78,
                  fontWeight: 900,
                  color: k.color,
                  fontFamily: 'var(--vh-font-mono)',
                  textShadow: `0 0 28px ${k.color}44`,
                  marginBottom: 14,
                  lineHeight: 1.05,
                }}
              >
                {k.metric}
              </div>
              <div style={{fontSize: 27, fontWeight: 800, color: '#f8fafc', marginBottom: 12}}>
                {k.label}
              </div>
              <div style={{fontSize: 20, color: 'rgba(226,232,240,0.68)', lineHeight: 1.48}}>
                {k.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
