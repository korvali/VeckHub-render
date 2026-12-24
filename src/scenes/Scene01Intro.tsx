import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';

const CHAOS_TABS = [
  {label: 'Login Required...', x: -560, y: -230, color: '#fb7185', rot: -7},
  {label: 'Popup Iklan 99+', x: 470, y: -210, color: '#fbbf24', rot: 6},
  {label: 'Batas Kuota Habis', x: -540, y: 150, color: '#f97316', rot: 5},
  {label: 'Subscribe Rp99rb/bln', x: 450, y: 140, color: '#ef4444', rot: -5},
  {label: 'Tab #34 Loading...', x: -240, y: -290, color: '#94a3b8', rot: 3},
];

export const Scene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: {damping: 12, stiffness: 90},
  });

  const chaosFade = interpolate(frame, [0, 35, 220, 280], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: {damping: 14, stiffness: 100},
  });

  const badgeOpacity = interpolate(frame, [210, 250], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 110,
      }}
    >
      {/* Floating browser chaos badges that clear out as VeckHub reveals */}
      {CHAOS_TABS.map((tab, i) => {
        const drift = Math.sin(frame / 18 + i * 1.4) * 14;
        const spread = interpolate(frame, [200, 280], [1, 1.85], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={tab.label}
            style={{
              position: 'absolute',
              transform: `translate(${tab.x * spread}px, ${(tab.y + drift) * spread}px) rotate(${tab.rot}deg)`,
              opacity: chaosFade,
              background: 'rgba(15, 23, 42, 0.88)',
              border: `1.5px solid ${tab.color}88`,
              borderRadius: 12,
              padding: '12px 22px',
              color: tab.color,
              fontFamily: 'var(--vh-font-mono)',
              fontSize: 21,
              fontWeight: 600,
              boxShadow: `0 12px 30px rgba(0,0,0,0.6), 0 0 20px ${tab.color}22`,
            }}
          >
            ✕ {tab.label}
          </div>
        );
      })}

      {/* Center Hero Reveal */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          zIndex: 5,
        }}
      >
        <div
          style={{
            transform: `scale(${interpolate(logoSpring, [0, 1], [0.4, 1])})`,
            opacity: interpolate(frame, [60, 110], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <VeckHubLogo size={220} />
        </div>

        <div
          style={{
            textAlign: 'center',
            transform: `translateY(${interpolate(titleSpring, [0, 1], [40, 0])}px)`,
            opacity: interpolate(frame, [110, 160], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              letterSpacing: '-3px',
              background: 'linear-gradient(135deg, #f8fafc 0%, #22d3ee 55%, #126bff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.05,
            }}
          >
            VeckHub
          </div>
          <div
            style={{
              fontSize: 34,
              color: '#cbd5e1',
              marginTop: 14,
              fontWeight: 500,
              letterSpacing: '0.2px',
            }}
          >
            Terminal Platform All-in-One di Browser Kamu
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 16,
            opacity: badgeOpacity,
            marginTop: 6,
          }}
        >
          {[
            {text: '100% Gratis', color: '#4ade80'},
            {text: 'Tanpa Login', color: '#22d3ee'},
            {text: 'Client-Side Privacy', color: '#a855f7'},
            {text: 'Tanpa Limit', color: '#fbbf24'},
          ].map((b) => (
            <div
              key={b.text}
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                background: `${b.color}18`,
                border: `1.5px solid ${b.color}66`,
                color: b.color,
                fontFamily: 'var(--vh-font-mono)',
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              ● {b.text}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
