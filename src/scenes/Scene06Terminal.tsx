import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {TerminalWindow} from '../components/TerminalWindow';

const LINES = [
  {at: 18, type: 'cmd', text: 'help'},
  {at: 52, type: 'title', text: '╭─ VeckHub — Tutorial'},
  {at: 86, type: 'dim', text: '│ Halo! Selamat datang di VeckHub.'},
  {at: 125, type: 'dim', text: '│ 1. Ketik perintah  2. Tekan Enter  3. Hasil langsung muncul!'},
  {at: 180, type: 'cmd', text: 'echo Halo VeckHub!'},
  {at: 215, type: 'white', text: 'Halo VeckHub!'},
  {at: 242, type: 'green', text: '│ ✓ Berhasil! Perintah VALID langsung menampilkan output.'},
  {at: 300, type: 'cmd', text: 'perintah'},
  {at: 334, type: 'title', text: '╭─ VeckHub — Commands'},
  {at: 360, type: 'list', cmd: 'perintah', desc: 'Tampilkan daftar perintah yang tersedia'},
  {at: 388, type: 'list', cmd: 'help', desc: 'Tutorial interaktif untuk pemula'},
  {at: 416, type: 'list', cmd: 'clear', desc: 'Menghapus seluruh perintah yang dijalankan'},
  {at: 444, type: 'list', cmd: 'echo', desc: 'Memunculkan teks di terminal'},
  {at: 486, type: 'rose', text: '✕ Tidak dapat menemukan perintah  halo dunia'},
  {at: 522, type: 'amber', text: '⚠ Pesan warna jelas: sukses hijau, peringatan kuning, error merah.'},
];

export const Scene06Terminal: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        padding: '100px 96px 175px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 26,
      }}
    >
      <div style={{textAlign: 'center'}}>
        <h2 style={{fontSize: 58, fontWeight: 900, color: '#f8fafc'}}>
          Antarmuka <span style={{color: '#22d3ee'}}>Terminal</span> yang Ramah Pemula
        </h2>
        <div style={{fontSize: 24, color: 'rgba(226,232,240,0.68)', marginTop: 6}}>
          Tutorial interaktif beranimasi langsung di layar — cukup ketik <code style={{color: '#22d3ee'}}>help</code>
        </div>
      </div>

      <TerminalWindow width={1440} height={545} title="VeckHub — Live Demo Terminal">
        <div style={{display: 'flex', flexDirection: 'column', gap: 9, fontSize: 22, lineHeight: 1.4}}>
          {LINES.filter((l) => frame >= l.at).map((l, idx) => {
            const op = interpolate(frame, [l.at, l.at + 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            if (l.type === 'cmd') {
              return (
                <div key={idx} style={{opacity: op}}>
                  <span style={{color: '#22d3ee', fontWeight: 700}}>❯ </span>
                  <span style={{color: '#a5f3fc'}}>{l.text}</span>
                </div>
              );
            }
            if (l.type === 'title') {
              return (
                <div key={idx} style={{opacity: op, color: '#f8fafc', fontWeight: 700}}>
                  <span style={{color: '#22d3ee'}}>{l.text?.slice(0, 2)}</span>
                  {l.text?.slice(2)}
                </div>
              );
            }
            if (l.type === 'list') {
              return (
                <div key={idx} style={{opacity: op}}>
                  <span style={{color: '#22d3ee'}}>├ </span>
                  <span style={{color: '#22d3ee', display: 'inline-block', width: 150}}>{l.cmd}</span>
                  <span style={{color: 'rgba(255,255,255,0.4)'}}>→ </span>
                  <span style={{color: 'rgba(226,232,240,0.72)'}}>{l.desc}</span>
                </div>
              );
            }
            const colorMap: Record<string, string> = {
              dim: 'rgba(226,232,240,0.62)',
              white: '#f8fafc',
              green: '#4ade80',
              rose: '#fb7185',
              amber: '#fbbf24',
            };
            return (
              <div key={idx} style={{opacity: op, color: colorMap[l.type] || '#f8fafc'}}>
                {l.text}
              </div>
            );
          })}
        </div>

        {/* Fake live cursor prompt */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 14,
            borderTop: '1px solid rgba(34,211,238,0.14)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 22,
          }}
        >
          <span style={{color: '#22d3ee'}}>❯</span>
          <span style={{color: 'rgba(255,255,255,0.35)'}}>Ketik perintah disini...</span>
          <span
            style={{
              width: 11,
              height: 24,
              background: '#22d3ee',
              opacity: Math.sin(frame / 5) > 0 ? 1 : 0,
            }}
          />
        </div>
      </TerminalWindow>
    </AbsoluteFill>
  );
};
