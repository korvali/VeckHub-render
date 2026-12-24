import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TerminalWindow} from '../components/TerminalWindow';
import {VeckHubLogo} from '../components/VeckHubLogo';

const SPECS = [
  {label: 'Kategori', value: 'UtilitiesApplication', color: '#22d3ee'},
  {label: 'Platform', value: 'Web Browser (HTML5 + JS)', color: '#4ade80'},
  {label: 'Instalasi', value: 'Tidak Perlu Unduh Berat', color: '#fbbf24'},
  {label: 'Alamat Resmi', value: 'https://www.veckhub.cc/', color: '#a855f7'},
];

export const Scene02Definisi: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 14, stiffness: 90}});
  const quoteText =
    'VeckHub merupakan terminal platform yang menyediakan berbagai macam tools untuk semua kalangan di dalam 1 aplikasi.';
  const charsShown = Math.floor(
    interpolate(frame, [28, 175], [0, quoteText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        padding: '105px 96px 175px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 64,
      }}
    >
      {/* Left: Definition Heading & Specs */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
          transform: `translateX(${interpolate(cardIn, [0, 1], [-50, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            color: '#22d3ee',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <span>❯</span>
          <span>definisi --resmi</span>
        </div>

        <h2
          style={{
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.08,
            color: '#f8fafc',
          }}
        >
          Apa Itu <span style={{color: '#22d3ee'}}>VeckHub</span>?
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
            marginTop: 10,
          }}
        >
          {SPECS.map((s, idx) => {
            const p = spring({
              frame: Math.max(0, frame - 40 - idx * 24),
              fps,
              config: {damping: 14},
            });
            return (
              <div
                key={s.label}
                style={{
                  background: 'rgba(11, 19, 41, 0.85)',
                  border: `1.5px solid ${s.color}44`,
                  borderRadius: 16,
                  padding: '20px 22px',
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontSize: 15,
                    color: 'rgba(226,232,240,0.55)',
                    fontFamily: 'var(--vh-font-mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                    marginBottom: 6,
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: s.color,
                    fontFamily: 'var(--vh-font-mono)',
                  }}
                >
                  {s.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Terminal Card */}
      <div
        style={{
          flex: 1.08,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.9, 1])})`,
        }}
      >
        <TerminalWindow width="100%" height={470} title="VeckHub — Definisi">
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14}}>
            <VeckHubLogo size={64} glow={false} spinRing={false} />
            <div>
              <div style={{color: '#22d3ee', fontSize: 26, fontWeight: 700}}>
                VeckHub WebApplication
              </div>
              <div style={{color: 'rgba(226,232,240,0.55)', fontSize: 18}}>
                Single-app terminal • Rp 0 (IDR)
              </div>
            </div>
          </div>

          <div style={{fontSize: 22, color: '#22d3ee'}}>
            ❯ <span style={{color: '#f8fafc'}}>cat tentang-veckhub.txt</span>
          </div>

          <div
            style={{
              marginTop: 10,
              padding: '22px 24px',
              background: 'rgba(34,211,238,0.06)',
              borderLeft: '4px solid #22d3ee',
              borderRadius: '0 12px 12px 0',
              fontSize: 26,
              lineHeight: 1.55,
              color: '#f1f5f9',
              minHeight: 180,
            }}
          >
            {quoteText.slice(0, charsShown)}
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 26,
                backgroundColor: '#22d3ee',
                marginLeft: 6,
                verticalAlign: 'middle',
                opacity: Math.sin(frame / 5) > 0 ? 1 : 0,
              }}
            />
          </div>

          <div style={{marginTop: 'auto', fontSize: 18, color: '#4ade80'}}>
            ✓ Langsung siap pakai tanpa download installer
          </div>
        </TerminalWindow>
      </div>
    </AbsoluteFill>
  );
};
