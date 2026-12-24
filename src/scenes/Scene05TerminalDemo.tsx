import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Background } from '../components/Background';
import { TerminalFrame } from '../components/TerminalFrame';
import { COLORS, FONT_MONO, FONT_SANS } from '../data/script';

const TYPING_LINES = [
  { cmd: 'help', out: 'Tutorial interaktif langkah demi langkah', color: COLORS.green, start: 18 },
  { cmd: 'perintah', out: 'Menampilkan semua tools yang tersedia', color: COLORS.cyan, start: 110 },
  { cmd: 'v ip', out: 'Singkatan "v" = "VeckHub" (lebih cepat!)', color: COLORS.amber, start: 205 },
  { cmd: 'VeckHub --hujan', out: 'Easter egg: hujan neon turun di terminal!', color: COLORS.cyan, start: 300 },
];

export const Scene05TerminalDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const showRain = frame >= 315;

  return (
    <AbsoluteFill>
      <Background accentColor={COLORS.cyan} showRain={showRain} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 60px 230px 60px',
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            color: COLORS.cyan,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Demo Interaktif
        </div>
        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 60,
            fontWeight: 800,
            color: COLORS.textBright,
            textAlign: 'center',
            marginBottom: 40,
            lineHeight: 1.15,
          }}
        >
          Cepat, Ringan &amp;{' '}
          <span style={{ color: COLORS.cyan }}>Ramah Pemula</span>
        </h2>

        <TerminalFrame title="VeckHub Terminal">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {TYPING_LINES.map((row) => {
              if (frame < row.start) return null;
              const localFrame = frame - row.start;
              const chars = Math.min(
                row.cmd.length,
                Math.floor(localFrame * 0.65)
              );
              const typedCmd = row.cmd.slice(0, chars);
              const showOut = chars >= row.cmd.length;
              const outOp = interpolate(
                localFrame,
                [row.cmd.length / 0.65, row.cmd.length / 0.65 + 14],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              return (
                <div
                  key={row.cmd}
                  style={{
                    fontFamily: FONT_MONO,
                    background: 'rgba(2, 4, 10, 0.5)',
                    padding: '18px 22px',
                    borderRadius: 14,
                    border: '1px solid rgba(34, 211, 238, 0.16)',
                  }}
                >
                  <div style={{ fontSize: 32, color: COLORS.cyanLight }}>
                    <span style={{ color: COLORS.cyan, marginRight: 12 }}>
                      &#x276F;
                    </span>
                    {typedCmd}
                    {!showOut && (
                      <span
                        style={{
                          display: 'inline-block',
                          width: 14,
                          height: 30,
                          background: COLORS.cyan,
                          marginLeft: 4,
                          verticalAlign: 'middle',
                        }}
                      />
                    )}
                  </div>
                  {showOut && (
                    <div
                      style={{
                        opacity: outOp,
                        fontSize: 25,
                        color: row.color,
                        marginTop: 10,
                      }}
                    >
                      &#x21B3; {row.out}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 28,
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 20,
              color: COLORS.textDim,
              fontFamily: FONT_MONO,
            }}
          >
            <span>&#x2191;&#x2193; Riwayat Perintah</span>
            <span>ESC Batal Ketik</span>
          </div>
        </TerminalFrame>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
