import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {VeckHubLogo} from '../components/VeckHubLogo';
import {COLORS, FONTS} from '../theme';
import {ArrowRight, Layers, Smartphone, Users, Code2, Cpu} from 'lucide-react';

export const Scene02Definition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerS = spring({frame, fps, config: {damping: 14}});
  const cardS = spring({frame: frame - 14, fps, config: {damping: 14}});
  const rebrandS = spring({frame: frame - 90, fps, config: {damping: 13}});

  const audiences = [
    {label: 'Pelajar', desc: 'Cepat tanpa instalasi', Icon: Users, color: COLORS.cyan},
    {label: 'Kreator', desc: 'Praktis di 1 tempat', Icon: Layers, color: COLORS.purple},
    {label: 'Pekerja', desc: 'Fokus & bebas tab', Icon: Smartphone, color: COLORS.green},
    {label: 'Developer', desc: 'Alur terminal familiar', Icon: Code2, color: COLORS.amber},
  ];

  const techBadges = ['HTML5', 'JavaScript', 'Web Browser', 'PWA Ready', 'Service Worker'];

  return (
    <AbsoluteFill
      style={{
        padding: '110px 88px 150px 88px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 32,
      }}
    >
      {/* Header */}
      <div style={{transform: `translateY(${interpolate(headerS, [0, 1], [24, 0])}px)`, opacity: headerS}}>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            color: COLORS.cyan,
            marginBottom: 8,
            letterSpacing: 1.5,
          }}
        >
          DEFINISI PLATFORM
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 60,
            fontWeight: 800,
            color: COLORS.text,
            lineHeight: 1.1,
          }}
        >
          Apa Itu <span style={{color: COLORS.cyan}}>VeckHub</span>?
        </div>
      </div>

      {/* Main Definition Card */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          padding: '34px 42px',
          borderRadius: 26,
          background: 'linear-gradient(135deg, rgba(11,19,41,0.92), rgba(6,13,31,0.92))',
          border: '1.5px solid rgba(34,211,238,0.28)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
          transform: `scale(${interpolate(cardS, [0, 1], [0.94, 1])})`,
          opacity: cardS,
        }}
      >
        <VeckHubLogo size={116} glow />
        <div style={{flex: 1}}>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 32,
              fontWeight: 600,
              color: COLORS.text,
              lineHeight: 1.4,
            }}
          >
            Terminal platform yang menyediakan{' '}
            <span style={{color: COLORS.cyan, fontWeight: 800}}>berbagai macam tools</span> untuk{' '}
            <span style={{color: COLORS.green, fontWeight: 800}}>semua kalangan</span> di dalam{' '}
            <span style={{color: COLORS.sky, fontWeight: 800}}>1 aplikasi</span> web.
          </div>

          <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18}}>
            {techBadges.map((b, i) => {
              const bs = spring({frame: frame - (32 + i * 7), fps});
              return (
                <span
                  key={b}
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    padding: '6px 14px',
                    borderRadius: 8,
                    background: 'rgba(34,211,238,0.1)',
                    border: '1px solid rgba(34,211,238,0.28)',
                    color: COLORS.cyan,
                    opacity: bs,
                    transform: `translateY(${interpolate(bs, [0, 1], [10, 0])}px)`,
                  }}
                >
                  {b}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Audience Row + Rebranding Banner */}
      <div style={{display: 'flex', gap: 24, alignItems: 'stretch'}}>
        <div style={{flex: 1.6, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16}}>
          {audiences.map(({label, desc, Icon, color}, idx) => {
            const s = spring({frame: frame - (50 + idx * 10), fps});
            return (
              <div
                key={label}
                style={{
                  padding: '22px 18px',
                  borderRadius: 18,
                  background: 'rgba(11,19,41,0.78)',
                  border: `1px solid ${color}40`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                  opacity: s,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `${color}1A`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={24} color={color} />
                </div>
                <div style={{fontFamily: FONTS.sans, fontSize: 22, fontWeight: 700, color: COLORS.text}}>
                  {label}
                </div>
                <div style={{fontFamily: FONTS.sans, fontSize: 15, color: COLORS.textMuted}}>
                  {desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* Korvali -> VeckHub evolution card */}
        <div
          style={{
            flex: 1,
            padding: '22px 26px',
            borderRadius: 18,
            background: 'rgba(168,85,247,0.1)',
            border: '1.5px solid rgba(168,85,247,0.35)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 12,
            opacity: rebrandS,
            transform: `translateX(${interpolate(rebrandS, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <Cpu size={22} color={COLORS.purple} />
            <span style={{fontFamily: FONTS.mono, fontSize: 15, color: COLORS.purple, fontWeight: 700}}>
              EVOLUSI & REBRANDING
            </span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONTS.mono, fontSize: 26, fontWeight: 800}}>
            <span style={{color: COLORS.textMuted, textDecoration: 'line-through'}}>Korvali</span>
            <ArrowRight size={24} color={COLORS.cyan} />
            <span style={{color: COLORS.cyan}}>VeckHub</span>
          </div>
          <div style={{fontFamily: FONTS.sans, fontSize: 16, color: COLORS.textBody, lineHeight: 1.45}}>
            Seluruh fungsi yang dibangun tetap dipertahankan tanpa perubahan dan kini berjalan penuh di{' '}
            <strong style={{color: COLORS.text}}>veckhub.cc</strong>.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
