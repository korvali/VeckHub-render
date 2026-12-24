import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';

const PAINS = [
  {label: 'Buka 20 tab browser...', color: '#fb7185', y: -330},
  {label: 'Disuruh daftar & login...', color: '#fbbf24', y: -210},
  {label: 'Penuh iklan & pop-up...', color: '#f97316', y: -90},
  {label: 'Tiba-tiba diminta bayar!', color: '#ef4444', y: 30},
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const showReveal = frame > 135;
  const revealSpring = spring({frame: Math.max(0, frame - 135), fps, config: {damping: 11, stiffness: 100}});
  const painOpacity = interpolate(frame, [120, 150], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '120px 64px 360px'}}>
      {!showReveal || painOpacity > 0 ? (
        <div style={{position: 'absolute', display: 'flex', flexDirection: 'column', gap: 22, width: '100%', maxWidth: 880, opacity: painOpacity}}>
          <div style={{textAlign: 'center', fontSize: 64, fontWeight: 900, color: '#f8fafc', marginBottom: 18}}>
            Capek yang <span style={{color: '#fb7185'}}>Ribet</span>?
          </div>
          {PAINS.map((p, idx) => {
            const s = spring({frame: Math.max(0, frame - idx * 20), fps, config: {damping: 13}});
            return (
              <div
                key={p.label}
                style={{
                  background: 'rgba(20, 12, 20, 0.9)',
                  border: `2.5px solid ${p.color}88`,
                  borderRadius: 22,
                  padding: '28px 34px',
                  fontSize: 40,
                  fontWeight: 700,
                  color: p.color,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [idx % 2 === 0 ? -90 : 90, 0])}px)`,
                }}
              >
                <span style={{fontSize: 44}}>✕</span>
                <span>{p.label}</span>
              </div>
            );
          })}
        </div>
      ) : null}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          opacity: revealSpring,
          transform: `scale(${interpolate(revealSpring, [0, 1], [0.5, 1])})`,
        }}
      >
        <VeckHubLogo size={260} />
        <div
          style={{
            fontSize: 108,
            fontWeight: 900,
            letterSpacing: '-3px',
            background: 'linear-gradient(135deg, #f8fafc 0%, #22d3ee 55%, #126bff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          VeckHub
        </div>
        <div style={{fontSize: 40, fontWeight: 600, color: '#cbd5e1', textAlign: 'center'}}>
          Jauh Lebih Simpel!
        </div>
      </div>
    </AbsoluteFill>
  );
};
