import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GlowBackground } from '../components/GlowBackground';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

export const Scene03Prompt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cmd = 'echo Halo VeckHub!';
  const typedLen = Math.min(cmd.length, Math.max(0, Math.floor((frame - 70) * 0.55)));
  const typed = cmd.slice(0, typedLen);
  const enterHit = frame >= 155;
  const outputPop = spring({
    frame: frame - 165,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const pulseArrow = Math.sin(frame * 0.22) * 10;

  return (
    <AbsoluteFill>
      <GlowBackground primary={COLORS.cyan} secondary={COLORS.green} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 58px 230px 58px',
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 26,
            color: COLORS.cyan,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Cara Pakainya Cuma 3 Langkah
        </div>
        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 60,
            fontWeight: 900,
            color: COLORS.textBright,
            textAlign: 'center',
            marginBottom: 42,
            lineHeight: 1.15,
          }}
        >
          Ketik → Enter → <span style={{ color: COLORS.green }}>Jadi!</span>
        </h2>

        {/* Output area */}
        <div
          style={{
            width: '100%',
            minHeight: 210,
            padding: '28px 32px',
            borderRadius: '28px 28px 0 0',
            background: '#060d1f',
            border: '2px solid rgba(34, 211, 238, 0.35)',
            borderBottom: '1px solid rgba(34, 211, 238, 0.14)',
            fontFamily: FONT_MONO,
          }}
        >
          <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
            <span style={{ width: 15, height: 15, borderRadius: '50%', background: '#ff5f57' }} />
            <span style={{ width: 15, height: 15, borderRadius: '50%', background: '#ffbd2e' }} />
            <span style={{ width: 15, height: 15, borderRadius: '50%', background: '#28c840' }} />
          </div>
          {enterHit ? (
            <div style={{ transform: `scale(${Math.max(0.4, outputPop)})`, transformOrigin: 'left center' }}>
              <div style={{ fontSize: 26, color: COLORS.textDim, marginBottom: 12 }}>
                <span style={{ color: COLORS.cyan }}>❯</span> {cmd}
              </div>
              <div style={{ fontSize: 42, color: COLORS.green, fontWeight: 800 }}>
                Halo VeckHub! ✓
              </div>
            </div>
          ) : (
            <div style={{ fontSize: 28, color: COLORS.textDim }}>
              Hasil akan muncul di layar ini...
            </div>
          )}
        </div>

        {/* Zoomed Input Bar */}
        <div
          style={{
            width: '100%',
            padding: '28px 32px',
            borderRadius: '0 0 28px 28px',
            background: '#020612',
            border: '3px solid #22d3ee',
            boxShadow: '0 0 48px rgba(34, 211, 238, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontFamily: FONT_MONO,
          }}
        >
          <span
            style={{
              fontSize: 48,
              color: COLORS.cyan,
              fontWeight: 900,
            }}
          >
            ❯
          </span>
          <span style={{ fontSize: 34, color: COLORS.textBright, flex: 1 }}>
            {typed || (
              <span style={{ color: 'rgba(226,232,240,0.35)' }}>
                Ketik perintah disini...
              </span>
            )}
            <span
              style={{
                display: 'inline-block',
                width: 14,
                height: 34,
                background: frame % 20 < 10 ? COLORS.cyan : 'transparent',
                marginLeft: 4,
                verticalAlign: 'middle',
              }}
            />
          </span>
          <span
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: enterHit ? '#02040a' : COLORS.amber,
              background: enterHit ? COLORS.green : 'rgba(251, 191, 36, 0.16)',
              border: `2px solid ${enterHit ? COLORS.green : COLORS.amber}`,
              padding: '10px 20px',
              borderRadius: 14,
              transform: enterHit ? 'scale(1.08)' : 'scale(1)',
            }}
          >
            ENTER ↵
          </span>
        </div>

        {/* Explanatory callout arrows */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 34,
            padding: '0 10px',
            fontFamily: FONT_SANS,
          }}
        >
          <div style={{ textAlign: 'left', maxWidth: 290 }}>
            <div
              style={{
                fontSize: 38,
                color: COLORS.cyan,
                transform: `translateY(${pulseArrow}px)`,
              }}
            >
              ↑
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.cyan }}>
              Tanda ❯
            </div>
            <div style={{ fontSize: 23, color: COLORS.textDim }}>
              Artinya siap terima perintah kamu
            </div>
          </div>

          <div style={{ textAlign: 'right', maxWidth: 290 }}>
            <div
              style={{
                fontSize: 38,
                color: COLORS.amber,
                transform: `translateY(${-pulseArrow}px)`,
              }}
            >
              ↑
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.amber }}>
              Tombol Enter
            </div>
            <div style={{ fontSize: 23, color: COLORS.textDim }}>
              Untuk langsung jalankan perintahnya
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
