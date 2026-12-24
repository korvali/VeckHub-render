import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_MONO } from '../theme';

const KEYS = [
  { key: '↑ / ↓', title: 'Riwayat Perintah', desc: 'Navigasi ulang perintah yang tersimpan di localStorage.' },
  { key: 'ESC', title: 'Batalkan Ketikan', desc: 'Langsung kosongkan baris input & reset posisi riwayat.' },
  { key: 'clear', title: 'Bersihkan Layar', desc: 'Hapus seluruh log di layar sekaligus riwayat tersimpan.' },
];

export const Chapter06History: React.FC = () => {
  const frame = useCurrentFrame();

  const slots = Array.from({ length: 10 }, (_, i) => i + 1);
  const retiring = frame >= 240;

  return (
    <div style={{ width: '100%', display: 'flex', gap: 52, alignItems: 'center' }}>
      {/* Left: keyboard shortcuts */}
      <div style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <h2 style={{ fontSize: 52, fontWeight: 900, color: COLORS.textBright, marginBottom: 8 }}>
          Navigasi Cepat &amp; <span style={{ color: COLORS.amber }}>Memori FIFO</span>
        </h2>

        {KEYS.map((item, idx) => (
          <div
            key={item.key}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              background: COLORS.bgCard,
              border: '1.5px solid rgba(34,211,238,0.28)',
              borderRadius: 20,
              padding: '22px 26px',
              opacity: interpolate(frame, [20 + idx * 35, 45 + idx * 35], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 28,
                fontWeight: 900,
                color: COLORS.bgDeep,
                background: COLORS.cyan,
                padding: '12px 20px',
                borderRadius: 12,
                minWidth: 112,
                textAlign: 'center',
              }}
            >
              {item.key}
            </span>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.textBright }}>
                {item.title}
              </div>
              <div style={{ fontSize: 20, color: COLORS.textDim, marginTop: 4 }}>
                {item.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Right: FIFO 10-slot visualizer + Toast */}
      <div
        style={{
          flex: 1,
          background: COLORS.bgCard,
          border: '1.5px solid rgba(251,191,36,0.4)',
          borderRadius: 26,
          padding: '32px 34px',
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: COLORS.amber, marginBottom: 18 }}>
          Antrean Memori FIFO (Maksimal 10 Perintah)
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginBottom: 28 }}>
          {slots.map((n) => {
            const isOldest = n === 1 && retiring;
            return (
              <div
                key={n}
                style={{
                  padding: '22px 10px',
                  borderRadius: 14,
                  textAlign: 'center',
                  fontFamily: FONT_MONO,
                  fontSize: 24,
                  fontWeight: 800,
                  background: isOldest ? 'rgba(244,63,94,0.2)' : 'rgba(34,211,238,0.12)',
                  border: `2px solid ${isOldest ? COLORS.rose : COLORS.cyan}`,
                  color: isOldest ? COLORS.rose : COLORS.cyanLight,
                  opacity: isOldest ? 0.55 : 1,
                }}
              >
                #{n}
              </div>
            );
          })}
        </div>

        {/* Toast preview */}
        <div
          style={{
            opacity: retiring ? 1 : 0.35,
            background: 'rgba(11,19,41,0.96)',
            border: '1px solid rgba(251,191,36,0.4)',
            borderLeft: `6px solid ${COLORS.amber}`,
            borderRadius: 14,
            padding: '18px 22px',
            fontFamily: FONT_MONO,
            fontSize: 19,
            color: COLORS.textBright,
          }}
        >
          ⚠ Memori penuh — perintah lama dihapus: <strong style={{ color: COLORS.amber }}>echo lama</strong>
        </div>

        <div style={{ marginTop: 20, fontSize: 20, color: COLORS.textDim, fontFamily: FONT_MONO }}>
          // Sesi dipulihkan otomatis dengan tombol{' '}
          <span style={{ color: COLORS.cyan, textDecoration: 'underline' }}>coba perintah ini kembali</span>
        </div>
      </div>
    </div>
  );
};
