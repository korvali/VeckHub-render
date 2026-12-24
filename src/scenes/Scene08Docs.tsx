import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';

const ARTICLES = [
  'Mengenal Article dan susunan isinya',
  'Mengenal mode AI',
  'Kenapa bentuknya terminal?',
  'Kenapa VeckHub bisa gratis?',
  'Alasan VeckHub gak minta login',
  'Tips untuk kamu yang gak paham dunia IT',
];

export const Scene08Docs: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.blue} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'stretch',
          padding: '120px 60px 310px',
          gap: 22,
        }}
      >
        <div style={{textAlign: 'center', marginBottom: 18}}>
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 28,
              color: THEME.blue,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Dokumentasi Lengkap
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
            Menu <span style={{color: THEME.green}}>Article</span>
            <br />
            untuk Semua Kalangan
          </div>
        </div>

        {ARTICLES.map((title, idx) => {
          const p = spring({
            frame: Math.max(0, frame - (12 + idx * 14)),
            fps,
            config: {damping: 14, stiffness: 125},
          });
          return (
            <div
              key={title}
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * -40}px)`,
                background: 'rgba(2, 4, 10, 0.72)',
                border: '1.5px solid rgba(74, 222, 128, 0.3)',
                borderRadius: 18,
                padding: '22px 28px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <span
                style={{
                  fontFamily: THEME.fontMono,
                  fontSize: 28,
                  fontWeight: 700,
                  color: THEME.green,
                }}
              >
                {title}
              </span>
              <span style={{color: THEME.cyan, fontSize: 28}}>↗</span>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
