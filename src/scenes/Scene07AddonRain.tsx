import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';
import {RainEffect} from '../components/RainEffect';

const EXTRAS = [
  {
    badge: 'Add-on',
    title: 'Ekstensi Modular',
    desc: 'Aktifkan atau hentikan Add-on kapan saja dari menu header.',
    color: THEME.green,
  },
  {
    badge: 'FIFO · 10',
    title: 'Riwayat Lokal Otomatis',
    desc: 'Menyimpan 10 perintah terakhir dengan panah atas/bawah & auto-restore.',
    color: THEME.amber,
  },
  {
    badge: 'PWA',
    title: 'Ringan Seperti Aplikasi',
    desc: 'Dilengkapi Service Worker & manifest untuk dipasang di perangkatmu.',
    color: THEME.sky,
  },
  {
    badge: 'Easter Egg',
    title: 'VeckHub --hujan',
    desc: 'Turunkan animasi hujan cyan langsung di layar terminal (bisa atur kecepatan).',
    color: THEME.cyan,
  },
];

export const Scene07AddonRain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.tealBrand} />
      <RainEffect opacity={0.5} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'stretch',
          padding: '120px 60px 310px',
          gap: 24,
        }}
      >
        <div style={{textAlign: 'center', marginBottom: 10}}>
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
            Fitur Tambahan
          </div>
          <div
            style={{
              fontFamily: THEME.fontSans,
              fontSize: 60,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Add-on, PWA &amp;
            <br />
            <span style={{color: THEME.cyan}}>Easter Egg Keren</span>
          </div>
        </div>

        {EXTRAS.map((item, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (14 + idx * 24)),
            fps,
            config: {damping: 14, stiffness: 120},
          });
          return (
            <div
              key={item.title}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 26}px)`,
                background: 'rgba(6, 13, 31, 0.88)',
                border: `2px solid ${item.color}55`,
                borderRadius: 24,
                padding: '26px 30px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <span
                  style={{
                    fontFamily: THEME.fontMono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: item.color,
                    background: `${item.color}20`,
                    border: `1.5px solid ${item.color}55`,
                    padding: '4px 14px',
                    borderRadius: 999,
                  }}
                >
                  {item.badge}
                </span>
                <span
                  style={{
                    fontFamily: THEME.fontSans,
                    fontSize: 36,
                    fontWeight: 800,
                    color: THEME.white,
                  }}
                >
                  {item.title}
                </span>
              </div>
              <div
                style={{
                  fontFamily: THEME.fontSans,
                  fontSize: 27,
                  color: THEME.dim,
                  lineHeight: 1.4,
                }}
              >
                {item.desc}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
