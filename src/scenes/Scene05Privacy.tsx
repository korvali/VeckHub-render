import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {Monitor, ShieldCheck, ServerOff, Cloud, Lock, ArrowRight} from 'lucide-react';

export const Scene05Privacy: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});
  const n1 = spring({frame: frame - 18, fps});
  const n2 = spring({frame: frame - 42, fps});
  const n3 = spring({frame: frame - 66, fps});

  const packetPos = (frame * 2.2) % 100;

  return (
    <AbsoluteFill style={{padding: '110px 88px 150px 88px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 38}}>
      <div style={{opacity: hS, transform: `translateY(${interpolate(hS, [0, 1], [22, 0])}px)`}}>
        <div style={{fontFamily: FONTS.mono, fontSize: 18, color: COLORS.sky, letterSpacing: 1.5, marginBottom: 8}}>
          ARSITEKTUR PRIVASI
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 58, fontWeight: 800, color: COLORS.text}}>
          100% <span style={{color: COLORS.cyan}}>Client-Side</span> — Tanpa Server Penyimpanan
        </div>
      </div>

      {/* Interactive Flow Diagram */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          padding: '44px 48px',
          borderRadius: 28,
          background: 'rgba(11,19,41,0.78)',
          border: '1.5px solid rgba(56,189,248,0.28)',
          position: 'relative',
        }}
      >
        {/* Node 1: User Browser */}
        <div
          style={{
            width: 380,
            padding: '30px 26px',
            borderRadius: 22,
            background: 'rgba(34,211,238,0.1)',
            border: '2px solid rgba(34,211,238,0.5)',
            transform: `scale(${n1})`,
            opacity: n1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 12,
          }}
        >
          <Monitor size={52} color={COLORS.cyan} />
          <div style={{fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: COLORS.text}}>
            Browser Kamu
          </div>
          <div style={{fontFamily: FONTS.sans, fontSize: 17, color: COLORS.textBody, lineHeight: 1.4}}>
            Semua eksekusi tools, riwayat, &amp; API Key tersimpan <strong>lokal di perangkatmu</strong>.
          </div>
          <span style={{fontFamily: FONTS.mono, fontSize: 13, color: COLORS.green, padding: '4px 12px', borderRadius: 999, background: 'rgba(74,222,128,0.16)'}}>
            localStorage · Offline Ready
          </span>
        </div>

        {/* Center arrow & bypassed VeckHub server */}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, opacity: n2}}>
          {/* Top direct encrypted channel */}
          <div style={{width: '100%', position: 'relative', height: 34, display: 'flex', alignItems: 'center'}}>
            <div style={{width: '100%', height: 4, background: 'rgba(74,222,128,0.28)', borderRadius: 4}} />
            <div
              style={{
                position: 'absolute',
                left: `${packetPos}%`,
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: COLORS.green,
                boxShadow: `0 0 18px ${COLORS.green}`,
                transform: 'translateX(-50%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: -28,
                left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: FONTS.mono,
                fontSize: 14,
                color: COLORS.green,
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Lock size={14} /> Koneksi Langsung (Opsional AI / API)
              <ArrowRight size={14} />
            </div>
          </div>

          {/* Bypassed VeckHub Storage Server */}
          <div
            style={{
              padding: '20px 26px',
              borderRadius: 18,
              background: 'rgba(251,113,133,0.1)',
              border: '1.5px dashed rgba(251,113,133,0.55)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <ServerOff size={38} color={COLORS.rose} />
            <div>
              <div style={{fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.rose}}>
                Server Penyimpanan VeckHub: TIDAK ADA
              </div>
              <div style={{fontFamily: FONTS.sans, fontSize: 15, color: COLORS.textMuted}}>
                Tidak mencatat aktivitas · Tidak menyimpan file · Tidak tahu kredensial
              </div>
            </div>
          </div>
        </div>

        {/* Node 3: Third Party API */}
        <div
          style={{
            width: 380,
            padding: '30px 26px',
            borderRadius: 22,
            background: 'rgba(168,85,247,0.1)',
            border: '2px solid rgba(168,85,247,0.45)',
            transform: `scale(${n3})`,
            opacity: n3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 12,
          }}
        >
          <Cloud size={52} color={COLORS.purple} />
          <div style={{fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: COLORS.text}}>
            Layanan Pihak Ketiga
          </div>
          <div style={{fontFamily: FONTS.sans, fontSize: 17, color: COLORS.textBody, lineHeight: 1.4}}>
            Jika kamu memakai Mode AI (OpenAI, Gemini, Groq, BYOS), request dikirim <strong>langsung dari browser</strong>.
          </div>
          <span style={{fontFamily: FONTS.mono, fontSize: 13, color: COLORS.purple, padding: '4px 12px', borderRadius: 999, background: 'rgba(168,85,247,0.16)'}}>
            Direct Browser → Provider
          </span>
        </div>
      </div>

      {/* Key Guarantee Strip */}
      <div style={{display: 'flex', gap: 20, justifyContent: 'center'}}>
        {['Nol Database User', 'Nol Pelacakan Aktivitas', 'API Key 100% Lokal'].map((txt, i) => {
          const s = spring({frame: frame - (92 + i * 12), fps});
          return (
            <div
              key={txt}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '14px 26px',
                borderRadius: 999,
                background: 'rgba(74,222,128,0.1)',
                border: '1px solid rgba(74,222,128,0.35)',
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [14, 0])}px)`,
              }}
            >
              <ShieldCheck size={20} color={COLORS.green} />
              <span style={{fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: COLORS.green}}>{txt}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
