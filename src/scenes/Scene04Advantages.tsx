import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {BadgeDollarSign, UserX, Gauge, Sparkles} from 'lucide-react';

export const Scene04Advantages: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerS = spring({frame, fps});

  const cards = [
    {
      num: '01',
      title: '100% Gratis & Tanpa Limit',
      desc: 'Tidak ada biaya tersembunyi, tidak ada langganan, dan bebas digunakan tanpa batas pemakaian.',
      badge: 'PRICE: 0 IDR',
      color: COLORS.green,
      Icon: BadgeDollarSign,
      delay: 18,
    },
    {
      num: '02',
      title: 'Tanpa Login Sama Sekali',
      desc: 'Buka langsung pakai. Tidak perlu registrasi email, verifikasi, atau mengingat password baru.',
      badge: 'ZERO AUTH',
      color: COLORS.cyan,
      Icon: UserX,
      delay: 42,
    },
    {
      num: '03',
      title: 'Super Ringan & Cepat',
      desc: 'Berjalan langsung di sisi browser (client-side) tanpa antrean atau beban server tambahan.',
      badge: 'INSTANT RUN',
      color: COLORS.sky,
      Icon: Gauge,
      delay: 66,
    },
    {
      num: '04',
      title: 'Nyaman untuk Semua Kalangan',
      desc: 'Tema gelap bernuansa cyan yang ramah di mata, responsif di HP & desktop, plus Mode AI.',
      badge: 'DARK CYAN UI',
      color: COLORS.purple,
      Icon: Sparkles,
      delay: 90,
    },
  ];

  return (
    <AbsoluteFill style={{padding: '110px 88px 150px 88px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 36}}>
      <div style={{opacity: headerS, transform: `translateY(${interpolate(headerS, [0, 1], [22, 0])}px)`}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.green, letterSpacing: 1.5, marginBottom: 8}}>
          KEUNGGULAN UTAMA
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 58, fontWeight: 800, color: COLORS.text}}>
          4 Alasan Kenapa Harus <span style={{color: COLORS.cyan}}>VeckHub</span>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26}}>
        {cards.map(({num, title, desc, badge, color, Icon, delay}, i) => {
          const s = spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 110}});
          const float = Math.sin(frame / 28 + i) * 3;
          return (
            <div
              key={num}
              style={{
                padding: '32px 34px',
                borderRadius: 24,
                background: 'linear-gradient(145deg, rgba(11,19,41,0.9), rgba(6,13,31,0.92))',
                border: `1.5px solid ${color}48`,
                boxShadow: `0 20px 50px rgba(0,0,0,0.55), 0 0 30px ${color}12`,
                transform: `translateY(${interpolate(s, [0, 1], [32, 0]) + float}px) scale(${interpolate(s, [0, 1], [0.94, 1])})`,
                opacity: s,
                display: 'flex',
                gap: 24,
                alignItems: 'flex-start',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 18,
                  right: 26,
                  fontFamily: FONTS.mono,
                  fontSize: 52,
                  fontWeight: 900,
                  color: `${color}18`,
                }}
              >
                {num}
              </div>

              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  background: `${color}1C`,
                  border: `1px solid ${color}55`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={34} color={color} />
              </div>

              <div style={{flex: 1, zIndex: 1}}>
                <span
                  style={{
                    display: 'inline-block',
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color,
                    background: `${color}18`,
                    padding: '4px 10px',
                    borderRadius: 6,
                    marginBottom: 10,
                    letterSpacing: 0.8,
                  }}
                >
                  {badge}
                </span>
                <div style={{fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: COLORS.text, marginBottom: 8}}>
                  {title}
                </div>
                <div style={{fontFamily: FONTS.sans, fontSize: 19, color: COLORS.textBody, lineHeight: 1.45}}>
                  {desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
