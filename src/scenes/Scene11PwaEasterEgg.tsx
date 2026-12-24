import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TerminalWindow} from '../components/TerminalWindow';
import {RainEffect} from '../components/RainEffect';

const LEGAL_POINTS = [
  {num: '1', title: 'Konten', desc: 'Tanpa server penyimpanan; koneksi pihak ketiga tunduk pada kebijakannya.'},
  {num: '2', title: 'Tanpa Peringatan', desc: 'Patuh hukum Indonesia; hak hapus tool melanggar hak cipta atau penipuan.'},
  {num: '3', title: 'Kontrol Data', desc: 'Kredensial disimpan lokal di browser, penuh di bawah kendali pengguna.'},
  {num: '4', title: 'Perjanjian', desc: 'Dilarang memakai VeckHub untuk spam, scam, atau phishing.'},
];

export const Scene11PwaEasterEgg: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const leftIn = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill
      style={{
        padding: '105px 96px 175px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 48,
      }}
    >
      {/* Left: Terminal with Live Cyan Rain Easter Egg */}
      <div
        style={{
          flex: 1.05,
          transform: `scale(${interpolate(leftIn, [0, 1], [0.92, 1])})`,
        }}
      >
        <TerminalWindow width="100%" height={495} title="VeckHub — Easter Egg Hujan">
          <RainEffect speed={1.8} count={70} opacity={0.8} />
          <div style={{position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{fontSize: 23}}>
              <span style={{color: '#22d3ee', fontWeight: 700}}>❯ </span>
              <span style={{color: '#a5f3fc'}}>VeckHub --hujan +2</span>
            </div>
            <div style={{fontSize: 22, color: '#f8fafc', fontWeight: 700}}>
              <span style={{color: '#22d3ee'}}>╭─ </span>VeckHub — Hujan
            </div>
            <div style={{fontSize: 21, color: '#e2e8f0'}}>
              <span style={{color: '#22d3ee'}}>│ ● </span>
              Hujan turun di terminal <span style={{color: 'rgba(226,232,240,0.6)'}}>– kecepatan 2x</span>
            </div>

            <div
              style={{
                marginTop: 22,
                background: 'rgba(2,4,10,0.72)',
                border: '1px solid rgba(34,211,238,0.35)',
                borderRadius: 14,
                padding: '18px 20px',
                fontSize: 18,
                lineHeight: 1.65,
                color: '#cbd5e1',
              }}
            >
              <div><strong style={{color: '#22d3ee'}}>VeckHub --hujan</strong> → kecepatan normal 1.0x</div>
              <div><strong style={{color: '#4ade80'}}>VeckHub --hujan +2</strong> → percepat animasi</div>
              <div><strong style={{color: '#fbbf24'}}>VeckHub --hujan -1</strong> → perlambat animasi</div>
              <div><strong style={{color: '#fb7185'}}>VeckHub --hujan stop</strong> → hentikan hujan</div>
            </div>

            <div
              style={{
                marginTop: 8,
                padding: '14px 18px',
                borderRadius: 12,
                background: 'rgba(18,107,255,0.16)',
                border: '1px solid rgba(56,189,248,0.4)',
                fontSize: 18,
                color: '#bae6fd',
              }}
            >
              📱 <strong>PWA Ready</strong>: manifest.json + sw.js — siap di-install di HP &amp; Desktop
            </div>
          </div>
        </TerminalWindow>
      </div>

      {/* Right: Korvali Transition & 4-Point Legal Disclaimer */}
      <div style={{flex: 0.95, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div
          style={{
            background: 'rgba(34,211,238,0.09)',
            border: '1.5px solid rgba(34,211,238,0.38)',
            borderRadius: 16,
            padding: '18px 22px',
          }}
        >
          <div style={{fontFamily: 'var(--vh-font-mono)', fontSize: 15, color: '#22d3ee', fontWeight: 700}}>
            ● TRANSISI KORVALI → VECKHUB
          </div>
          <div style={{fontSize: 20, color: '#f1f5f9', marginTop: 6, lineHeight: 1.45}}>
            Seluruh hal yang dibangun di Korvali tetap dipertahankan dan kini kembali sebagai VeckHub tanpa perubahan fungsi.
          </div>
        </div>

        <div style={{fontSize: 30, fontWeight: 800, color: '#f8fafc', marginTop: 4}}>
          Disclaimer Transparan <span style={{color: '#fbbf24'}}>(4 Poin)</span>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          {LEGAL_POINTS.map((lp, idx) => {
            const p = spring({
              frame: Math.max(0, frame - 60 - idx * 35),
              fps,
              config: {damping: 14},
            });
            return (
              <div
                key={lp.num}
                style={{
                  background: 'rgba(11,19,41,0.88)',
                  border: '1px solid rgba(251,191,36,0.28)',
                  borderRadius: 14,
                  padding: '14px 18px',
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [30, 0])}px)`,
                }}
              >
                <div style={{fontSize: 20, fontWeight: 700, color: '#fbbf24'}}>
                  {lp.num}. {lp.title}
                </div>
                <div style={{fontSize: 18, color: 'rgba(226,232,240,0.72)', marginTop: 4, lineHeight: 1.4}}>
                  {lp.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
