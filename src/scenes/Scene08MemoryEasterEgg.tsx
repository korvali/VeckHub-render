import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TerminalWindow} from '../components/TerminalWindow';
import {COLORS, FONTS} from '../theme';
import {CloudRain, Trash2, ArrowUp, ArrowDown, RotateCcw} from 'lucide-react';

export const Scene08MemoryEasterEgg: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});
  const rainActive = frame >= 150;
  const toastShow = frame >= 70 && frame < 230;

  const drops = useMemo(
    () =>
      Array.from({length: 64}, (_, i) => ({
        x: ((i * 37.3) % 98) + 1,
        offset: (i * 19.7) % 100,
        len: 12 + (i % 4) * 6,
        speed: 3.5 + (i % 5) * 1.1,
        opacity: 0.3 + (i % 3) * 0.2,
      })),
    []
  );

  const historyItems = [
    'help',
    'perintah',
    'echo Halo',
    'v ip',
    'VeckHub qr',
    'VeckHub base64',
    'VeckHub hash',
    'v uuid',
    'VeckHub json',
    'VeckHub --hujan +2',
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '104px 80px 148px 80px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 42,
      }}
    >
      {/* Left FIFO Memory Column */}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18, opacity: hS}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.amber, letterSpacing: 1.5}}>
          MEMORI FIFO &amp; EASTER EGG
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 50, fontWeight: 800, color: COLORS.text, lineHeight: 1.12}}>
          10 Riwayat Lokal &amp; <span style={{color: COLORS.cyan}}>Efek Hujan</span>
        </div>

        {/* 10 FIFO Slots */}
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 6}}>
          {historyItems.map((item, i) => {
            const isOldest = i === 0;
            const s = spring({frame: frame - (16 + i * 5), fps});
            return (
              <div
                key={item}
                style={{
                  padding: '9px 14px',
                  borderRadius: 10,
                  background: isOldest && toastShow ? 'rgba(251,191,36,0.14)' : 'rgba(11,19,41,0.85)',
                  border: `1px solid ${isOldest && toastShow ? COLORS.amber : 'rgba(34,211,238,0.22)'}`,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  color: isOldest && toastShow ? COLORS.amber : COLORS.textBody,
                  display: 'flex',
                  justifyContent: 'space-between',
                  opacity: s,
                }}
              >
                <span>{item}</span>
                <span style={{color: COLORS.textDim}}>#{i + 1}</span>
              </div>
            );
          })}
        </div>

        {/* Keyboard navigation pills */}
        <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6}}>
          {[
            {label: 'ArrowUp / Down', Icon: ArrowUp, color: COLORS.cyan},
            {label: 'Escape Batal', Icon: ArrowDown, color: COLORS.rose},
            {label: 'Pulihkan Sesi', Icon: RotateCcw, color: COLORS.green},
          ].map(({label, Icon, color}) => (
            <span
              key={label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 10,
                background: `${color}15`,
                border: `1px solid ${color}44`,
                fontFamily: FONTS.mono,
                fontSize: 14,
                color,
              }}
            >
              <Icon size={15} /> {label}
            </span>
          ))}
        </div>

        {/* Removal toast mockup */}
        {toastShow && (
          <div
            style={{
              padding: '12px 16px',
              borderRadius: 12,
              background: 'rgba(11,19,41,0.96)',
              border: '1px solid rgba(251,191,36,0.45)',
              borderLeft: `4px solid ${COLORS.amber}`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: FONTS.sans,
              fontSize: 16,
              color: COLORS.text,
              boxShadow: '0 10px 28px rgba(0,0,0,0.6)',
            }}
          >
            <Trash2 size={18} color={COLORS.amber} />
            <span>
              Memori penuh – perintah lama dihapus: <strong style={{color: COLORS.amber, fontFamily: FONTS.mono}}>help</strong>
            </span>
          </div>
        )}
      </div>

      {/* Right Terminal with Animated Rain Canvas Easter Egg */}
      <div style={{position: 'relative'}}>
        <TerminalWindow
          width={980}
          height={540}
          inputText="VeckHub --hujan +2"
          showCursor={Math.floor(frame / 14) % 2 === 0}
        >
          {/* Rain streaks overlay inside terminal! */}
          {rainActive && (
            <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden'}}>
              {drops.map((d, i) => {
                const topPct = ((d.offset + (frame - 150) * d.speed * 0.45) % 115) - 10;
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: `${d.x}%`,
                      top: `${topPct}%`,
                      width: 2,
                      height: d.len,
                      borderRadius: 2,
                      background: COLORS.cyan,
                      opacity: d.opacity,
                      transform: 'rotate(10deg)',
                      boxShadow: `0 0 8px ${COLORS.cyan}`,
                    }}
                  />
                );
              })}
            </div>
          )}

          <div style={{fontSize: 20, zIndex: 2}}>
            <span style={{color: COLORS.cyan}}>❯</span> <span style={{color: '#a5f3fc'}}>VeckHub --hujan +2</span>
          </div>

          <div style={{fontSize: 20, color: COLORS.text, fontWeight: 700, zIndex: 2, marginTop: 6}}>
            <span style={{color: COLORS.cyan}}>╭─</span> VeckHub — Hujan
          </div>

          <div style={{fontSize: 19, color: COLORS.text, zIndex: 2, display: 'flex', alignItems: 'center', gap: 10}}>
            <CloudRain size={22} color={COLORS.cyan} />
            <span>Hujan turun di terminal</span>
            <span style={{color: COLORS.textDim}}>– kecepatan 2x</span>
          </div>

          <div
            style={{
              marginTop: 22,
              padding: '16px 20px',
              borderRadius: 14,
              background: 'rgba(2,4,10,0.72)',
              border: '1px solid rgba(34,211,238,0.28)',
              zIndex: 2,
              fontSize: 17,
              color: COLORS.textBody,
              lineHeight: 1.7,
            }}
          >
            <div><span style={{color: COLORS.cyan}}>VeckHub --hujan</span> → kecepatan normal (1.0x)</div>
            <div><span style={{color: COLORS.cyan}}>VeckHub --hujan +2</span> → percepat ke 2.0x</div>
            <div><span style={{color: COLORS.cyan}}>VeckHub --hujan -0.5</span> → perlambat</div>
            <div><span style={{color: COLORS.rose}}>VeckHub --hujan stop</span> → hentikan hujan</div>
          </div>

          <div style={{marginTop: 14, fontSize: 15, color: COLORS.textDim, fontStyle: 'italic', zIndex: 2}}>
            // dipulihkan dari sesi sebelumnya – <span style={{color: COLORS.cyan, textDecoration: 'underline'}}>coba perintah ini kembali</span>
          </div>
        </TerminalWindow>
      </div>
    </AbsoluteFill>
  );
};
