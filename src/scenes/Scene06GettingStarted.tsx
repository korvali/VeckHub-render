import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TerminalWindow} from '../components/TerminalWindow';
import {COLORS, FONTS} from '../theme';
import {Check, X, Keyboard} from 'lucide-react';

export const Scene06GettingStarted: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});
  const termS = spring({frame: frame - 12, fps, config: {damping: 14}});

  const typed = frame < 80 ? 'help'.slice(0, Math.max(0, Math.floor((frame - 22) / 6))) : 've';
  const showAuto = frame >= 260;

  return (
    <AbsoluteFill
      style={{
        padding: '104px 80px 148px 80px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 44,
      }}
    >
      {/* Left guide steps */}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22, opacity: hS}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.cyan, letterSpacing: 1.5}}>
          TUTORIAL PEMULA
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 52, fontWeight: 800, color: COLORS.text, lineHeight: 1.12}}>
          Mulai dengan Ketik <span style={{color: COLORS.cyan, fontFamily: FONTS.mono}}>help</span>
        </div>

        {[
          {step: '1', text: 'Ketik perintah di baris input bawah'},
          {step: '2', text: 'Tekan Enter untuk menjalankan'},
          {step: '3', text: 'Lihat hasil & tutorial beranimasi di layar'},
        ].map((item, i) => {
          const s = spring({frame: frame - (20 + i * 18), fps});
          return (
            <div
              key={item.step}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '16px 20px',
                borderRadius: 16,
                background: 'rgba(11,19,41,0.82)',
                border: '1px solid rgba(34,211,238,0.22)',
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [-22, 0])}px)`,
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: COLORS.cyan,
                  color: '#02040a',
                  fontFamily: FONTS.mono,
                  fontWeight: 900,
                  fontSize: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.step}
              </span>
              <span style={{fontFamily: FONTS.sans, fontSize: 21, color: COLORS.text}}>{item.text}</span>
            </div>
          );
        })}

        {/* Auto-suggest tip */}
        <div
          style={{
            marginTop: 6,
            padding: '16px 20px',
            borderRadius: 16,
            background: 'rgba(251,191,36,0.1)',
            border: '1px solid rgba(251,191,36,0.38)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            opacity: interpolate(frame, [160, 185], [0, 1], {extrapolateRight: 'clamp'}),
          }}
        >
          <Keyboard size={28} color={COLORS.amber} />
          <div style={{fontFamily: FONTS.sans, fontSize: 18, color: COLORS.textBody, lineHeight: 1.4}}>
            Ketik <strong style={{color: COLORS.amber, fontFamily: FONTS.mono}}>ve</strong> → otomatis
            disarankan menjadi <strong style={{color: COLORS.cyan, fontFamily: FONTS.mono}}>VeckHub </strong>!
          </div>
        </div>
      </div>

      {/* Right animated VeckHub Terminal */}
      <div style={{transform: `scale(${interpolate(termS, [0, 1], [0.92, 1])})`, opacity: termS}}>
        <TerminalWindow
          width={980}
          height={540}
          inputText={showAuto ? 'VeckHub ' : typed || 'Ketik perintah disini...'}
          showCursor={Math.floor(frame / 14) % 2 === 0}
        >
          <div style={{fontSize: 18, color: COLORS.textDim}}>
            ● Baru datang kesini? ketik <span style={{color: COLORS.cyan}}>help</span> untuk lihat tutorial.
          </div>

          {frame >= 55 && (
            <div style={{fontSize: 20, marginTop: 6}}>
              <span style={{color: COLORS.cyan}}>❯</span> <span style={{color: '#a5f3fc'}}>help</span>
            </div>
          )}

          {frame >= 70 && (
            <div style={{fontSize: 20, color: COLORS.text, fontWeight: 700}}>
              <span style={{color: COLORS.cyan}}>╭─</span> VeckHub — Tutorial
            </div>
          )}

          {frame >= 95 && (
            <div style={{fontSize: 18, color: COLORS.amber, fontWeight: 700, marginTop: 6}}>
              <span style={{color: COLORS.cyan}}>├─</span> CONTOH 1 — Perintah yang valid
            </div>
          )}

          {frame >= 115 && (
            <div style={{fontSize: 19, paddingLeft: 20}}>
              <span style={{color: COLORS.cyan}}>❯</span> <span style={{color: '#a5f3fc'}}>echo Halo VeckHub!</span>
            </div>
          )}

          {frame >= 135 && (
            <div style={{fontSize: 19, paddingLeft: 20, color: '#fff', fontWeight: 600}}>
              Halo VeckHub!
            </div>
          )}

          {frame >= 150 && (
            <div style={{fontSize: 18, paddingLeft: 20, color: COLORS.green, display: 'flex', alignItems: 'center', gap: 8}}>
              <Check size={18} /> Berhasil! Teks muncul di bawah perintah tadi.
            </div>
          )}

          {frame >= 195 && (
            <div style={{fontSize: 18, color: COLORS.amber, fontWeight: 700, marginTop: 10}}>
              <span style={{color: COLORS.cyan}}>├─</span> CONTOH 2 — Perintah tidak valid
            </div>
          )}

          {frame >= 215 && (
            <div style={{fontSize: 19, paddingLeft: 20}}>
              <span style={{color: COLORS.cyan}}>❯</span> <span style={{color: '#a5f3fc'}}>halo dunia</span>
            </div>
          )}

          {frame >= 235 && (
            <div style={{fontSize: 18, paddingLeft: 20, color: COLORS.rose, display: 'flex', alignItems: 'center', gap: 8}}>
              <X size={18} /> Tidak dapat menemukan perintah <span style={{color: COLORS.textMuted}}>halo dunia</span>
            </div>
          )}
        </TerminalWindow>
      </div>
    </AbsoluteFill>
  );
};
