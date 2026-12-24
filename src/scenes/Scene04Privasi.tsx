import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Scene04Privasi: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const packetPos = (frame * 2.6) % 100;
  const shieldPulse = interpolate(Math.sin(frame / 14), [-1, 1], [0.96, 1.05]);

  const cardIn = (delay: number) =>
    spring({frame: Math.max(0, frame - delay), fps, config: {damping: 14}});

  return (
    <AbsoluteFill
      style={{
        padding: '105px 96px 175px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 44,
      }}
    >
      <div style={{textAlign: 'center'}}>
        <div
          style={{
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 20,
            color: '#4ade80',
            fontWeight: 700,
            letterSpacing: '1.2px',
            marginBottom: 8,
          }}
        >
          ZERO-SERVER ARCHITECTURE
        </div>
        <h2 style={{fontSize: 64, fontWeight: 900, color: '#f8fafc'}}>
          100% <span style={{color: '#4ade80'}}>Client-Side</span> &amp; Privasi Total
        </h2>
      </div>

      {/* Animated Data Flow Diagram */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          width: '100%',
          maxWidth: 1620,
          position: 'relative',
        }}
      >
        {/* Node 1: Browser Kamu */}
        <div
          style={{
            flex: 1,
            background: 'rgba(11,19,41,0.9)',
            border: '2px solid rgba(34,211,238,0.55)',
            borderRadius: 24,
            padding: '36px 28px',
            textAlign: 'center',
            opacity: cardIn(10),
            transform: `scale(${interpolate(cardIn(10), [0, 1], [0.85, 1])})`,
          }}
        >
          <div style={{fontSize: 54, marginBottom: 12}}>💻</div>
          <div style={{fontSize: 30, fontWeight: 800, color: '#22d3ee'}}>
            Browser Kamu
          </div>
          <div style={{fontSize: 20, color: '#cbd5e1', marginTop: 10, lineHeight: 1.5}}>
            Eksekusi tools, file, token &amp; API Key tersimpan 100% lokal.
          </div>
        </div>

        {/* Arrow 1 -> Direct Bypass */}
        <div style={{width: 140, position: 'relative', height: 8, background: 'rgba(34,211,238,0.2)', borderRadius: 4}}>
          <div
            style={{
              position: 'absolute',
              top: -6,
              left: `${packetPos}%`,
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 18px #4ade80',
            }}
          />
        </div>

        {/* Center Shield: NO VeckHub Server */}
        <div
          style={{
            flex: 1,
            background: 'rgba(20, 14, 30, 0.85)',
            border: '2px dashed rgba(251,113,133,0.6)',
            borderRadius: 24,
            padding: '36px 28px',
            textAlign: 'center',
            transform: `scale(${shieldPulse})`,
            opacity: cardIn(50),
          }}
        >
          <div style={{fontSize: 54, marginBottom: 12}}>🛡️</div>
          <div style={{fontSize: 28, fontWeight: 800, color: '#fb7185'}}>
            Tanpa Server VeckHub
          </div>
          <div style={{fontSize: 20, color: '#fda4af', marginTop: 10, lineHeight: 1.5}}>
            Tidak menyimpan, tidak mencatat, dan tidak mengetahui aktivitasmu.
          </div>
        </div>

        {/* Arrow 2 */}
        <div style={{width: 140, position: 'relative', height: 8, background: 'rgba(168,85,247,0.25)', borderRadius: 4}}>
          <div
            style={{
              position: 'absolute',
              top: -6,
              left: `${(packetPos + 50) % 100}%`,
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: '#a855f7',
              boxShadow: '0 0 18px #a855f7',
            }}
          />
        </div>

        {/* Node 3: Pihak Ketiga Langsung */}
        <div
          style={{
            flex: 1,
            background: 'rgba(11,19,41,0.9)',
            border: '2px solid rgba(168,85,247,0.55)',
            borderRadius: 24,
            padding: '36px 28px',
            textAlign: 'center',
            opacity: cardIn(90),
            transform: `scale(${interpolate(cardIn(90), [0, 1], [0.85, 1])})`,
          }}
        >
          <div style={{fontSize: 54, marginBottom: 12}}>⚡</div>
          <div style={{fontSize: 28, fontWeight: 800, color: '#a855f7'}}>
            Layanan Pihak Ketiga
          </div>
          <div style={{fontSize: 20, color: '#cbd5e1', marginTop: 10, lineHeight: 1.5}}>
            Koneksi AI langsung dari browser kamu (OpenAI / Gemini / Groq / BYOS).
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div
        style={{
          display: 'flex',
          gap: 24,
          marginTop: 6,
          opacity: interpolate(frame, [130, 180], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {['Zero Tracking', 'No Database Storage', 'API Key Tetap di Browser'].map((t) => (
          <div
            key={t}
            style={{
              padding: '12px 28px',
              borderRadius: 999,
              background: 'rgba(74,222,128,0.12)',
              border: '1.5px solid rgba(74,222,128,0.45)',
              color: '#4ade80',
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 21,
              fontWeight: 600,
            }}
          >
            ✓ {t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
