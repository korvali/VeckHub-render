import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { COLORS, FONT_MONO, FONT_SANS } from '../data/script';

const PROVIDERS = [
  {
    name: 'OpenAI',
    model: 'gpt-4o-mini',
    color: COLORS.green,
  },
  {
    name: 'Gemini',
    model: 'gemini-2.5-flash',
    color: '#38bdf8',
  },
  {
    name: 'Groq',
    model: 'llama-3.3-70b-versatile',
    color: '#f97316',
  },
  {
    name: 'BYOS',
    model: 'Server Sendiri (POST JSON)',
    color: COLORS.cyan,
  },
];

export const Scene06AiMode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const personaOp = interpolate(frame, [210, 240], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Background accentColor={COLORS.purple} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 64px 230px 64px',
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
            padding: '8px 22px',
            borderRadius: 999,
            background: 'rgba(168, 85, 247, 0.14)',
            border: '1.5px solid rgba(168, 85, 247, 0.4)',
          }}
        >
          Mode AI (BYOK)
        </div>

        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 62,
            fontWeight: 800,
            color: COLORS.textBright,
            textAlign: 'center',
            marginBottom: 18,
            lineHeight: 1.15,
          }}
        >
          Nggak Hafal Perintah?{' '}
          <span style={{ color: COLORS.purple }}>Suruh AI Aja!</span>
        </h2>

        <p
          style={{
            fontFamily: FONT_SANS,
            fontSize: 28,
            color: COLORS.textDim,
            textAlign: 'center',
            marginBottom: 42,
            maxWidth: 860,
          }}
        >
          API Key &amp; model disimpan 100% lokal di browser kamu
        </p>

        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
          }}
        >
          {PROVIDERS.map((p, idx) => {
            const pop = spring({
              frame: frame - (20 + idx * 28),
              fps,
              config: { damping: 13, stiffness: 120 },
            });
            return (
              <div
                key={p.name}
                style={{
                  transform: `scale(${Math.max(0, pop)})`,
                  background:
                    'linear-gradient(145deg, rgba(11, 19, 41, 0.94), rgba(6, 13, 31, 0.94))',
                  border: `2px solid ${p.color}66`,
                  borderRadius: 24,
                  padding: '32px 26px',
                  boxShadow: `0 12px 32px rgba(0, 0, 0, 0.45)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 38,
                    fontWeight: 800,
                    color: p.color,
                    marginBottom: 10,
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 21,
                    color: COLORS.textDim,
                    lineHeight: 1.35,
                  }}
                >
                  {p.model}
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom AI Persona card */}
        <div
          style={{
            width: '100%',
            marginTop: 32,
            opacity: personaOp,
            padding: '26px 30px',
            borderRadius: 22,
            background: 'rgba(34, 211, 238, 0.08)',
            border: '2px dashed rgba(34, 211, 238, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 24,
              color: COLORS.cyan,
              fontWeight: 700,
            }}
          >
            + Kepribadian AI Kustom (Opsional)
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 26,
              color: COLORS.text,
              lineHeight: 1.4,
            }}
          >
            Atur gaya bicara AI sesuai seleramu — santai, formal, atau ala
            cyberpunk!
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
