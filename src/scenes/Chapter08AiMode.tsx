import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO } from '../theme';

const PROVIDERS = [
  { name: 'OpenAI', model: 'gpt-4o-mini', color: COLORS.green },
  { name: 'Gemini', model: 'gemini-2.5-flash', color: '#38bdf8' },
  { name: 'Groq', model: 'llama-3.3-70b-versatile', color: COLORS.orange },
  { name: 'BYOS', model: 'POST JSON endpoint sendiri', color: COLORS.cyan },
];

export const Chapter08AiMode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ width: '100%', display: 'flex', gap: 50, alignItems: 'center' }}>
      {/* Left: provider grid */}
      <div style={{ flex: 1.05 }}>
        <div
          style={{
            display: 'inline-block',
            fontFamily: FONT_MONO,
            fontSize: 18,
            color: COLORS.purple,
            padding: '6px 16px',
            borderRadius: 999,
            background: 'rgba(168,85,247,0.16)',
            border: '1px solid rgba(168,85,247,0.45)',
            marginBottom: 16,
          }}
        >
          Bring Your Own Key (BYOK)
        </div>
        <h2 style={{ fontSize: 54, fontWeight: 900, color: COLORS.textBright, marginBottom: 28 }}>
          Mode AI &amp; <span style={{ color: COLORS.purple }}>Persona Kustom</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {PROVIDERS.map((p, idx) => {
            const pop = spring({
              frame: frame - (20 + idx * 35),
              fps,
              config: { damping: 13, stiffness: 120 },
            });
            return (
              <div
                key={p.name}
                style={{
                  transform: `scale(${Math.max(0, pop)})`,
                  background: COLORS.bgCard,
                  border: `2px solid ${p.color}66`,
                  borderRadius: 22,
                  padding: '28px 26px',
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 900, color: p.color, marginBottom: 8 }}>
                  {p.name}
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 19, color: COLORS.textDim }}>
                  Default: {p.model}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 24,
            fontSize: 21,
            color: COLORS.green,
            fontFamily: FONT_MONO,
          }}
        >
          ✓ Nama model bebas diubah • API Key 100% lokal di browser
        </div>
      </div>

      {/* Right: Custom Persona mockup */}
      <div
        style={{
          flex: 0.9,
          background: COLORS.bgCard,
          border: '2px solid rgba(168,85,247,0.45)',
          borderRadius: 26,
          padding: '32px 34px',
          opacity: interpolate(frame, [130, 165], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.cyan, marginBottom: 18, fontFamily: FONT_MONO }}>
          + Kepribadian AI Kustom (Opsional)
        </div>
        <div
          style={{
            background: '#02040a',
            border: '1.5px dashed rgba(34,211,238,0.45)',
            borderRadius: 16,
            padding: '22px 24px',
            fontSize: 22,
            lineHeight: 1.5,
            color: COLORS.text,
            fontStyle: 'italic',
            marginBottom: 24,
          }}
        >
          “Bicaralah seperti hacker cyberpunk yang santai, pakai bahasa gaul Indonesia...”
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 20px',
            borderRadius: 14,
            background: 'rgba(168,85,247,0.16)',
            border: '1px solid rgba(168,85,247,0.45)',
            fontFamily: FONT_MONO,
            fontSize: 19,
            color: COLORS.textBright,
          }}
        >
          <span>Status: Siap menerjemahkan perintah</span>
          <span style={{ color: COLORS.purple, fontWeight: 800 }}>AKTIF</span>
        </div>
      </div>
    </div>
  );
};
