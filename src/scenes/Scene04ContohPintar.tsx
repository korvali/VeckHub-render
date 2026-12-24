import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Scene04ContohPintar: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const shareIn = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 13}});
  const aiIn = spring({frame: Math.max(0, frame - 125), fps, config: {damping: 13}});

  return (
    <AbsoluteFill style={{padding: '150px 62px 370px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
      <div style={{textAlign: 'center'}}>
        <div style={{fontSize: 64, fontWeight: 900, lineHeight: 1.1}}>
          Makin Praktis &amp; <span style={{color: '#a855f7'}}>Pintar</span>
        </div>
      </div>

      {/* Share Example */}
      <div
        style={{
          width: '100%',
          background: 'rgba(11,19,41,0.92)',
          border: '2.5px solid rgba(74,222,128,0.5)',
          borderRadius: 28,
          padding: '38px 36px',
          opacity: shareIn,
          transform: `translateX(${interpolate(shareIn, [0, 1], [-50, 0])}px)`,
        }}
      >
        <div style={{fontSize: 48, marginBottom: 12}}>🔗</div>
        <div style={{fontSize: 42, fontWeight: 900, color: '#4ade80', marginBottom: 12}}>
          Bagikan Sekali Klik
        </div>
        <div style={{fontSize: 30, color: '#e2e8f0', lineHeight: 1.4}}>
          Klik tombol <strong>Share</strong>, kirim tautannya ke teman. Begitu dibuka, alatnya langsung jalan otomatis!
        </div>
      </div>

      {/* AI Mode Example */}
      <div
        style={{
          width: '100%',
          background: 'linear-gradient(145deg, rgba(24,14,44,0.95), rgba(11,19,41,0.92))',
          border: '2.5px solid rgba(168,85,247,0.55)',
          borderRadius: 28,
          padding: '38px 36px',
          opacity: aiIn,
          transform: `translateX(${interpolate(aiIn, [0, 1], [50, 0])}px)`,
          boxShadow: '0 0 42px rgba(168,85,247,0.2)',
        }}
      >
        <div style={{fontSize: 48, marginBottom: 12}}>✨</div>
        <div style={{fontSize: 42, fontWeight: 900, color: '#c084fc', marginBottom: 12}}>
          Mode AI Sesuai Gayamu
        </div>
        <div style={{fontSize: 30, color: '#e2e8f0', lineHeight: 1.4}}>
          Tinggal nyalakan mode AI dan pilih gaya ngobrol yang kamu suka — mau santai, ramah, atau serius!
        </div>
      </div>
    </AbsoluteFill>
  );
};
