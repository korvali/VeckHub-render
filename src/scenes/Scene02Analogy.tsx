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

const TOOLS = [
  { label: 'Cek IP', color: COLORS.cyan, angle: 0 },
  { label: 'Utilitas', color: COLORS.green, angle: 72 },
  { label: 'Mode AI', color: COLORS.purple, angle: 144 },
  { label: 'Add-on', color: COLORS.amber, angle: 216 },
  { label: 'Article', color: COLORS.blueBright, angle: 288 },
];

export const Scene02Analogy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Merge orbit radius from wide -> tight -> orbit
  const mergeProgress = interpolate(frame, [25, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const radius = interpolate(mergeProgress, [0, 0.75, 1], [310, 225, 250]);
  const centerPop = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <GlowBackground primary={COLORS.blueBright} secondary={COLORS.cyan} />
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
            color: COLORS.cyan,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Apa Maksudnya VeckHub?
        </div>

        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 66,
            fontWeight: 900,
            color: COLORS.textBright,
            lineHeight: 1.12,
            marginBottom: 24,
          }}
        >
          Kotak Perkakas{' '}
          <span style={{ color: COLORS.cyan }}>All-in-One</span>
        </h2>

        {/* Orbiting tools merging around VeckHub logo */}
        <div
          style={{
            position: 'relative',
            width: 760,
            height: 640,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Dashed orbit ring */}
          <div
            style={{
              position: 'absolute',
              width: radius * 2,
              height: radius * 2,
              borderRadius: '50%',
              border: '2px dashed rgba(34, 211, 238, 0.25)',
            }}
          />

          {TOOLS.map((tool, i) => {
            const rad = ((tool.angle + frame * 0.55) * Math.PI) / 180;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            const op = interpolate(frame, [i * 8, i * 8 + 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={tool.label}
                style={{
                  position: 'absolute',
                  transform: `translate(${x}px, ${y}px)`,
                  opacity: op,
                  background: 'rgba(8, 16, 36, 0.94)',
                  border: `2px solid ${tool.color}`,
                  color: tool.color,
                  fontFamily: FONT_MONO,
                  fontSize: 25,
                  fontWeight: 800,
                  padding: '14px 24px',
                  borderRadius: 18,
                  boxShadow: `0 0 28px ${tool.color}33`,
                }}
              >
                {tool.label}
              </div>
            );
          })}

          <div style={{ transform: `scale(${Math.max(0, centerPop)})`, zIndex: 2 }}>
            <VeckHubLogo size={220} />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: 20,
          }}
        >
          {['100% Gratis', 'Tanpa Download', 'Tanpa Login'].map((badge, idx) => (
            <span
              key={badge}
              style={{
                opacity: interpolate(
                  frame,
                  [145 + idx * 14, 165 + idx * 14],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                ),
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.green,
                padding: '10px 22px',
                borderRadius: 999,
                background: 'rgba(74, 222, 128, 0.14)',
                border: '1.5px solid rgba(74, 222, 128, 0.45)',
              }}
            >
              ✓ {badge}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
