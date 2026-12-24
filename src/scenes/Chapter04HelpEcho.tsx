import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TerminalMock } from '../components/TerminalMock';
import { COLORS, FONT_MONO } from '../theme';

export const Chapter04HelpEcho: React.FC = () => {
  const frame = useCurrentFrame();

  const showStep1 = frame >= 30;
  const showStep2 = frame >= 240;
  const showStep3 = frame >= 480;

  return (
    <div style={{ width: '100%', display: 'flex', gap: 48, alignItems: 'center' }}>
      <div style={{ flex: 0.85, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {[
          {
            cmd: 'help',
            desc: 'Memutar tutorial interaktif otomatis langkah demi langkah.',
            color: COLORS.cyan,
            active: showStep1 && !showStep2,
          },
          {
            cmd: 'echo Halo VeckHub!',
            desc: 'Contoh perintah valid — mengulang teks yang kamu tulis.',
            color: COLORS.green,
            active: showStep2 && !showStep3,
          },
          {
            cmd: 'halo dunia',
            desc: 'Contoh perintah invalid — VeckHub menampilkan pesan error jelas.',
            color: COLORS.rose,
            active: showStep3,
          },
        ].map((item) => (
          <div
            key={item.cmd}
            style={{
              padding: '24px 26px',
              borderRadius: 20,
              background: COLORS.bgCard,
              border: `2px solid ${item.active ? item.color : `${item.color}44`}`,
              boxShadow: item.active ? `0 0 32px ${item.color}33` : 'none',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 800, color: item.color, marginBottom: 8 }}>
              ❯ {item.cmd}
            </div>
            <div style={{ fontSize: 22, color: COLORS.textDim, lineHeight: 1.35 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1.15 }}>
        <TerminalMock
          title="Demo: help & echo"
          inputPreview={showStep3 ? 'halo dunia' : showStep2 ? 'echo Halo VeckHub!' : 'help'}
          style={{ height: 560 }}
        >
          {showStep1 && (
            <div style={{ marginBottom: 18 }}>
              <div style={{ color: COLORS.cyanLight }}>❯ help</div>
              <div style={{ color: COLORS.cyan }}>╭─ VeckHub — Tutorial</div>
              <div style={{ color: COLORS.textDim }}>│ Halo! Selamat datang di VeckHub.</div>
              <div style={{ color: COLORS.textDim }}>│ 1. Ketik perintah  2. Tekan Enter  3. Lihat hasil</div>
            </div>
          )}

          {showStep2 && (
            <div
              style={{
                marginBottom: 18,
                opacity: interpolate(frame, [240, 265], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div style={{ color: COLORS.cyanLight }}>❯ echo Halo VeckHub!</div>
              <div style={{ color: COLORS.textBright }}>Halo VeckHub!</div>
              <div style={{ color: COLORS.green }}>✓ Berhasil! Perintah valid langsung menampilkan hasil.</div>
            </div>
          )}

          {showStep3 && (
            <div
              style={{
                opacity: interpolate(frame, [480, 505], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div style={{ color: COLORS.cyanLight }}>❯ halo dunia</div>
              <div style={{ color: COLORS.rose }}>✕ Tidak dapat menemukan perintah halo dunia</div>
              <div style={{ color: COLORS.amber }}>⚠ Pastikan perintah ada di daftar &quot;perintah&quot;.</div>
            </div>
          )}
        </TerminalMock>
      </div>
    </div>
  );
};
