import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VeckHubLogo } from '../components/VeckHubLogo';
import { COLORS, FONT_MONO } from '../theme';

export const Chapter10PrivacyOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({ frame: frame - 10, fps, config: { damping: 11, stiffness: 100 } });
  const pulse = 1 + Math.sin(frame * 0.14) * 0.03;

  return (
    <div style={{ width: '100%', display: 'flex', gap: 56, alignItems: 'center' }}>
      {/* Left: Privacy & Disclaimer Summary */}
      <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h2 style={{ fontSize: 52, fontWeight: 900, color: COLORS.textBright, marginBottom: 4 }}>
          Privasi Total &amp; <span style={{ color: COLORS.green }}>Etika Pakai</span>
        </h2>

        {[
          { label: '100% Client-Side', text: 'Diproses langsung di browser tanpa server penyimpanan VeckHub.', color: COLORS.cyan },
          { label: 'Zero Tracking', text: 'Tidak mencatat aktivitas, file, teks, maupun API Key kamu.', color: COLORS.green },
          { label: 'Gratis Tanpa Limit', text: 'Tidak ada biaya tersembunyi dan tidak perlu login.', color: COLORS.amber },
          { label: 'Disclaimer Bijak', text: 'Patuhi hukum Indonesia — dilarang untuk spam, scam, atau phishing.', color: COLORS.rose },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: COLORS.bgCard,
              border: `1.5px solid ${item.color}55`,
              borderLeft: `7px solid ${item.color}`,
              borderRadius: 18,
              padding: '20px 24px',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: item.color }}>
              {item.label}
            </div>
            <div style={{ fontSize: 21, color: COLORS.textDim, marginTop: 4 }}>
              {item.text}
            </div>
          </div>
        ))}
      </div>

      {/* Right: Final CTA */}
      <div
        style={{
          flex: 0.85,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 28,
        }}
      >
        <div style={{ transform: `scale(${Math.max(0, logoPop)})` }}>
          <VeckHubLogo size={220} />
        </div>
        <div style={{ fontSize: 58, fontWeight: 900, color: COLORS.textBright }}>
          Siap Mencoba?
        </div>
        <div
          style={{
            transform: `scale(${pulse})`,
            padding: '22px 44px',
            borderRadius: 24,
            background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blue})`,
            color: COLORS.bgDeep,
            fontFamily: FONT_MONO,
            fontSize: 36,
            fontWeight: 900,
            boxShadow: '0 0 56px rgba(34,211,238,0.45)',
          }}
        >
          www.veckhub.cc
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 26, color: COLORS.text }}>
          Ketik <strong style={{ color: COLORS.green }}>help</strong> untuk mulai!
        </div>
      </div>
    </div>
  );
};
