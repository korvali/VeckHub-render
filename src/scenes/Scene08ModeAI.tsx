import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const PROVIDERS = [
  {name: 'OpenAI', model: 'gpt-4o-mini', color: '#4ade80', note: 'Bisa custom model'},
  {name: 'Gemini', model: 'gemini-2.5-flash', color: '#38bdf8', note: 'Bisa custom model'},
  {name: 'Groq', model: 'llama-3.3-70b-versatile', color: '#f97316', note: 'Bisa custom model'},
  {name: 'BYOS', model: 'POST JSON Endpoint', color: '#22d3ee', note: 'Server sendiri'},
];

export const Scene08ModeAI: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const personaIn = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: {damping: 14},
  });

  return (
    <AbsoluteFill
      style={{
        padding: '105px 96px 175px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
      }}
    >
      <div style={{textAlign: 'center'}}>
        <div
          style={{
            display: 'inline-block',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 18,
            color: '#a855f7',
            background: 'rgba(168,85,247,0.14)',
            border: '1px solid rgba(168,85,247,0.4)',
            borderRadius: 999,
            padding: '6px 18px',
            marginBottom: 12,
            fontWeight: 700,
          }}
        >
          ✦ MODE AI TERINTEGRASI
        </div>
        <h2 style={{fontSize: 60, fontWeight: 900, color: '#f8fafc'}}>
          4 Platform AI + <span style={{color: '#a855f7'}}>Custom Persona</span>
        </h2>
      </div>

      {/* 4 Provider Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 24,
          width: '100%',
          maxWidth: 1680,
        }}
      >
        {PROVIDERS.map((pr, idx) => {
          const p = spring({
            frame: Math.max(0, frame - 20 - idx * 34),
            fps,
            config: {damping: 13},
          });
          return (
            <div
              key={pr.name}
              style={{
                background: 'rgba(11,19,41,0.9)',
                border: `2px solid ${pr.color}55`,
                borderRadius: 22,
                padding: '28px 24px',
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                boxShadow: `0 18px 40px rgba(0,0,0,0.55), 0 0 26px ${pr.color}18`,
              }}
            >
              <div style={{fontSize: 34, fontWeight: 900, color: pr.color}}>{pr.name}</div>
              <div
                style={{
                  fontFamily: 'var(--vh-font-mono)',
                  fontSize: 18,
                  color: '#f8fafc',
                  background: 'rgba(2,4,10,0.68)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {pr.model}
              </div>
              <div style={{fontSize: 18, color: 'rgba(226,232,240,0.65)', marginTop: 4}}>
                ● {pr.note}
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Persona Panel */}
      <div
        style={{
          width: '100%',
          maxWidth: 1680,
          background: 'linear-gradient(135deg, rgba(34,211,238,0.1), rgba(168,85,247,0.12))',
          border: '2px dashed rgba(34,211,238,0.45)',
          borderRadius: 22,
          padding: '26px 34px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 32,
          opacity: personaIn,
          transform: `translateY(${interpolate(personaIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{flex: 1}}>
          <div style={{fontSize: 26, fontWeight: 800, color: '#22d3ee', marginBottom: 8}}>
            + Kepribadian AI Kustom (Opsional)
          </div>
          <div style={{fontFamily: 'var(--vh-font-mono)', fontSize: 20, color: '#e2e8f0'}}>
            "Bicaralah seperti hacker cyberpunk yang santai, pakai bahasa gaul Indonesia..."
          </div>
        </div>
        <div
          style={{
            padding: '14px 24px',
            borderRadius: 14,
            background: 'rgba(2,4,10,0.75)',
            border: '1.5px solid rgba(74,222,128,0.45)',
            color: '#4ade80',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 19,
            fontWeight: 700,
            whiteSpace: 'nowrap',
          }}
        >
          🔒 API Key 100% Lokal
        </div>
      </div>
    </AbsoluteFill>
  );
};
