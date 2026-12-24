import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';

const PERKS = [
  {big: 'Rp 0', text: 'Gratis 100%', color: '#4ade80'},
  {big: '0', text: 'Tanpa Login', color: '#22d3ee'},
  {big: '∞', text: 'Tanpa Batas Pakai', color: '#fbbf24'},
];

export const Scene02Definisi: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerIn = spring({frame, fps, config: {damping: 13}});

  return (
    <AbsoluteFill style={{padding: '150px 68px 370px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 38}}>
      <VeckHubLogo size={140} spinRing={false} />

      <div style={{textAlign: 'center', opacity: headerIn, transform: `translateY(${interpolate(headerIn, [0, 1], [30, 0])}px)`}}>
        <div style={{fontSize: 66, fontWeight: 900, lineHeight: 1.1}}>
          Satu Tempat,
          <br />
          <span style={{color: '#22d3ee'}}>Semua Alat Ada</span>
        </div>
        <div style={{fontSize: 34, color: '#cbd5e1', marginTop: 22, lineHeight: 1.4}}>
          Langsung jalan di browser tanpa perlu instal apa pun.
        </div>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 22, width: '100%', marginTop: 12}}>
        {PERKS.map((p, idx) => {
          const s = spring({frame: Math.max(0, frame - 35 - idx * 32), fps, config: {damping: 12}});
          return (
            <div
              key={p.text}
              style={{
                background: 'rgba(11,19,41,0.9)',
                border: `2.5px solid ${p.color}66`,
                borderRadius: 24,
                padding: '28px 36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: s,
                transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`,
                boxShadow: `0 16px 40px rgba(0,0,0,0.6), 0 0 28px ${p.color}1c`,
              }}
            >
              <span style={{fontSize: 40, fontWeight: 800, color: '#f8fafc'}}>{p.text}</span>
              <span style={{fontSize: 58, fontWeight: 900, color: p.color, fontFamily: 'var(--vh-font-mono)'}}>
                {p.big}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
