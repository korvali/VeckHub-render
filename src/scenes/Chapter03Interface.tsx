import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TerminalMock } from '../components/TerminalMock';
import { COLORS, FONT_MONO } from '../theme';

const PARTS = [
  { name: 'Utama', desc: 'Kembali ke beranda terminal VeckHub', color: COLORS.cyan },
  { name: 'Article', desc: 'Dokumentasi & panduan lengkap resmi', color: COLORS.blueBright },
  { name: 'Tentang', desc: 'Info privasi, konsep, dan FAQ', color: COLORS.text },
  { name: 'Disclaimer', desc: 'Ketentuan legal & etika penggunaan', color: COLORS.amber },
  { name: 'Add-on', desc: 'Dropdown ekstensi + badge jumlah aktif', color: COLORS.green },
  { name: 'mode AI', desc: 'Pilih OpenAI, Gemini, Groq, atau BYOS', color: COLORS.purple },
  { name: 'Area Output', desc: 'Menampilkan hasil perintah & riwayat', color: COLORS.cyanLight },
  { name: 'Baris Input ❯', desc: 'Tempat mengetik perintah lalu Enter', color: COLORS.green },
];

export const Chapter03Interface: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: '100%', display: 'flex', gap: 48, alignItems: 'center' }}>
      <div style={{ flex: 1.05 }}>
        <TerminalMock
          title="VeckHub"
          inputPreview="Ketik perintah disini..."
          style={{ height: 520 }}
        >
          <div style={{ color: COLORS.textDim, fontSize: 19 }}>
            ● Baru datang kesini? ketik <span style={{ color: COLORS.cyan }}>help</span> untuk lihat tutorial.
          </div>
          <div style={{ marginTop: 28, color: COLORS.cyan, fontSize: 20 }}>
            ╭─ Struktur Utama Layar
          </div>
          <div style={{ marginTop: 10, fontSize: 19 }}>
            │ <span style={{ color: COLORS.green }}>1.</span> Header Navigasi (6 tombol cepat)
          </div>
          <div style={{ fontSize: 19 }}>
            │ <span style={{ color: COLORS.green }}>2.</span> Area Output Scrollable
          </div>
          <div style={{ fontSize: 19 }}>
            │ <span style={{ color: COLORS.green }}>3.</span> Input Prompt <span style={{ color: COLORS.cyan }}>❯</span> + Hint Enter
          </div>
          <div style={{ marginTop: 10, color: COLORS.cyan, fontSize: 20 }}>
            ╰─ Responsive di HP &amp; Desktop
          </div>
        </TerminalMock>
      </div>

      <div style={{ flex: 0.95, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        {PARTS.map((p, idx) => {
          const op = interpolate(frame, [25 + idx * 32, 48 + idx * 32], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={p.name}
              style={{
                opacity: op,
                background: COLORS.bgCard,
                border: `1.5px solid ${p.color}55`,
                borderRadius: 18,
                padding: '20px 22px',
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: p.color, marginBottom: 6 }}>
                {p.name}
              </div>
              <div style={{ fontSize: 19, color: COLORS.textDim, lineHeight: 1.35 }}>
                {p.desc}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
