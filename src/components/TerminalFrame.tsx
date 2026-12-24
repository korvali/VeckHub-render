import React from 'react';
import { COLORS, FONT_MONO } from '../data/script';

interface TerminalFrameProps {
  title?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const TerminalFrame: React.FC<TerminalFrameProps> = ({
  title = 'VeckHub',
  children,
  style,
}) => {
  return (
    <div
      style={{
        width: '100%',
        background: `linear-gradient(145deg, ${COLORS.bgNavy}, ${COLORS.bgPanel})`,
        borderRadius: 34,
        border: `2px solid rgba(34, 211, 238, 0.28)`,
        boxShadow:
          '0 28px 80px rgba(0, 0, 0, 0.82), 0 0 56px rgba(34, 211, 238, 0.1)',
        overflow: 'hidden',
        fontFamily: FONT_MONO,
        ...style,
      }}
    >
      {/* Terminal header */}
      <div
        style={{
          padding: '22px 28px',
          background: 'rgba(2, 4, 10, 0.78)',
          borderBottom: '1px solid rgba(34, 211, 238, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: COLORS.dotRed,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: COLORS.dotYellow,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: COLORS.dotGreen,
              display: 'inline-block',
            }}
          />
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            background: `linear-gradient(135deg, ${COLORS.cyan}, ${COLORS.blue})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: 0.5,
          }}
        >
          {title}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <span
            style={{
              fontSize: 17,
              color: COLORS.green,
              padding: '4px 12px',
              borderRadius: 8,
              background: 'rgba(74, 222, 128, 0.12)',
              border: '1px solid rgba(74, 222, 128, 0.3)',
              fontWeight: 600,
            }}
          >
            Add-on
          </span>
          <span
            style={{
              fontSize: 17,
              color: COLORS.purple,
              padding: '4px 12px',
              borderRadius: 8,
              background: 'rgba(168, 85, 247, 0.12)',
              border: '1px solid rgba(168, 85, 247, 0.32)',
              fontWeight: 600,
            }}
          >
            mode AI
          </span>
        </div>
      </div>

      {/* Terminal body */}
      <div style={{ padding: '32px 34px', color: COLORS.text }}>{children}</div>
    </div>
  );
};
