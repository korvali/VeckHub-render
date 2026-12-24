import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GlowBackground } from '../components/GlowBackground';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

const COMMANDS = [
  {
    cmd: 'help',
    desc: 'Lihat tutorial interaktif buat pemula',
    color: COLORS.green,
    delay: 14,
  },
  {
    cmd: 'perintah',
    desc: 'Tampilkan semua daftar tools yang ada',
    color: COLORS.cyan,
    delay: 75,
  },
  {
    cmd: 'clear',
    desc: 'Bersihkan layar kalau sudah penuh',
    color: COLORS.amber,
    delay: 140,
  },
];

export const Scene04Commands: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tipOp = interpolate(frame, [205, 232], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <GlowBackground primary={COLORS.green} secondary={COLORS.amber} />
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
            color: COLORS.green,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Wajib Tahu Pertama Kali
        </div>
        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 900,
            color: COLORS.textBright,
            textAlign: 'center',
            marginBottom: 46,
            lineHeight: 1.12,
          }}
        >
          Hafal <span style={{ color: COLORS.amber }}>3 Kata</span> Ini Aja!
        </h2>

        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          {COMMANDS.map((item) => {
            const pop = spring({
              frame: frame - item.delay,
              fps,
              config: { damping: 12, stiffness: 130 },
            });
            const x = interpolate(pop, [0, 1], [-80, 0]);
            return (
              <div
                key={item.cmd}
                style={{
                  opacity: Math.min(1, Math.max(0, pop)),
                  transform: `translateX(${x}px)`,
                  background: 'rgba(8, 16, 36, 0.94)',
                  border: `2px solid ${item.color}88`,
                  borderLeft: `10px solid ${item.color}`,
                  borderRadius: 26,
                  padding: '32px 34px',
                  boxShadow: `0 16px 40px rgba(0,0,0,0.55)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 48,
                    fontWeight: 900,
                    color: item.color,
                    marginBottom: 10,
                  }}
                >
                  ❯ {item.cmd}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 30,
                    color: COLORS.textBright,
                    fontWeight: 600,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bonus shortcut badge */}
        <div
          style={{
            marginTop: 40,
            opacity: tipOp,
            padding: '18px 32px',
            borderRadius: 18,
            background: 'rgba(34, 211, 238, 0.12)',
            border: '2px dashed rgba(34, 211, 238, 0.5)',
            fontFamily: FONT_MONO,
            fontSize: 28,
            color: COLORS.cyanLight,
          }}
        >
          Tips: ketik <strong style={{ color: COLORS.cyan }}>v ip</strong> ={' '}
          <strong style={{ color: COLORS.green }}>VeckHub ip</strong>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
