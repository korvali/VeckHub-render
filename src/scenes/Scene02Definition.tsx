import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';
import {TerminalWindow} from '../components/TerminalWindow';

export const Scene02Definition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });
  const winSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: {damping: 14, stiffness: 110},
  });

  const typed = 'VeckHub --about';
  const chars = Math.floor(
    interpolate(frame, [28, 70], [0, typed.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const showOutput = frame >= 76;

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.blue} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '120px 60px 300px',
          gap: 44,
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - headerSpring) * 30}px)`,
            opacity: headerSpring,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 28,
              color: THEME.cyan,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Apa Itu VeckHub?
          </div>
          <div
            style={{
              fontFamily: THEME.fontSans,
              fontSize: 64,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Terminal Platform
            <br />
            <span style={{color: THEME.cyan}}>All-in-One di Browser</span>
          </div>
        </div>

        <div
          style={{
            width: '100%',
            transform: `scale(${0.92 + winSpring * 0.08})`,
            opacity: winSpring,
          }}
        >
          <TerminalWindow>
            <div style={{fontSize: 28, color: THEME.dimmer}}>
              ● Baru datang kesini? ketik{' '}
              <span style={{color: THEME.cyan}}>help</span> untuk lihat tutorial.
            </div>

            <div style={{fontSize: 32, display: 'flex', gap: 12}}>
              <span style={{color: THEME.cyan, fontWeight: 700}}>❯</span>
              <span style={{color: THEME.cyanSoft}}>
                {typed.slice(0, chars)}
              </span>
              {frame % 24 < 12 && (
                <span style={{color: THEME.cyan}}>▍</span>
              )}
            </div>

            {showOutput && (
              <div
                style={{
                  marginTop: 12,
                  padding: '24px 26px',
                  borderRadius: 18,
                  background: 'rgba(34, 211, 238, 0.06)',
                  border: `1.5px solid ${THEME.borderCyan}`,
                  fontSize: 29,
                  lineHeight: 1.55,
                  color: THEME.white,
                  fontFamily: THEME.fontSans,
                }}
              >
                <strong style={{color: THEME.cyan}}>VeckHub</strong> merupakan{' '}
                <strong>terminal platform</strong> yang menyediakan berbagai
                macam tools untuk <strong>semua kalangan</strong> di dalam{' '}
                <strong style={{color: THEME.green}}>1 aplikasi</strong>.
              </div>
            )}

            {showOutput && (
              <div
                style={{
                  display: 'flex',
                  gap: 14,
                  flexWrap: 'wrap',
                  marginTop: 8,
                }}
              >
                {['Web Browser', 'HTML5 & JS', 'Ringan', 'PWA Ready'].map(
                  (chip) => (
                    <span
                      key={chip}
                      style={{
                        fontSize: 22,
                        color: THEME.green,
                        background: 'rgba(74, 222, 128, 0.1)',
                        border: '1.5px solid rgba(74, 222, 128, 0.35)',
                        padding: '8px 18px',
                        borderRadius: 999,
                        fontWeight: 600,
                      }}
                    >
                      ✓ {chip}
                    </span>
                  )
                )}
              </div>
            )}
          </TerminalWindow>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
