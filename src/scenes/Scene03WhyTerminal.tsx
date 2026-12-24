import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {XCircle, CheckCircle2, Zap, LayoutGrid, Terminal} from 'lucide-react';

export const Scene03WhyTerminal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});
  const leftS = spring({frame: frame - 18, fps, config: {damping: 14}});
  const rightS = spring({frame: frame - 36, fps, config: {damping: 13}});

  const oldCons = [
    'Harus buka belasan tab browser',
    'Menu bertumpuk & banyak klik berlapis',
    'Pop-up & tampilan berat memperlambat fokus',
    'Harus install atau daftar di tiap situs',
  ];

  const vhPros = [
    'Satu baris perintah untuk semua tools',
    'Ketik → Tekan Enter → Hasil langsung muncul',
    'Ringan, cepat, dan bebas gangguan visual',
    'Responsif di desktop maupun ponsel',
  ];

  const typedDemo = 'VeckHub ip';
  const chars = Math.min(typedDemo.length, Math.max(0, Math.floor((frame - 70) / 5)));

  return (
    <AbsoluteFill style={{padding: '110px 88px 150px 88px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34}}>
      <div style={{opacity: hS, transform: `translateY(${interpolate(hS, [0, 1], [20, 0])}px)`}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.amber, letterSpacing: 1.5, marginBottom: 8}}>
          MENGAPA HARUS TERMINAL?
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 58, fontWeight: 800, color: COLORS.text}}>
          Lebih <span style={{color: COLORS.cyan}}>Cepat</span> &amp; <span style={{color: COLORS.green}}>Fokus</span> Tanpa Gangguan
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34}}>
        {/* Traditional Website Card */}
        <div
          style={{
            padding: '32px 34px',
            borderRadius: 24,
            background: 'rgba(251, 113, 133, 0.06)',
            border: '1.5px solid rgba(251, 113, 133, 0.35)',
            transform: `translateX(${interpolate(leftS, [0, 1], [-40, 0])}px)`,
            opacity: leftS,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{padding: 12, borderRadius: 14, background: 'rgba(251,113,133,0.16)'}}>
              <LayoutGrid size={30} color={COLORS.rose} />
            </div>
            <div>
              <div style={{fontFamily: FONTS.sans, fontSize: 30, fontWeight: 800, color: COLORS.rose}}>
                Website Tradisional
              </div>
              <div style={{fontFamily: FONTS.mono, fontSize: 15, color: COLORS.textMuted}}>
                Lambat &amp; Penuh Distraksi
              </div>
            </div>
          </div>

          {/* Visual messy tabs bar */}
          <div style={{display: 'flex', gap: 6, flexWrap: 'wrap', padding: 12, borderRadius: 12, background: 'rgba(0,0,0,0.4)'}}>
            {['Tab 1', 'Tab 2', 'Login...', 'Popup!', 'Ads', 'Menu A', 'Tab 7', 'Tab 8'].map((t, i) => (
              <span
                key={t}
                style={{
                  fontSize: 13,
                  fontFamily: FONTS.mono,
                  padding: '5px 10px',
                  borderRadius: 6,
                  background: i === 3 ? 'rgba(251,113,133,0.28)' : 'rgba(255,255,255,0.08)',
                  color: i === 3 ? COLORS.rose : COLORS.textMuted,
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
            {oldCons.map((item, i) => {
              const is = spring({frame: frame - (40 + i * 12), fps});
              return (
                <div key={item} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: is}}>
                  <XCircle size={22} color={COLORS.rose} />
                  <span style={{fontFamily: FONTS.sans, fontSize: 21, color: COLORS.textBody}}>{item}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* VeckHub Terminal Card */}
        <div
          style={{
            padding: '32px 34px',
            borderRadius: 24,
            background: 'linear-gradient(145deg, rgba(11,19,41,0.92), rgba(6,13,31,0.92))',
            border: '2px solid rgba(34, 211, 238, 0.5)',
            boxShadow: '0 0 44px rgba(34,211,238,0.14)',
            transform: `translateX(${interpolate(rightS, [0, 1], [40, 0])}px)`,
            opacity: rightS,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{padding: 12, borderRadius: 14, background: 'rgba(34,211,238,0.16)'}}>
              <Terminal size={30} color={COLORS.cyan} />
            </div>
            <div>
              <div style={{fontFamily: FONTS.sans, fontSize: 30, fontWeight: 800, color: COLORS.cyan}}>
                VeckHub Terminal
              </div>
              <div style={{fontFamily: FONTS.mono, fontSize: 15, color: COLORS.green, display: 'flex', alignItems: 'center', gap: 6}}>
                <Zap size={14} /> Satu Input, Langsung Jalan
              </div>
            </div>
          </div>

          {/* Clean single prompt demo */}
          <div
            style={{
              padding: '16px 20px',
              borderRadius: 12,
              background: 'rgba(2,4,10,0.8)',
              border: '1px solid rgba(34,211,238,0.35)',
              fontFamily: FONTS.mono,
              fontSize: 22,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span style={{color: COLORS.cyan, fontWeight: 700}}>❯</span>
            <span style={{color: COLORS.text}}>{typedDemo.slice(0, chars)}</span>
            <span style={{width: 10, height: 22, background: COLORS.cyan, opacity: Math.floor(frame / 14) % 2 === 0 ? 1 : 0.2}} />
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
            {vhPros.map((item, i) => {
              const is = spring({frame: frame - (55 + i * 12), fps});
              return (
                <div key={item} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: is}}>
                  <CheckCircle2 size={22} color={COLORS.green} />
                  <span style={{fontFamily: FONTS.sans, fontSize: 21, color: COLORS.text}}>{item}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
