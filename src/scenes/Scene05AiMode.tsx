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

export const Scene05AiMode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bubble1 = spring({
    frame: frame - 18,
    fps,
    config: { damping: 12, stiffness: 120 },
  });
  const spark = spring({
    frame: frame - 85,
    fps,
    config: { damping: 10, stiffness: 140 },
  });
  const bubble2 = spring({
    frame: frame - 135,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <GlowBackground primary={COLORS.purple} secondary={COLORS.cyan} />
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
            color: COLORS.purple,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 18,
            padding: '10px 26px',
            borderRadius: 999,
            background: 'rgba(168, 85, 247, 0.16)',
            border: '2px solid rgba(168, 85, 247, 0.5)',
          }}
        >
          ✦ Fitur Andalan Pemula
        </div>

        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 900,
            color: COLORS.textBright,
            textAlign: 'center',
            marginBottom: 52,
            lineHeight: 1.12,
          }}
        >
          Malas Hafal? Pakai{' '}
          <span style={{ color: COLORS.purple }}>Mode AI</span>!
        </h2>

        {/* User chat bubble */}
        <div
          style={{
            alignSelf: 'flex-start',
            transform: `scale(${Math.max(0, bubble1)})`,
            background: 'rgba(15, 23, 42, 0.96)',
            border: '2px solid rgba(34, 211, 238, 0.45)',
            borderRadius: '28px 28px 28px 8px',
            padding: '28px 34px',
            maxWidth: 780,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 21, color: COLORS.cyan, marginBottom: 8 }}>
            Kamu ketik biasa:
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 700, color: COLORS.textBright }}>
            “Cek alamat IP aku dong!”
          </div>
        </div>

        {/* AI translating arrow */}
        <div
          style={{
            margin: '38px 0',
            transform: `scale(${Math.max(0, spark)})`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.purple,
            padding: '14px 28px',
            borderRadius: 999,
            background: 'rgba(168, 85, 247, 0.16)',
            border: '2px solid rgba(168, 85, 247, 0.5)',
          }}
        >
          ✦ AI Menerjemahkan...
        </div>

        {/* Auto command output */}
        <div
          style={{
            alignSelf: 'flex-end',
            transform: `scale(${Math.max(0, bubble2)})`,
            background: 'rgba(8, 16, 36, 0.96)',
            border: '2px solid #4ade80',
            borderRadius: '28px 28px 8px 28px',
            padding: '28px 34px',
            maxWidth: 780,
            boxShadow: '0 0 40px rgba(74, 222, 128, 0.25)',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 21, color: COLORS.green, marginBottom: 8 }}>
            Otomatis dijalankan:
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 42, fontWeight: 900, color: COLORS.green }}>
            ❯ VeckHub ip ✓
          </div>
        </div>

        <div
          style={{
            marginTop: 46,
            opacity: interpolate(frame, [185, 210], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            fontFamily: FONT_MONO,
            fontSize: 24,
            color: COLORS.textDim,
          }}
        >
          Support OpenAI • Gemini • Groq • BYOS
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
