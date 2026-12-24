import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Scene03ContohFungsi: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const card1 = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 13}});
  const card2 = spring({frame: Math.max(0, frame - 135), fps, config: {damping: 13}});

  return (
    <AbsoluteFill style={{padding: '150px 62px 370px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
      <div style={{textAlign: 'center'}}>
        <div style={{fontSize: 28, fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--vh-font-mono)', marginBottom: 10}}>
          CONTOH NYATA
        </div>
        <div style={{fontSize: 64, fontWeight: 900, lineHeight: 1.1}}>
          Tinggal Ketik, <span style={{color: '#4ade80'}}>Langsung Beres</span>
        </div>
      </div>

      {/* Example 1: v ip */}
      <div
        style={{
          width: '100%',
          background: 'linear-gradient(145deg, #0b1329, #060d1f)',
          border: '2.5px solid rgba(34,211,238,0.45)',
          borderRadius: 28,
          padding: '34px 36px',
          opacity: card1,
          transform: `translateY(${interpolate(card1, [0, 1], [40, 0])}px)`,
          boxShadow: '0 22px 54px rgba(0,0,0,0.7)',
        }}
      >
        <div style={{fontSize: 30, fontWeight: 700, color: '#94a3b8', marginBottom: 14}}>
          1. Mau cek alamat internetmu?
        </div>
        <div
          style={{
            background: '#02040a',
            borderRadius: 16,
            padding: '22px 26px',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 42,
            border: '1.5px solid rgba(34,211,238,0.3)',
          }}
        >
          <span style={{color: '#22d3ee'}}>❯ </span>
          <span style={{color: '#f8fafc'}}>v ip</span>
        </div>
        <div style={{fontSize: 30, color: '#4ade80', fontWeight: 700, marginTop: 16}}>
          ✓ Langsung muncul dalam sekejap!
        </div>
      </div>

      {/* Example 2: help */}
      <div
        style={{
          width: '100%',
          background: 'linear-gradient(145deg, #0b1329, #060d1f)',
          border: '2.5px solid rgba(251,191,36,0.45)',
          borderRadius: 28,
          padding: '34px 36px',
          opacity: card2,
          transform: `translateY(${interpolate(card2, [0, 1], [40, 0])}px)`,
          boxShadow: '0 22px 54px rgba(0,0,0,0.7)',
        }}
      >
        <div style={{fontSize: 30, fontWeight: 700, color: '#94a3b8', marginBottom: 14}}>
          2. Bingung cara pakainya?
        </div>
        <div
          style={{
            background: '#02040a',
            borderRadius: 16,
            padding: '22px 26px',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 42,
            border: '1.5px solid rgba(251,191,36,0.35)',
          }}
        >
          <span style={{color: '#22d3ee'}}>❯ </span>
          <span style={{color: '#fbbf24'}}>help</span>
        </div>
        <div style={{fontSize: 30, color: '#f8fafc', fontWeight: 600, marginTop: 16}}>
          ✨ Panduan gerak langsung memandu sampai bisa!
        </div>
      </div>
    </AbsoluteFill>
  );
};
