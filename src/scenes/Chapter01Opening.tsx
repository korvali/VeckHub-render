import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VeckHubLogo } from '../components/VeckHubLogo';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

const ROADMAP = [
  'Definisi & PWA',
  'Antarmuka & Menu',
  'Perintah help & echo',
  'Daftar Tools & Share',
  'Riwayat & Memori FIFO',
  'Easter Egg --hujan',
  'Mode AI (BYOK)',
  'Add-on & Article',
  'Privasi & Disclaimer',
];

export const Chapter01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 100 } });

  return (
    <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 72, padding: '0 24px' }}>
      {/* Left hero */}
      <div style={{ flex: 1.05 }}>
        <div
          style={{
            display: 'inline-block',
            fontFamily: FONT_MONO,
            fontSize: 20,
            color: COLORS.amber,
            padding: '8px 20px',
            borderRadius: 999,
            background: 'rgba(251,191,36,0.12)',
            border: '1.5px solid rgba(251,191,36,0.4)',
            marginBottom: 28,
          }}
        >
          Tutorial Lengkap • 10 Chapter • Full HD 16:9
        </div>

        <h1
          style={{
            fontFamily: FONT_SANS,
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.08,
            color: COLORS.textBright,
            marginBottom: 24,
          }}
        >
          Panduan Lengkap{' '}
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blueBright})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VeckHub
          </span>
        </h1>

        <p style={{ fontSize: 28, color: COLORS.textDim, lineHeight: 1.45, marginBottom: 38, maxWidth: 740 }}>
          Dari nol sampai mahir: berhenti gonta-ganti puluhan tab browser, cukup satu terminal web
          yang gratis, tanpa login, dan 100% lokal.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ transform: `scale(${Math.max(0, logoPop)})` }}>
            <VeckHubLogo size={108} />
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 24, color: COLORS.cyan }}>
            www.veckhub.cc
            <div style={{ fontSize: 18, color: COLORS.green, marginTop: 6 }}>
              ✓ Gratis • Tanpa Login • Privasi Lokal
            </div>
          </div>
        </div>
      </div>

      {/* Right roadmap grid */}
      <div
        style={{
          flex: 0.95,
          background: COLORS.bgCard,
          border: '1.5px solid rgba(34,211,238,0.28)',
          borderRadius: 28,
          padding: '32px 34px',
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: COLORS.cyan,
            marginBottom: 22,
          }}
        >
          &gt;_ Materi yang Akan Dibahas:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {ROADMAP.map((item, i) => {
            const op = interpolate(frame, [40 + i * 24, 64 + i * 24], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={item}
                style={{
                  opacity: op,
                  padding: '14px 16px',
                  borderRadius: 14,
                  background: 'rgba(2,4,10,0.65)',
                  border: '1px solid rgba(34,211,238,0.2)',
                  fontSize: 20,
                  color: COLORS.textBright,
                  fontWeight: 600,
                }}
              >
                <span style={{ fontFamily: FONT_MONO, color: COLORS.cyan, marginRight: 8 }}>
                  0{i + 2}
                </span>
                {item}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
