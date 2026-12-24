import React from 'react';
import { COLORS, FONT_MONO } from '../theme';

interface TerminalMockProps {
  title?: string;
  children: React.ReactNode;
  inputPreview?: string;
  style?: React.CSSProperties;
}

export const TerminalMock: React.FC<TerminalMockProps> = ({
  title = 'VeckHub',
  children,
  inputPreview = 'Ketik perintah disini...',
  style,
}) => (
  <div
    style={{
      width: '100%',
      background: `linear-gradient(145deg, ${COLORS.bgNavy}, ${COLORS.bgPanel})`,
      borderRadius: 24,
      border: '1.5px solid rgba(34, 211, 238, 0.28)',
      boxShadow: '0 24px 64px rgba(0,0,0,0.78), 0 0 42px rgba(34,211,238,0.08)',
      overflow: 'hidden',
      fontFamily: FONT_MONO,
      display: 'flex',
      flexDirection: 'column',
      ...style,
    }}
  >
    {/* Header */}
    <div
      style={{
        padding: '14px 20px',
        background: 'rgba(2, 4, 10, 0.82)',
        borderBottom: '1px solid rgba(34, 211, 238, 0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', gap: 9 }}>
        <span style={{ width: 13, height: 13, borderRadius: '50%', background: COLORS.dotRed }} />
        <span style={{ width: 13, height: 13, borderRadius: '50%', background: COLORS.dotYellow }} />
        <span style={{ width: 13, height: 13, borderRadius: '50%', background: COLORS.dotGreen }} />
      </div>

      <span
        style={{
          fontSize: 18,
          fontWeight: 700,
          background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blue})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {title}
      </span>

      <div style={{ display: 'flex', gap: 8, fontSize: 12, fontWeight: 700 }}>
        <span style={{ color: COLORS.cyan, background: 'rgba(34,211,238,0.1)', padding: '3px 9px', borderRadius: 6 }}>Utama</span>
        <span style={{ color: COLORS.blueBright, background: 'rgba(59,130,246,0.1)', padding: '3px 9px', borderRadius: 6 }}>Article</span>
        <span style={{ color: COLORS.green, background: 'rgba(74,222,128,0.1)', padding: '3px 9px', borderRadius: 6 }}>Add-on</span>
        <span style={{ color: COLORS.purple, background: 'rgba(168,85,247,0.1)', padding: '3px 9px', borderRadius: 6 }}>mode AI</span>
      </div>
    </div>

    {/* Body */}
    <div style={{ padding: '24px 26px', flex: 1, fontSize: 20, lineHeight: 1.55, color: COLORS.text }}>
      {children}
    </div>

    {/* Input row */}
    <div
      style={{
        padding: '12px 22px',
        background: 'rgba(2, 4, 10, 0.65)',
        borderTop: '1px solid rgba(34, 211, 238, 0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 19,
      }}
    >
      <span style={{ color: COLORS.cyan, fontWeight: 800 }}>❯</span>
      <span style={{ color: COLORS.textDim, flex: 1 }}>{inputPreview}</span>
      <span
        style={{
          fontSize: 13,
          color: COLORS.textDim,
          padding: '2px 10px',
          borderRadius: 999,
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        ↵ enter
      </span>
    </div>
  </div>
);
