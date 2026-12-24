import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Scene05AmanSeru: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const shieldIn = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 13}});
  const rainIn = spring({frame: Math.max(0, frame - 115), fps, config: {damping: 13}});

  return (
    <AbsoluteFill style={{padding: '150px 62px 370px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
      {/* Cyan digital rain across the scene background */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: interpolate(frame, [100, 140], [0, 0.72], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), pointerEvents: 'none'}}>
        {Array.from({length: 44}, (_, i) => {
          const left = `${(i * 47) % 100}%`;
          const len = 28 + (i % 5) * 14;
          const speed = 14 + (i % 6) * 3.5;
          const top = ((frame * speed + i * 110) % 2000) - 80;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left,
                top,
                width: 3,
                height: len,
                background: 'linear-gradient(180deg, transparent, #22d3ee)',
                borderRadius: 2,
                boxShadow: '0 0 10px #22d3ee',
                transform: 'rotate(8deg)',
              }}
            />
          );
        })}
      </div>

      {/* Card 1: Aman */}
      <div
        style={{
          width: '100%',
          background: 'rgba(11,19,41,0.92)',
          border: '2.5px solid rgba(74,222,128,0.52)',
          borderRadius: 28,
          padding: '40px 36px',
          textAlign: 'center',
          opacity: shieldIn,
          transform: `scale(${interpolate(shieldIn, [0, 1], [0.88, 1])})`,
          zIndex: 5,
        }}
      >
        <div style={{fontSize: 64, marginBottom: 14}}>🛡️</div>
        <div style={{fontSize: 44, fontWeight: 900, color: '#4ade80', marginBottom: 12}}>
          Aman &amp; Privasi Terjaga
        </div>
        <div style={{fontSize: 30, color: '#e2e8f0', lineHeight: 1.4}}>
          Semua proses jalan di perangkatmu sendiri. Tidak disimpan dan tidak dicatat.
        </div>
      </div>

      {/* Card 2: Rain Easter Egg */}
      <div
        style={{
          width: '100%',
          background: 'rgba(4,12,28,0.92)',
          border: '2.5px solid rgba(34,211,238,0.58)',
          borderRadius: 28,
          padding: '40px 36px',
          textAlign: 'center',
          opacity: rainIn,
          transform: `scale(${interpolate(rainIn, [0, 1], [0.88, 1])})`,
          zIndex: 5,
          boxShadow: '0 0 42px rgba(34,211,238,0.22)',
        }}
      >
        <div style={{fontSize: 30, fontWeight: 700, color: '#94a3b8', marginBottom: 14}}>
          Lagi bosan? Coba ketik ini:
        </div>
        <div
          style={{
            background: '#02040a',
            borderRadius: 16,
            padding: '20px 24px',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 36,
            color: '#22d3ee',
            border: '1.5px solid rgba(34,211,238,0.35)',
          }}
        >
          ❯ VeckHub --hujan
        </div>
        <div style={{fontSize: 28, color: '#e2e8f0', marginTop: 16}}>
          🌧️ Langsung turun animasi hujan keren di layar!
        </div>
      </div>
    </AbsoluteFill>
  );
};
