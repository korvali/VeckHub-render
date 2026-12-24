import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const ARTICLES = [
  {title: 'Mengenal Article dan susunan isinya', slug: '/article', color: '#4ade80'},
  {title: 'Mengenal mode AI', slug: '/article/mode-ai', color: '#a855f7'},
  {title: 'Kenapa bentuknya terminal?', slug: '/article/kenapa-bentuk-terminal', color: '#22d3ee'},
  {title: 'Kenapa VeckHub bisa gratis?', slug: '/article/kenapa-gratis', color: '#fbbf24'},
  {title: 'Alasan VeckHub gak minta login', slug: '/article/kenapa-tanpa-login', color: '#38bdf8'},
  {title: 'Tips untuk kamu yang gak paham dunia IT', slug: '/article/tips-non-developer', color: '#f472b6'},
];

export const Scene10Article: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        padding: '105px 96px 175px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 36,
      }}
    >
      <div style={{textAlign: 'center'}}>
        <div
          style={{
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 20,
            color: '#3b82f6',
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          📖 DOKUMENTASI LENGKAP
        </div>
        <h2 style={{fontSize: 60, fontWeight: 900, color: '#f8fafc'}}>
          Menu <span style={{color: '#3b82f6'}}>Article</span> untuk Semua Kalangan
        </h2>
        <div style={{fontSize: 24, color: 'rgba(226,232,240,0.68)', marginTop: 8}}>
          Membahas tuntas semua fitur — ramah bahkan untuk pengguna non-IT
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
          width: '100%',
          maxWidth: 1660,
        }}
      >
        {ARTICLES.map((art, idx) => {
          const p = spring({
            frame: Math.max(0, frame - 20 - idx * 30),
            fps,
            config: {damping: 13},
          });
          return (
            <div
              key={art.title}
              style={{
                background: 'rgba(11,19,41,0.9)',
                border: `2px solid ${art.color}44`,
                borderRadius: 20,
                padding: '28px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
                minHeight: 195,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px)`,
                boxShadow: `0 16px 38px rgba(0,0,0,0.55)`,
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span
                  style={{
                    fontFamily: 'var(--vh-font-mono)',
                    fontSize: 16,
                    fontWeight: 700,
                    color: art.color,
                  }}
                >
                  0{idx + 1}
                </span>
                <span style={{fontSize: 22, color: art.color}}>↗</span>
              </div>

              <div
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  color: '#f8fafc',
                  lineHeight: 1.3,
                }}
              >
                {art.title}
              </div>

              <div
                style={{
                  fontFamily: 'var(--vh-font-mono)',
                  fontSize: 16,
                  color: 'rgba(226,232,240,0.5)',
                }}
              >
                veckhub.cc{art.slug}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
