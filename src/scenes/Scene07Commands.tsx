import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TerminalWindow} from '../components/TerminalWindow';
import {COLORS, FONTS} from '../theme';
import {Share2, Check, TerminalSquare} from 'lucide-react';

export const Scene07Commands: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});
  const termS = spring({frame: frame - 14, fps});

  const cmds = [
    {cmd: 'perintah', desc: 'Daftar semua tools dari command.json', color: COLORS.cyan},
    {cmd: 'help', desc: 'Tutorial interaktif untuk pemula', color: COLORS.sky},
    {cmd: 'clear', desc: 'Bersihkan layar & riwayat lokal', color: COLORS.amber},
    {cmd: 'echo <teks>', desc: 'Tampilkan ulang teks di terminal', color: COLORS.green},
    {cmd: 'VeckHub <tool>', desc: 'Jalankan tool tertentu', color: COLORS.purple},
    {cmd: 'v <tool>', desc: 'Singkatan cepat (cth: v ip)', color: COLORS.cyan},
  ];

  const shareGlow = frame >= 240;

  return (
    <AbsoluteFill
      style={{
        padding: '106px 80px 148px 80px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 44,
      }}
    >
      {/* Left Terminal demo */}
      <div style={{transform: `scale(${interpolate(termS, [0, 1], [0.92, 1])})`, opacity: termS}}>
        <TerminalWindow
          width={980}
          height={540}
          inputText={frame < 150 ? 'perintah' : 'v ip'}
          showCursor={Math.floor(frame / 14) % 2 === 0}
        >
          <div style={{fontSize: 19}}>
            <span style={{color: COLORS.cyan}}>❯</span> <span style={{color: '#a5f3fc'}}>perintah</span>
          </div>
          <div style={{fontSize: 19, color: COLORS.text, fontWeight: 700}}>
            <span style={{color: COLORS.cyan}}>╭─</span> VeckHub — Commands
          </div>

          {cmds.slice(0, 4).map((c, i) => {
            const s = spring({frame: frame - (28 + i * 14), fps});
            return (
              <div key={c.cmd} style={{fontSize: 18, opacity: s, display: 'flex', gap: 10}}>
                <span style={{color: COLORS.cyan}}>├</span>
                <span style={{color: c.color, fontWeight: 700, minWidth: 165}}>{c.cmd}</span>
                <span style={{color: COLORS.textDim}}>→</span>
                <span style={{color: COLORS.textMuted}}>{c.desc}</span>
              </div>
            );
          })}

          {frame >= 150 && (
            <div style={{marginTop: 18, fontSize: 19}}>
              <span style={{color: COLORS.cyan}}>❯</span> <span style={{color: '#a5f3fc'}}>v ip</span>
              <span style={{color: COLORS.textDim, fontSize: 14, marginLeft: 12}}>(= VeckHub ip)</span>
            </div>
          )}

          {frame >= 180 && (
            <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, flexWrap: 'wrap'}}>
              <span style={{color: COLORS.text, fontWeight: 700}}>veckhub ip</span>
              <span style={{color: COLORS.cyan}}>berhasil dijalankan</span>
              <Check size={18} color={COLORS.green} />
              <span
                style={{
                  marginLeft: 8,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: shareGlow ? '#2563eb' : '#1f242c',
                  color: shareGlow ? '#fff' : '#58a6ff',
                  border: `1px solid ${shareGlow ? '#60a5fa' : '#30363d'}`,
                  padding: '3px 10px',
                  borderRadius: 6,
                  fontSize: 14,
                  boxShadow: shareGlow ? '0 0 18px rgba(59,130,246,0.7)' : 'none',
                }}
              >
                <Share2 size={14} /> {shareGlow ? 'Disalin!' : 'Share'}
              </span>
            </div>
          )}

          {frame >= 220 && (
            <div
              style={{
                marginTop: 6,
                padding: '10px 14px',
                borderRadius: 10,
                background: 'rgba(56,189,248,0.1)',
                border: '1px solid rgba(56,189,248,0.35)',
                fontSize: 15,
                color: COLORS.sky,
              }}
            >
              https://www.veckhub.cc/jalankan?perintah=ip
            </div>
          )}
        </TerminalWindow>
      </div>

      {/* Right Shortcut Cheatsheet */}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18, opacity: hS}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.cyan, letterSpacing: 1.5}}>
          PERINTAH INTI
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 50, fontWeight: 800, color: COLORS.text, lineHeight: 1.12}}>
          Ketik Cepat &amp; <span style={{color: COLORS.green}}>Bagikan</span> Instan
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8}}>
          {cmds.map((c, i) => {
            const s = spring({frame: frame - (40 + i * 10), fps});
            return (
              <div
                key={c.cmd}
                style={{
                  padding: '14px 18px',
                  borderRadius: 14,
                  background: 'rgba(11,19,41,0.82)',
                  border: `1px solid ${c.color}38`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [20, 0])}px)`,
                }}
              >
                <TerminalSquare size={22} color={c.color} />
                <div>
                  <div style={{fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: c.color}}>
                    {c.cmd}
                  </div>
                  <div style={{fontFamily: FONTS.sans, fontSize: 15, color: COLORS.textMuted}}>{c.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
