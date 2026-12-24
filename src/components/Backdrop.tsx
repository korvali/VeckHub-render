import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';

interface BackdropProps {
  accent?: string;
  secondary?: string;
  showParticles?: boolean;
  showGrid?: boolean;
}

export const Backdrop: React.FC<BackdropProps> = ({
  accent = COLORS.cyan,
  secondary = COLORS.blue,
  showParticles = true,
  showGrid = true,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo(() => {
    return Array.from({length: 28}, (_, i) => {
      const seed = (i + 1) * 137.508;
      return {
        x: (seed * 7.3) % 100,
        y: (seed * 3.9) % 100,
        size: 2 + (i % 4) * 1.4,
        speed: 0.08 + (i % 5) * 0.045,
        opacity: 0.14 + (i % 3) * 0.1,
      };
    });
  }, []);

  const orb1X = 18 + Math.sin(frame / 90) * 6;
  const orb1Y = 20 + Math.cos(frame / 110) * 5;
  const orb2X = 82 + Math.cos(frame / 100) * 5;
  const orb2Y = 76 + Math.sin(frame / 85) * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDeep,
        overflow: 'hidden',
      }}
    >
      {/* Dynamic radial glow orbs */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(circle at ${orb1X}% ${orb1Y}%, ${accent}22 0%, transparent 45%),
            radial-gradient(circle at ${orb2X}% ${orb2Y}%, ${secondary}24 0%, transparent 48%),
            radial-gradient(ellipse at 50% 0%, #0b1329 0%, #02040a 75%)
          `,
        }}
      />

      {/* Subtle animated cyber grid */}
      {showGrid && (
        <div
          style={{
            position: 'absolute',
            inset: -80,
            backgroundImage: `
              linear-gradient(to right, rgba(34, 211, 238, 0.045) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(34, 211, 238, 0.045) 1px, transparent 1px)
            `,
            backgroundSize: '72px 72px',
            transform: `translateY(${(frame * 0.35) % 72}px)`,
            maskImage:
              'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 25%, rgba(0,0,0,0.08) 95%)',
          }}
        />
      )}

      {/* Floating ambient particles */}
      {showParticles &&
        particles.map((p, i) => {
          const yPos = (p.y - frame * p.speed + 200) % 100;
          const twinkle = 0.65 + 0.35 * Math.sin(frame / 18 + i);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                top: `${yPos}%`,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                backgroundColor: i % 3 === 0 ? accent : i % 3 === 1 ? '#60a5fa' : '#ffffff',
                opacity: p.opacity * twinkle,
                boxShadow: `0 0 ${p.size * 4}px ${accent}`,
              }}
            />
          );
        })}

      {/* Subtle scanline vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 52%, rgba(2,4,10,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
