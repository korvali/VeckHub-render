import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';
import {TerminalWindow} from '../components/TerminalWindow';

const COMMANDS = [
  {
    cmd: 'help',
    desc: 'Tutorial interaktif langkah demi langkah untuk pemula',
    color: THEME.cyan,
  },
  {
    cmd: 'perintah',
    desc: 'Tampilkan seluruh daftar tools yang tersedia',
    color: THEME.green,
  },
  {
    cmd: 'v ip',
    desc: 'Singkatan "v" = "VeckHub", cepat & praktis!',
    color: THEME.amber,
  },
  {
    cmd: 'echo Halo VeckHub!',
    desc: 'Uji perintah langsung + tombol Share tautan URL',
    color: THEME.sky,
  },
];

export const Scene06TerminalUx: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.cyan} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '120px 58px 310px',
          gap: 38,
        }}
      >
        <div style={{textAlign: 'center'}}>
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
            Cepat & Ramah Pemula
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
            Gak Paham IT?
            <br />
            <span style={{color: THEME.cyan}}>Tetap Gampang Dipakai</span>
          </div>
        </div>

        <TerminalWindow title="VeckHub — Commands">
          {COMMANDS.map((item, i) => {
            const p = spring({
              frame: Math.max(0, frame - (16 + i * 32)),
              fps,
              config: {damping: 14, stiffness: 120},
            });
            return (
              <div
                key={item.cmd}
                style={{
                  opacity: p,
                  transform: `translateX(${(1 - p) * 32}px)`,
                  padding: '20px 22px',
                  borderRadius: 16,
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: `1.5px solid ${item.color}40`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    fontFamily: THEME.fontMono,
                    fontSize: 30,
                    fontWeight: 700,
                    color: item.color,
                  }}
                >
                  ❯ {item.cmd}
                </div>
                <div
                  style={{
                    fontFamily: THEME.fontSans,
                    fontSize: 25,
                    color: THEME.dim,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            );
          })}
        </TerminalWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
