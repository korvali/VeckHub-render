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

const REASONS = [
  {
    num: '01',
    title: '100% Gratis',
    subtitle: 'Tanpa biaya tersembunyi & tanpa limit pemakaian',
    color: COLORS.green,
  },
  {
    num: '02',
    title: 'Tanpa Login',
    subtitle: 'Nggak perlu daftar akun atau verifikasi email',
    color: COLORS.cyan,
  },
  {
    num: '03',
    title: 'Buka & Langsung Jalan',
    subtitle: 'Zero setup — cukup buka browser & ketik perintah',
    color: COLORS.amber,
  },
  {
    num: '04',
    title: 'Untuk Semua Kalangan',
    subtitle: 'Developer, pelajar, kreator, hingga pengguna umum',
    color: COLORS.purple,
  },
];

export const Scene03WhyVeckHub: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background accentColor={COLORS.green} />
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
            color: COLORS.green,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Keunggulan Utama
        </div>
        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.textBright,
            textAlign: 'center',
            marginBottom: 46,
            lineHeight: 1.15,
          }}
        >
          Mengapa Harus <span style={{ color: COLORS.cyan }}>VeckHub</span>?
        </h2>

        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {REASONS.map((item, idx) => {
            const start = 18 + idx * 34;
            const pop = spring({
              frame: frame - start,
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const x = interpolate(pop, [0, 1], [-60, 0]);
            const op = Math.min(1, Math.max(0, pop));

            return (
              <div
                key={item.num}
                style={{
                  opacity: op,
                  transform: `translateX(${x}px)`,
                  background: `linear-gradient(145deg, rgba(11, 19, 41, 0.94), rgba(6, 13, 31, 0.94))`,
                  border: `1.5px solid ${item.color}55`,
                  borderLeft: `8px solid ${item.color}`,
                  borderRadius: 24,
                  padding: '28px 32px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 26,
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 42,
                    fontWeight: 800,
                    color: item.color,
                    minWidth: 72,
                  }}
                >
                  {item.num}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 36,
                      fontWeight: 800,
                      color: COLORS.textBright,
                      marginBottom: 6,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 26,
                      color: COLORS.textDim,
                      lineHeight: 1.3,
                    }}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
