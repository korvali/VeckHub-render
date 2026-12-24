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

const ECOSYSTEM = [
  {
    tag: 'ADD-ON',
    title: 'Sistem Add-on Fleksibel',
    desc: 'Aktifkan atau nonaktifkan ekstensi tambahan langsung dari header terminal kapan saja.',
    color: COLORS.green,
  },
  {
    tag: 'ARTICLE',
    title: 'Dokumentasi Lengkap',
    desc: 'Panduan Mode AI, alasan tanpa login, alasan gratis, hingga tips untuk non-developer.',
    color: COLORS.blueAccent,
  },
  {
    tag: 'PWA',
    title: 'Install di HP & Desktop',
    desc: 'Didukung Service Worker agar bisa dipasang layaknya aplikasi native yang ringan.',
    color: COLORS.cyan,
  },
];

export const Scene07AddonDocs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
            color: COLORS.blueAccent,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          Ekosistem Lengkap
        </div>

        <h2
          style={{
            fontFamily: FONT_SANS,
            fontSize: 62,
            fontWeight: 800,
            color: COLORS.textBright,
            textAlign: 'center',
            marginBottom: 46,
            lineHeight: 1.15,
          }}
        >
          Lebih Dari Sekadar{' '}
          <span style={{ color: COLORS.cyan }}>Terminal Biasa</span>
        </h2>

        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          {ECOSYSTEM.map((item, idx) => {
            const pop = spring({
              frame: frame - (16 + idx * 42),
              fps,
              config: { damping: 13, stiffness: 110 },
            });
            const y = interpolate(pop, [0, 1], [48, 0]);
            return (
              <div
                key={item.tag}
                style={{
                  opacity: Math.min(1, Math.max(0, pop)),
                  transform: `translateY(${y}px)`,
                  background:
                    'linear-gradient(145deg, rgba(11, 19, 41, 0.95), rgba(6, 13, 31, 0.95))',
                  border: `1.5px solid ${item.color}55`,
                  borderRadius: 26,
                  padding: '32px 34px',
                  boxShadow: '0 16px 42px rgba(0, 0, 0, 0.5)',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 700,
                    color: item.color,
                    padding: '6px 16px',
                    borderRadius: 8,
                    background: `${item.color}1F`,
                    border: `1px solid ${item.color}4D`,
                    marginBottom: 16,
                  }}
                >
                  {item.tag}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 38,
                    fontWeight: 800,
                    color: COLORS.textBright,
                    marginBottom: 10,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 26,
                    color: COLORS.textDim,
                    lineHeight: 1.4,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
