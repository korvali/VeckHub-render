import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VeckHubLogo } from '../components/VeckHubLogo';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

const CARDS = [
  { title: 'Ringan & Cepat', desc: 'Minim beban grafis, langsung responsif di HP maupun laptop.', color: COLORS.cyan },
  { title: 'Bebas Distraksi', desc: 'Fokus murni ke perintah dan hasil tanpa popup iklan.', color: COLORS.green },
  { title: 'All-in-One Web', desc: 'Berbagai macam tools untuk semua kalangan dalam 1 aplikasi.', color: COLORS.amber },
  { title: 'Dukungan PWA', desc: 'Dilengkapi manifest.json & sw.js — bisa dipasang seperti aplikasi native.', color: COLORS.purple },
];

export const Chapter02Definition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 110 } });

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 44 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, maxWidth: 1480 }}>
        <div style={{ transform: `scale(${Math.max(0, logoPop)})` }}>
          <VeckHubLogo size={175} />
        </div>
        <div>
          <h2 style={{ fontFamily: FONT_SANS, fontSize: 58, fontWeight: 900, color: COLORS.textBright, marginBottom: 14 }}>
            Apa Itu <span style={{ color: COLORS.cyan }}>VeckHub</span>?
          </h2>
          <p style={{ fontSize: 30, color: COLORS.text, lineHeight: 1.45 }}>
            Terminal platform yang menyediakan berbagai macam tools untuk semua kalangan di dalam{' '}
            <strong style={{ color: COLORS.green }}>1 aplikasi web</strong> (
            <span style={{ fontFamily: FONT_MONO, color: COLORS.cyan }}>www.veckhub.cc</span>).
          </p>
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: 1560, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
        {CARDS.map((c, idx) => {
          const op = interpolate(frame, [45 + idx * 42, 72 + idx * 42], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = interpolate(frame, [45 + idx * 42, 72 + idx * 42], [28, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={c.title}
              style={{
                opacity: op,
                transform: `translateY(${y}px)`,
                background: COLORS.bgCard,
                border: `1.5px solid ${c.color}55`,
                borderLeft: `8px solid ${c.color}`,
                borderRadius: 22,
                padding: '28px 32px',
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 800, color: c.color, marginBottom: 8 }}>
                {c.title}
              </div>
              <div style={{ fontSize: 23, color: COLORS.textDim, lineHeight: 1.4 }}>
                {c.desc}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
