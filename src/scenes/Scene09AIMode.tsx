import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {Sparkles, KeyRound, Server, Wand2, ArrowRight} from 'lucide-react';

export const Scene09AIMode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const hS = spring({frame, fps});

  const providers = [
    {name: 'OpenAI', model: 'gpt-4o-mini', color: COLORS.green, note: 'Bisa custom model'},
    {name: 'Gemini', model: 'gemini-2.5-flash', color: COLORS.sky, note: 'Bisa custom model'},
    {name: 'Groq', model: 'llama-3.3-70b-versatile', color: COLORS.orange, note: 'Bisa custom model'},
    {name: 'BYOS (Server Sendiri)', model: 'POST JSON endpoint', color: COLORS.cyan, note: 'Backend milikmu'},
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '104px 80px 148px 80px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 44,
      }}
    >
      {/* Left explanation */}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22, opacity: hS}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: FONTS.mono, fontSize: 18, color: COLORS.purple, letterSpacing: 1.5}}>
          <Sparkles size={20} /> FITUR UNGGULAN · MODE AI
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 54, fontWeight: 800, color: COLORS.text, lineHeight: 1.1}}>
          Perintah Bahasa Alami dengan <span style={{color: COLORS.purple}}>AI Pilihanmu</span>
        </div>
        <div style={{fontFamily: FONTS.sans, fontSize: 22, color: COLORS.textBody, lineHeight: 1.5}}>
          AI menerjemahkan bahasa sehari-harimu menjadi eksekusi perintah VeckHub secara otomatis.
        </div>

        {/* Custom Persona Card */}
        <div
          style={{
            marginTop: 8,
            padding: '22px 24px',
            borderRadius: 18,
            background: 'rgba(34,211,238,0.08)',
            border: '1.5px dashed rgba(34,211,238,0.45)',
            opacity: spring({frame: frame - 85, fps}),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 10, color: COLORS.cyan, fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, marginBottom: 8}}>
            <Wand2 size={18} /> KEPRIBADIAN AI KUSTOM (PERSONA)
          </div>
          <div style={{fontFamily: FONTS.sans, fontSize: 18, color: COLORS.text, fontStyle: 'italic', lineHeight: 1.45}}>
            &ldquo;Bicaralah seperti hacker cyberpunk yang santai, pakai bahasa gaul Indonesia...&rdquo;
          </div>
        </div>

        {/* Local API Key Guarantee */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 20px',
            borderRadius: 14,
            background: 'rgba(74,222,128,0.1)',
            border: '1px solid rgba(74,222,128,0.35)',
            opacity: spring({frame: frame - 110, fps}),
          }}
        >
          <KeyRound size={22} color={COLORS.green} />
          <span style={{fontFamily: FONTS.sans, fontSize: 18, color: COLORS.green, fontWeight: 600}}>
            API Key &amp; nama model disimpan 100% lokal di browser
          </span>
        </div>
      </div>

      {/* Right Mode AI Modal Mockup matching index.html */}
      <div
        style={{
          width: 780,
          borderRadius: 24,
          background: `linear-gradient(145deg, ${COLORS.bgPanel}, ${COLORS.bgPanelDark})`,
          border: '1.5px solid rgba(168,85,247,0.48)',
          boxShadow: '0 26px 70px rgba(0,0,0,0.8), 0 0 50px rgba(168,85,247,0.18)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '16px 24px',
            background: 'rgba(2,4,10,0.85)',
            borderBottom: '1px solid rgba(168,85,247,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              padding: '6px 16px',
              borderRadius: 10,
              background: COLORS.cyan,
              color: '#02040a',
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            Pilih Platform AI
          </span>
          <span style={{fontFamily: FONTS.mono, fontSize: 14, color: COLORS.purple}}>● mode AI aktif</span>
        </div>

        <div style={{padding: '24px', display: 'flex', flexDirection: 'column', gap: 14}}>
          {providers.map((p, i) => {
            const s = spring({frame: frame - (20 + i * 16), fps, config: {damping: 13}});
            const active = Math.floor((frame / 65) % 4) === i;
            return (
              <div
                key={p.name}
                style={{
                  padding: '18px 22px',
                  borderRadius: 14,
                  background: active ? `${p.color}18` : 'rgba(255,255,255,0.04)',
                  border: `1.5px solid ${active ? p.color : 'rgba(255,255,255,0.12)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [16, 0])}px) scale(${active ? 1.02 : 1})`,
                  boxShadow: active ? `0 0 24px ${p.color}28` : 'none',
                }}
              >
                <div>
                  <div style={{fontFamily: FONTS.sans, fontSize: 23, fontWeight: 800, color: p.color, display: 'flex', alignItems: 'center', gap: 8}}>
                    {i === 3 && <Server size={20} />}
                    {p.name}
                  </div>
                  <div style={{fontFamily: FONTS.mono, fontSize: 15, color: COLORS.textMuted, marginTop: 3}}>
                    Default: {p.model} · {p.note}
                  </div>
                </div>
                <ArrowRight size={22} color={p.color} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
