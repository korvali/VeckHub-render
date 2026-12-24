import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';

const PILLARS = [
  {
    num: '01',
    title: '100% Gratis',
    desc: 'Tidak ada biaya tersembunyi. Semua tools terbuka untuk digunakan.',
    color: THEME.green,
  },
  {
    num: '02',
    title: 'Tanpa Login',
    desc: 'Tidak perlu daftar akun atau verifikasi email. Buka langsung pakai.',
    color: THEME.cyan,
  },
  {
    num: '03',
    title: 'Tanpa Limit',
    desc: 'Jalankan perintah sepuasnya tanpa batasan kuota dari VeckHub.',
    color: THEME.amber,
  },
];

export const Scene03Why: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.green} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'stretch',
          padding: '120px 64px 310px',
          gap: 34,
        }}
      >
        <div style={{textAlign: 'center', marginBottom: 16}}>
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 28,
              color: THEME.green,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Mengapa Harus VeckHub?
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
            3 Alasan Utama
            <br />
            <span style={{color: THEME.green}}>Langsung Pakai, Tanpa Ribet</span>
          </div>
        </div>

        {PILLARS.map((item, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (16 + idx * 32)),
            fps,
            config: {damping: 13, stiffness: 115},
          });
          return (
            <div
              key={item.num}
              style={{
                transform: `translateX(${(1 - p) * 90}px)`,
                opacity: p,
                background: `linear-gradient(135deg, ${THEME.bgPanel}, ${THEME.bgPanelDeep})`,
                border: `2px solid ${item.color}55`,
                borderLeft: `10px solid ${item.color}`,
                borderRadius: 26,
                padding: '32px 34px',
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
              }}
            >
              <div
                style={{
                  fontFamily: THEME.fontMono,
                  fontSize: 58,
                  fontWeight: 800,
                  color: item.color,
                  minWidth: 92,
                }}
              >
                {item.num}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: THEME.fontSans,
                    fontSize: 44,
                    fontWeight: 800,
                    color: THEME.white,
                    marginBottom: 8,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: THEME.fontSans,
                    fontSize: 29,
                    lineHeight: 1.4,
                    color: THEME.dim,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
