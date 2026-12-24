import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TerminalMock } from '../components/TerminalMock';
import { COLORS, FONT_MONO } from '../theme';

const FORMATS = [
  { label: 'Daftar Tools', code: 'perintah', desc: 'Tampilkan seluruh perintah dari command.json', color: COLORS.cyan },
  { label: 'Jalankan Tool', code: 'VeckHub <tool>', desc: 'Contoh: VeckHub ip', color: COLORS.green },
  { label: 'Format 3 Bagian', code: 'VeckHub <tool> <payload>', desc: 'Langsung kirim data input ke tool', color: COLORS.amber },
  { label: 'Singkatan Cepat', code: 'v <tool>', desc: 'Huruf "v" otomatis diubah jadi "VeckHub"', color: COLORS.purple },
];

export const Chapter05Commands: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: '100%', display: 'flex', gap: 48, alignItems: 'center' }}>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        {FORMATS.map((f, idx) => {
          const op = interpolate(frame, [20 + idx * 45, 45 + idx * 45], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={f.label}
              style={{
                opacity: op,
                background: COLORS.bgCard,
                border: `1.5px solid ${f.color}66`,
                borderRadius: 22,
                padding: '26px 28px',
              }}
            >
              <div style={{ fontSize: 18, color: f.color, fontWeight: 700, textTransform: 'uppercase', marginBottom: 10 }}>
                {f.label}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, color: COLORS.textBright, marginBottom: 10 }}>
                {f.code}
              </div>
              <div style={{ fontSize: 20, color: COLORS.textDim, lineHeight: 1.35 }}>
                {f.desc}
              </div>
            </div>
          );
        })}

        {/* Bonus Auto-complete & Share card */}
        <div
          style={{
            gridColumn: '1 / span 2',
            background: 'rgba(34,211,238,0.08)',
            border: '1.5px dashed rgba(34,211,238,0.45)',
            borderRadius: 20,
            padding: '22px 26px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
            opacity: interpolate(frame, [240, 270], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: COLORS.cyan }}>
              Auto-Complete &amp; Tombol Share
            </div>
            <div style={{ fontSize: 20, color: COLORS.textDim, marginTop: 4 }}>
              Ketik 2 huruf (&quot;ve&quot;) otomatis jadi &quot;VeckHub &quot; • Bagikan link langsung ke perintah!
            </div>
          </div>
        </div>
      </div>

      <div style={{ flex: 0.95 }}>
        <TerminalMock
          title="Perintah & Share Link"
          inputPreview="v ip"
          style={{ height: 520 }}
        >
          <div style={{ color: COLORS.cyanLight }}>❯ perintah</div>
          <div style={{ color: COLORS.cyan }}>╭─ VeckHub — Commands</div>
          <div>│ <span style={{ color: COLORS.cyan }}>perintah</span> → Daftar tools</div>
          <div>│ <span style={{ color: COLORS.cyan }}>help</span>     → Tutorial pemula</div>
          <div>│ <span style={{ color: COLORS.cyan }}>clear</span>    → Bersihkan layar</div>
          <div>│ <span style={{ color: COLORS.cyan }}>echo</span>     → Tampilkan teks</div>
          <div style={{ marginTop: 22, color: COLORS.cyanLight }}>❯ v ip</div>
          <div style={{ color: COLORS.green }}>
            VeckHub ip berhasil dijalankan ✓{' '}
            <span
              style={{
                background: '#1f242c',
                color: '#58a6ff',
                border: '1px solid #30363d',
                padding: '2px 10px',
                borderRadius: 6,
                fontSize: 15,
                marginLeft: 6,
              }}
            >
              Share
            </span>
          </div>
          <div style={{ marginTop: 10, fontSize: 16, color: COLORS.textDim }}>
            URL: veckhub.cc/jalankan?perintah=ip
          </div>
        </TerminalMock>
      </div>
    </div>
  );
};
