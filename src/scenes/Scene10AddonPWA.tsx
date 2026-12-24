import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {Puzzle, RefreshCw, Square, Download, Smartphone, Wifi} from 'lucide-react';

export const Scene10AddonPWA: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});
  const card1 = spring({frame: frame - 18, fps});
  const card2 = spring({frame: frame - 42, fps});

  const addons = [
    {name: 'Custom Commands Pack', status: 'Aktif', color: COLORS.green},
    {name: 'Extra Utilities Module', status: 'Aktif', color: COLORS.green},
    {name: 'Sync Loader Plugin', status: 'Memuat...', color: COLORS.amber},
    {name: 'Legacy Beta Extension', status: 'Nonaktif', color: COLORS.textMuted},
  ];

  return (
    <AbsoluteFill style={{padding: '110px 88px 150px 88px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34}}>
      <div style={{opacity: hS, transform: `translateY(${interpolate(hS, [0, 1], [20, 0])}px)`}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.green, letterSpacing: 1.5, marginBottom: 8}}>
          ADD-ON &amp; DUKUNGAN PWA
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 56, fontWeight: 800, color: COLORS.text}}>
          Modular, Ringan, &amp; Terasa Seperti <span style={{color: COLORS.cyan}}>Aplikasi Native</span>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 34, alignItems: 'stretch'}}>
        {/* Add-on Dropdown Mockup */}
        <div
          style={{
            padding: '28px 30px',
            borderRadius: 24,
            background: `linear-gradient(145deg, ${COLORS.bgPanel}, ${COLORS.bgPanelDark})`,
            border: '1.5px solid rgba(74,222,128,0.4)',
            boxShadow: '0 22px 60px rgba(0,0,0,0.65)',
            opacity: card1,
            transform: `translateY(${interpolate(card1, [0, 1], [26, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottom: '1px solid rgba(34,211,238,0.14)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <Puzzle size={26} color={COLORS.green} />
              <span style={{fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: COLORS.green}}>
                Menu Add-on
              </span>
              <span style={{background: COLORS.green, color: '#02040a', fontFamily: FONTS.mono, fontSize: 14, fontWeight: 800, padding: '2px 9px', borderRadius: 999}}>
                2 Aktif
              </span>
            </div>
            <div style={{padding: 8, borderRadius: 8, background: 'rgba(34,211,238,0.12)'}}>
              <RefreshCw size={18} color={COLORS.cyan} style={{transform: `rotate(${frame * 1.4}deg)`}} />
            </div>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            {addons.map((a, i) => {
              const s = spring({frame: frame - (32 + i * 12), fps});
              return (
                <div
                  key={a.name}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 12,
                    background: a.status === 'Aktif' ? 'rgba(74,222,128,0.08)' : 'rgba(2,4,10,0.55)',
                    border: `1px solid ${a.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: s,
                  }}
                >
                  <span style={{fontFamily: FONTS.sans, fontSize: 19, fontWeight: 600, color: COLORS.text}}>{a.name}</span>
                  <span style={{fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: a.color, padding: '4px 10px', borderRadius: 999, background: `${a.color}18`}}>
                    {a.status}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 6,
              padding: '12px',
              borderRadius: 12,
              background: 'rgba(251,113,133,0.14)',
              border: '1px solid rgba(251,113,133,0.45)',
              color: COLORS.rose,
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Square size={15} /> Hentikan Semua Add-on
          </div>
        </div>

        {/* PWA & Service Worker Card */}
        <div
          style={{
            padding: '32px 34px',
            borderRadius: 24,
            background: 'linear-gradient(145deg, rgba(18,107,255,0.14), rgba(11,19,41,0.92))',
            border: '1.5px solid rgba(56,189,248,0.4)',
            opacity: card2,
            transform: `translateY(${interpolate(card2, [0, 1], [26, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <div style={{fontFamily: FONTS.mono, fontSize: 16, color: COLORS.sky, fontWeight: 700, marginBottom: 10}}>
              PWA &amp; SERVICE WORKER
            </div>
            <div style={{fontFamily: FONTS.sans, fontSize: 34, fontWeight: 800, color: COLORS.text, lineHeight: 1.2}}>
              Registrasi Otomatis di Latar Belakang
            </div>
            <div style={{fontFamily: FONTS.mono, fontSize: 15, color: COLORS.cyan, marginTop: 14, padding: '12px 16px', borderRadius: 12, background: 'rgba(2,4,10,0.7)', border: '1px solid rgba(34,211,238,0.2)'}}>
              [VeckHub] SW terdaftar. Scope: ./
            </div>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
            {[
              {label: 'Bisa di-add ke Home Screen', Icon: Download, color: COLORS.cyan},
              {label: 'Tampilan responsif HP & Desktop', Icon: Smartphone, color: COLORS.green},
              {label: 'Akses cepat & update otomatis', Icon: Wifi, color: COLORS.sky},
            ].map(({label, Icon, color}) => (
              <div key={label} style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{padding: 10, borderRadius: 12, background: `${color}1C`}}>
                  <Icon size={22} color={color} />
                </div>
                <span style={{fontFamily: FONTS.sans, fontSize: 20, color: COLORS.text}}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
