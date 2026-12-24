import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { TerminalFrame } from '../components/TerminalFrame';
import { COLORS, FONT_MONO, FONT_SANS } from '../data/script';

export const Scene02Definition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const pillars = [
    { label: 'All-in-One', desc: 'Berbagai macam tools dalam 1 aplikasi' },
    { label: 'Berbasis Web', desc: 'Langsung jalan di browser apa pun' },
    { label: 'Semua Kalangan', desc: 'Ramah pemula hingga developer' },
  ];

  return (
    <AbsoluteFill>
      <Background accentColor={COLORS.blueAccent} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 64px 230px 64px',
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            color: COLORS.cyan,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 22,
          }}
        >
          Apa Itu VeckHub?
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
          Terminal Platform{' '}
          <span style={{ color: COLORS.cyan }}>Serba Bisa</span>
        </h2>

        <div
          style={{
            width: '100%',
            transform: `scale(${0.92 + 0.08 * Math.min(1, cardSpring)})`,
            opacity: Math.min(1, cardSpring),
          }}
        >
          <TerminalFrame title="veckhub.cc">
            <div style={{ fontSize: 30, lineHeight: 1.6 }}>
              <div style={{ color: COLORS.textDim, marginBottom: 18 }}>
                <span style={{ color: COLORS.cyan }}>&#x276F;</span> tentang
                veckhub
              </div>
              <div style={{ color: COLORS.textBright, marginBottom: 28 }}>
                Terminal platform yang menyediakan berbagai macam tools untuk
                semua kalangan di dalam{' '}
                <span style={{ color: COLORS.green, fontWeight: 700 }}>
                  1 aplikasi web
                </span>
                .
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                  marginTop: 12,
                }}
              >
                {pillars.map((p, idx) => {
                  const itemOp = interpolate(
                    frame,
                    [45 + idx * 24, 65 + idx * 24],
                    [0, 1],
                    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                  );
                  return (
                    <div
                      key={p.label}
                      style={{
                        opacity: itemOp,
                        padding: '18px 22px',
                        borderRadius: 16,
                        background: 'rgba(2, 4, 10, 0.58)',
                        border: '1px solid rgba(34, 211, 238, 0.22)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 16,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 26,
                          fontWeight: 700,
                          color: COLORS.cyan,
                        }}
                      >
                        {p.label}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT_SANS,
                          fontSize: 24,
                          color: COLORS.textDim,
                          textAlign: 'right',
                        }}
                      >
                        {p.desc}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </TerminalFrame>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
