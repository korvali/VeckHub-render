import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TerminalMock } from '../components/TerminalMock';
import { COLORS, FONT_MONO } from '../theme';

const RAIN_CMDS = [
  { cmd: 'VeckHub --hujan', desc: 'Mulai efek hujan neon cyan (1.0x)' },
  { cmd: 'VeckHub --hujan +2', desc: 'Percepat hujan menjadi 2.0x' },
  { cmd: 'VeckHub --hujan -0.5', desc: 'Perlambat kecepatan hujan' },
  { cmd: 'VeckHub --hujan stop', desc: 'Hentikan hujan (bisa juga angka 0)' },
  { cmd: 'devtools', desc: 'Muat inspeksi Eruda langsung di layar HP' },
];

export const Chapter07EasterEgg: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: '100%', display: 'flex', gap: 50, alignItems: 'center' }}>
      <div style={{ flex: 0.95 }}>
        <h2 style={{ fontSize: 54, fontWeight: 900, color: COLORS.textBright, marginBottom: 24 }}>
          Easter Egg <span style={{ color: COLORS.cyan }}>--hujan</span> &amp; DevTools
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {RAIN_CMDS.map((r, i) => (
            <div
              key={r.cmd}
              style={{
                opacity: interpolate(frame, [18 + i * 38, 40 + i * 38], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                background: COLORS.bgCard,
                border: '1.5px solid rgba(34,211,238,0.28)',
                borderRadius: 16,
                padding: '18px 24px',
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 25, fontWeight: 800, color: COLORS.cyan }}>
                ❯ {r.cmd}
              </div>
              <div style={{ fontSize: 20, color: COLORS.textDim, marginTop: 4 }}>
                {r.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <TerminalMock
          title="VeckHub — Hujan"
          inputPreview="VeckHub --hujan +2"
          style={{ height: 520, borderColor: COLORS.cyan }}
        >
          <div style={{ color: COLORS.cyanLight }}>❯ VeckHub --hujan</div>
          <div style={{ color: COLORS.cyan }}>╭─ VeckHub — Hujan</div>
          <div>│ ● <span style={{ color: COLORS.textBright }}>Hujan turun di terminal</span> — kecepatan normal (1.0x)</div>
          <div style={{ marginTop: 22, color: COLORS.cyanLight }}>❯ VeckHub --hujan +2</div>
          <div>│ ● <span style={{ color: COLORS.textBright }}>Hujan turun di terminal</span> — <span style={{ color: COLORS.green }}>kecepatan 2x</span></div>
          <div style={{ marginTop: 22, color: COLORS.cyanLight }}>❯ VeckHub --hujan stop</div>
          <div style={{ color: COLORS.textDim }}>● Hujan berhenti.</div>
          <div style={{ marginTop: 28, color: COLORS.amber }}>
            Tip Developer: ketik <strong>devtools</strong> untuk memuat Eruda secara instan!
          </div>
        </TerminalMock>
      </div>
    </div>
  );
};
