import React from 'react';
import {THEME} from '../theme';

interface TerminalWindowProps {
  title?: string;
  showNav?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title = 'VeckHub',
  showNav = true,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width: '100%',
        background: `linear-gradient(145deg, ${THEME.bgPanel}, ${THEME.bgPanelDeep})`,
        borderRadius: 34,
        border: `2px solid ${THEME.borderCyan}`,
        boxShadow:
          '0 32px 90px rgba(0, 0, 0, 0.85), 0 0 60px rgba(34, 211, 238, 0.08)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: THEME.fontMono,
        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '22px 28px',
          background: THEME.bgHeader,
          borderBottom: `1.5px solid ${THEME.borderSubtle}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: THEME.dotRed,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: THEME.dotYellow,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: THEME.dotGreen,
              display: 'inline-block',
            }}
          />
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            background: `linear-gradient(135deg, ${THEME.cyan}, #0284c7)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: 0.5,
          }}
        >
          {title}
        </div>

        {showNav ? (
          <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
            <Badge label="Utama" color={THEME.cyan} />
            <Badge label="Article" color={THEME.blue} />
            <Badge label="Add-on" color={THEME.green} />
            <Badge label="mode AI" color={THEME.purple} />
          </div>
        ) : (
          <div style={{width: 72}} />
        )}
      </div>

      {/* Body */}
      <div
        style={{
          padding: '32px 32px',
          background: THEME.bgOutput,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          position: 'relative',
        }}
      >
        {children}
      </div>

      {/* Input row */}
      <div
        style={{
          padding: '20px 28px',
          background: 'rgba(2, 4, 10, 0.65)',
          borderTop: `1.5px solid ${THEME.borderSubtle}`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontSize: 26,
        }}
      >
        <span style={{color: THEME.cyan, fontWeight: 700}}>❯</span>
        <span style={{color: 'rgba(226,232,240,0.3)'}}>
          Ketik perintah disini...
        </span>
      </div>
    </div>
  );
};

const Badge: React.FC<{label: string; color: string}> = ({label, color}) => (
  <span
    style={{
      fontSize: 16,
      fontWeight: 700,
      color,
      padding: '4px 10px',
      borderRadius: 8,
      background: `${color}1f`,
      border: `1px solid ${color}4d`,
      whiteSpace: 'nowrap',
    }}
  >
    {label}
  </span>
);
