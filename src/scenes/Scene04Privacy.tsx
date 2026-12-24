import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { COLORS, FONT_MONO, FONT_SANS } from '../data/script';

const PRIVACY_POINTS = [
  'Tidak ada server penyimpanan VeckHub',
  'Tidak mencatat aktivitas atau file kamu',
  'API Key & token 100% lokal di browser',
  'Koneksi AI langsung dari browser ke provider',
];

export const Scene04Privacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shieldScale = spring({
    frame: frame - 8,
    fps,
    config: { damping: 12, stiffness: 110 },
  });

  return (
    <AbsoluteFill>
      <Background accentColor={COLORS.cyan} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 64px 230px 64px',
        }}
      >
        <div
          style={{
            width: 168,
            height: 168,
            borderRadius: '50%',
            background: 'rgba(34, 211, 238, 0.1)',
            border: `3px solid ${COLORS.cyan}`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 38,
            transform: `scale(${Math.max(0, shieldScale)})`,
            boxShadow: '0 0 60px rgba(34, 211, 238, 0.25)',
          }}
        >
          <svg
            width="86"
            height="86"
            viewBox="0 0 24 24"
            fill="none"
            stroke={COLORS.cyan}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            color: COLORS.cyan,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          Client-Side First
        </div>

        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.textBright,
            textAlign: 'center',
            lineHeight: 1.15,
            marginBottom: 44,
          }}
        >
          Privasi <span style={{ color: COLORS.green }}>100% Terjaga</span>
        </h2>

        {/* Browser -> Local processing badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 42,
            padding: '18px 30px',
            borderRadius: 18,
            background: 'rgba(11, 19, 41, 0.9)',
            border: '1.5px solid rgba(74, 222, 128, 0.35)',
            fontFamily: FONT_MONO,
            fontSize: 24,
          }}
        >
          <span style={{ color: COLORS.cyan }}>Browser Kamu</span>
          <span style={{ color: COLORS.green }}>&#x27F7;</span>
          <span style={{ color: COLORS.green, fontWeight: 700 }}>
            Local Processing
          </span>
        </div>

        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {PRIVACY_POINTS.map((text, idx) => {
            const op = interpolate(
              frame,
              [36 + idx * 28, 56 + idx * 28],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const y = interpolate(
              frame,
              [36 + idx * 28, 56 + idx * 28],
              [24, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return (
              <div
                key={text}
                style={{
                  opacity: op,
                  transform: `translateY(${y}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  padding: '22px 28px',
                  borderRadius: 18,
                  background: 'rgba(2, 4, 10, 0.68)',
                  border: '1px solid rgba(34, 211, 238, 0.2)',
                  fontFamily: FONT_SANS,
                  fontSize: 30,
                  color: COLORS.textBright,
                }}
              >
                <span
                  style={{
                    color: COLORS.green,
                    fontFamily: FONT_MONO,
                    fontWeight: 800,
                    fontSize: 32,
                  }}
                >
                  &#x2713;
                </span>
                <span>{text}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
