import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const OLD_WEB = [
  'Harus buka banyak tab browser berbeda',
  'Wajib buat akun & verifikasi email',
  'Penuh pop-up, banner & iklan mengganggu',
  'Batas kuota harian & paywall tersembunyi',
  'UI berbeda-beda dan lambat dimuat',
];

const VECKHUB_WAY = [
  '1 terminal terpadu untuk beragam tools',
  '0 login — langsung buka & pakai seketika',
  'Tampilan bersih, fokus & bebas iklan',
  '100% gratis tanpa batas penggunaan harian',
  'Perintah konsisten & eksekusi cepat',
];

export const Scene03Mengapa: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerIn = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill
      style={{
        padding: '105px 104px 175px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 34,
      }}
    >
      <div
        style={{
          textAlign: 'center',
          transform: `translateY(${interpolate(headerIn, [0, 1], [-24, 0])}px)`,
        }}
      >
        <h2 style={{fontSize: 64, fontWeight: 900, color: '#f8fafc'}}>
          Mengapa Harus <span style={{color: '#22d3ee'}}>VeckHub</span>?
        </h2>
        <div style={{fontSize: 26, color: 'rgba(226,232,240,0.68)', marginTop: 8}}>
          Perbandingan langsung dengan situs web tools konvensional
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 44,
          width: '100%',
          maxWidth: 1680,
          flex: 1,
          alignItems: 'stretch',
        }}
      >
        {/* Left: Web Tools Biasa */}
        <div
          style={{
            background: 'rgba(30, 15, 22, 0.72)',
            border: '2px solid rgba(251, 113, 133, 0.35)',
            borderRadius: 24,
            padding: '32px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'rgba(251,113,133,0.18)',
                color: '#fb7185',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              ✕
            </span>
            <div style={{fontSize: 32, fontWeight: 800, color: '#fb7185'}}>
              Web Tools Biasa
            </div>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 6}}>
            {OLD_WEB.map((item, i) => {
              const p = spring({
                frame: Math.max(0, frame - 25 - i * 32),
                fps,
                config: {damping: 14},
              });
              return (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '16px 18px',
                    borderRadius: 14,
                    background: 'rgba(251,113,133,0.08)',
                    border: '1px solid rgba(251,113,133,0.2)',
                    fontSize: 24,
                    color: 'rgba(248,250,252,0.88)',
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [-30, 0])}px)`,
                  }}
                >
                  <span style={{color: '#fb7185', fontWeight: 800}}>✕</span>
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: VeckHub */}
        <div
          style={{
            background: 'rgba(8, 22, 42, 0.85)',
            border: '2px solid rgba(34, 211, 238, 0.5)',
            borderRadius: 24,
            padding: '32px 36px',
            boxShadow: '0 0 50px rgba(34,211,238,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'rgba(74,222,128,0.18)',
                color: '#4ade80',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              ✓
            </span>
            <div style={{fontSize: 32, fontWeight: 800, color: '#22d3ee'}}>
              Cara VeckHub
            </div>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 6}}>
            {VECKHUB_WAY.map((item, i) => {
              const p = spring({
                frame: Math.max(0, frame - 90 - i * 32),
                fps,
                config: {damping: 14},
              });
              return (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '16px 18px',
                    borderRadius: 14,
                    background: 'rgba(34,211,238,0.09)',
                    border: '1px solid rgba(34,211,238,0.32)',
                    fontSize: 24,
                    color: '#f8fafc',
                    fontWeight: 600,
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [30, 0])}px)`,
                  }}
                >
                  <span style={{color: '#4ade80', fontWeight: 900}}>✓</span>
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
