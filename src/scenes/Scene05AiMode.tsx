import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';

const PROVIDERS = [
  {name: 'OpenAI', model: 'Default: gpt-4o-mini', color: THEME.green},
  {name: 'Gemini', model: 'Default: gemini-2.5-flash', color: THEME.sky},
  {name: 'Groq', model: 'Default: llama-3.3-70b-versatile', color: THEME.orange},
  {name: 'BYOS (Server Sendiri)', model: 'Endpoint POST JSON kustom', color: THEME.cyan},
];

export const Scene05AiMode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const personaSpring = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: {damping: 14, stiffness: 120},
  });

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.purple} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'stretch',
          padding: '115px 60px 305px',
          gap: 28,
        }}
      >
        <div style={{textAlign: 'center', marginBottom: 8}}>
          <div
            style={{
              display: 'inline-block',
              fontFamily: THEME.fontMono,
              fontSize: 26,
              fontWeight: 700,
              color: THEME.purple,
              background: 'rgba(168, 85, 247, 0.14)',
              border: '1.5px solid rgba(168, 85, 247, 0.45)',
              padding: '8px 22px',
              borderRadius: 999,
              marginBottom: 16,
            }}
          >
            ✦ mode AI
          </div>
          <div
            style={{
              fontFamily: THEME.fontSans,
              fontSize: 60,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Terjemahkan Bahasa Biasa
            <br />
            Jadi <span style={{color: THEME.purple}}>Eksekusi Tools</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {PROVIDERS.map((p, idx) => {
            const s = spring({
              frame: Math.max(0, frame - (14 + idx * 14)),
              fps,
              config: {damping: 13, stiffness: 120},
            });
            return (
              <div
                key={p.name}
                style={{
                  transform: `translateY(${(1 - s) * 28}px)`,
                  opacity: s,
                  background: `linear-gradient(145deg, ${THEME.bgPanel}, ${THEME.bgPanelDeep})`,
                  border: `2px solid ${p.color}55`,
                  borderRadius: 22,
                  padding: '24px 30px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: THEME.fontSans,
                      fontSize: 36,
                      fontWeight: 800,
                      color: p.color,
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontFamily: THEME.fontMono,
                      fontSize: 24,
                      color: THEME.dim,
                      marginTop: 6,
                    }}
                  >
                    {p.model}
                  </div>
                </div>
                <div style={{fontSize: 34, color: p.color}}>→</div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            opacity: personaSpring,
            transform: `scale(${0.92 + personaSpring * 0.08})`,
            background: 'rgba(34, 211, 238, 0.08)',
            border: '2px dashed rgba(34, 211, 238, 0.5)',
            borderRadius: 22,
            padding: '24px 28px',
          }}
        >
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 25,
              fontWeight: 700,
              color: THEME.cyan,
              marginBottom: 8,
            }}
          >
            + Kepribadian AI Kustom & Custom Model
          </div>
          <div
            style={{
              fontFamily: THEME.fontSans,
              fontSize: 25,
              color: THEME.white,
              lineHeight: 1.4,
            }}
          >
            Bebas atur gaya bicara AI dan nama model. API Key disimpan 100% lokal di browser.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
