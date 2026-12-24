import React from 'react';

interface TerminalWindowProps {
  children: React.ReactNode;
  width?: number | string;
  height?: number | string;
  title?: string;
  showNav?: boolean;
  style?: React.CSSProperties;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  children,
  width = 1280,
  height = 560,
  title = 'VeckHub',
  showNav = true,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        background: 'linear-gradient(145deg, #0b1329, #060d1f)',
        borderRadius: 28,
        border: '2px solid rgba(34, 211, 238, 0.28)',
        boxShadow:
          '0 28px 80px rgba(0, 0, 0, 0.85), 0 0 55px rgba(34, 211, 238, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
        fontFamily: 'var(--vh-font-mono)',
        ...style,
      }}
    >
      {/* Header persis seperti index.html & veckhub.css */}
      <div
        style={{
          padding: '16px 26px',
          background: 'rgba(2, 4, 10, 0.78)',
          borderBottom: '1px solid rgba(34, 211, 238, 0.14)',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          flexShrink: 0,
        }}
      >
        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
          <span style={{width: 14, height: 14, borderRadius: '50%', background: '#ff5f57'}} />
          <span style={{width: 14, height: 14, borderRadius: '50%', background: '#ffbd2e'}} />
          <span style={{width: 14, height: 14, borderRadius: '50%', background: '#28c840'}} />
        </div>

        <div
          style={{
            flex: 1,
            textAlign: 'center',
            fontSize: 20,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #22d3ee, #0284c7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.4px',
          }}
        >
          {title}
        </div>

        {showNav && (
          <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
            <span
              style={{
                color: '#22d3ee',
                fontSize: 13,
                padding: '4px 10px',
                borderRadius: 6,
                background: 'rgba(34, 211, 238, 0.12)',
                border: '1px solid rgba(34, 211, 238, 0.28)',
                fontWeight: 600,
              }}
            >
              Utama
            </span>
            <span
              style={{
                color: '#3b82f6',
                fontSize: 13,
                padding: '4px 10px',
                borderRadius: 6,
                background: 'rgba(59, 130, 246, 0.12)',
                border: '1px solid rgba(59, 130, 246, 0.28)',
                fontWeight: 600,
              }}
            >
              Article
            </span>
            <span
              style={{
                color: '#4ade80',
                fontSize: 13,
                padding: '4px 10px',
                borderRadius: 6,
                background: 'rgba(74, 222, 128, 0.12)',
                border: '1px solid rgba(74, 222, 128, 0.28)',
                fontWeight: 600,
              }}
            >
              Add-on
            </span>
            <span
              style={{
                color: '#a855f7',
                fontSize: 13,
                padding: '4px 10px',
                borderRadius: 6,
                background: 'rgba(168, 85, 247, 0.12)',
                border: '1px solid rgba(168, 85, 247, 0.28)',
                fontWeight: 600,
              }}
            >
              mode AI
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          padding: '24px 30px',
          background: 'rgba(2, 4, 10, 0.36)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {children}
      </div>
    </div>
  );
};
