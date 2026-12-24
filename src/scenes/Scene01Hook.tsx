import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GlowBackground } from '../components/GlowBackground';
import { VeckHubLogo } from '../components/VeckHubLogo';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isFriendly = frame >= 108;
  const wobble = Math.sin(frame * 0.25) * 8;
  const flipPop = spring({
    frame: frame - 108,
    fps,
    config: { damping: 10, stiffness: 130 },
  });

  const qMarks = [
    { x: -250, y: -180, s: 1.1, d: 0 },
    { x: 260, y: -150, s: 0.9, d: 8 },
    { x: -220, y: 120, s: 0.85, d: 14 },
    { x: 230, y: 110, s: 1.2, d: 5 },
  ];

  return (
    <AbsoluteFill>
      <GlowBackground
        primary={isFriendly ? COLORS.green : COLORS.amber}
        secondary={COLORS.cyan}
      />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 64px 230px 64px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 700,
            color: isFriendly ? COLORS.green : COLORS.amber,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 42,
            padding: '10px 26px',
            borderRadius: 999,
            background: isFriendly
              ? 'rgba(74, 222, 128, 0.14)'
              : 'rgba(251, 191, 36, 0.14)',
            border: `2px solid ${isFriendly ? COLORS.green : COLORS.amber}66`,
          }}
        >
          {isFriendly ? 'Ternyata Gampang Banget!' : 'Panduan Pemula • 1 Menit'}
        </div>

        {/* Center animated stage */}
        <div
          style={{
            position: 'relative',
            width: 680,
            height: 440,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {!isFriendly ? (
            <>
              {qMarks.map((q, i) => {
                const floatY = Math.sin((frame + q.d * 4) * 0.12) * 18;
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      transform: `translate(${q.x}px, ${q.y + floatY}px) scale(${q.s}) rotate(${wobble * (i % 2 === 0 ? 1 : -1)}deg)`,
                      fontFamily: FONT_SANS,
                      fontSize: 78,
                      fontWeight: 900,
                      color: COLORS.amber,
                      opacity: 0.9,
                    }}
                  >
                    ?
                  </div>
                );
              })}

              <div
                style={{
                  width: 480,
                  padding: '32px 30px',
                  borderRadius: 28,
                  background: '#060d1f',
                  border: '2.5px solid rgba(251, 191, 36, 0.55)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.75)',
                  transform: `rotate(${wobble * 0.25}deg)`,
                  textAlign: 'left',
                  fontFamily: FONT_MONO,
                }}
              >
                <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
                  <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#ff5f57' }} />
                  <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#ffbd2e' }} />
                  <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#28c840' }} />
                </div>
                <div style={{ fontSize: 30, color: COLORS.cyan }}>❯ _</div>
                <div style={{ fontSize: 24, color: COLORS.textDim, marginTop: 14 }}>
                  “Ini layar apa sih?!”
                </div>
              </div>
            </>
          ) : (
            <div style={{ transform: `scale(${Math.max(0.2, flipPop)})` }}>
              <VeckHubLogo size={290} />
            </div>
          )}
        </div>

        <h1
          style={{
            marginTop: 32,
            fontFamily: FONT_SANS,
            fontSize: 76,
            fontWeight: 900,
            lineHeight: 1.1,
            color: COLORS.textBright,
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {isFriendly ? (
            <>
              Santai! Ini{' '}
              <span style={{ color: COLORS.cyan }}>VeckHub</span>
            </>
          ) : (
            <>
              Kok Layarnya Hitam{' '}
              <span style={{ color: COLORS.amber }}>Kayak Hacker</span>?
            </>
          )}
        </h1>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
