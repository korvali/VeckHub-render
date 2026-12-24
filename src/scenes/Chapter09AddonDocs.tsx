import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_MONO } from '../theme';

const ARTICLES = [
  'Mengenal Article dan susunan isinya',
  'Mengenal mode AI',
  'Kenapa bentuknya terminal?',
  'Kenapa VeckHub bisa gratis?',
  'Alasan VeckHub gak minta login',
  'Tips untuk kamu yang gak paham dunia IT',
];

export const Chapter09AddonDocs: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: '100%', display: 'flex', gap: 50, alignItems: 'center' }}>
      {/* Left: Add-on Dropdown Mockup */}
      <div
        style={{
          flex: 0.85,
          background: COLORS.bgCard,
          border: '2px solid rgba(74,222,128,0.45)',
          borderRadius: 26,
          padding: '30px 32px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 22,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 900, color: COLORS.green }}>
            Add-on Dropdown
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 900,
              color: COLORS.bgDeep,
              background: COLORS.green,
              padding: '4px 14px',
              borderRadius: 999,
            }}
          >
            2 Aktif
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ padding: '18px 20px', borderRadius: 14, background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.4)' }}>
            <div style={{ fontFamily: FONT_MONO, color: COLORS.green, fontWeight: 700, fontSize: 21 }}>● Ekstensi Aktif</div>
            <div style={{ fontSize: 18, color: COLORS.textDim, marginTop: 4 }}>Aktifkan atau matikan kapan saja langsung dari header.</div>
          </div>
          <div style={{ padding: '18px 20px', borderRadius: 14, background: 'rgba(2,4,10,0.65)', border: '1px solid rgba(34,211,238,0.2)' }}>
            <div style={{ fontFamily: FONT_MONO, color: COLORS.cyan, fontWeight: 700, fontSize: 21 }}>Badge Penghitung Live</div>
            <div style={{ fontSize: 18, color: COLORS.textDim, marginTop: 4 }}>Angka hijau menunjukkan total add-on yang sedang jalan.</div>
          </div>
          <div style={{ padding: '16px 20px', borderRadius: 12, textAlign: 'center', background: 'rgba(251,113,133,0.14)', border: '1px solid rgba(251,113,133,0.45)', color: COLORS.rose, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 20 }}>
            Matikan Semua Add-on (1 Klik)
          </div>
        </div>
      </div>

      {/* Right: 6 Official Articles */}
      <div style={{ flex: 1.15 }}>
        <h2 style={{ fontSize: 48, fontWeight: 900, color: COLORS.textBright, marginBottom: 24 }}>
          6 Dokumentasi Resmi di <span style={{ color: COLORS.blueBright }}>Article</span>
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {ARTICLES.map((title, idx) => (
            <div
              key={title}
              style={{
                opacity: interpolate(frame, [28 + idx * 32, 50 + idx * 32], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                padding: '18px 24px',
                borderRadius: 16,
                background: COLORS.bgCard,
                border: '1px solid rgba(59,130,246,0.35)',
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: COLORS.green,
                fontWeight: 700,
              }}
            >
              {idx + 1}. {title} ↗
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
