import React from 'react';
import {COLORS, FONTS} from '../theme';

interface TerminalWindowProps {
  children: React.ReactNode;
  title?: string;
  width?: number | string;
  height?: number | string;
  inputText?: string;
  showCursor?: boolean;
  highlightAI?: boolean;
  addOnActiveCount?: number;
  style?: React.CSSProperties;
}

/**
 * Pixel-faithful VeckHub terminal window inspired directly by index.html & veckhub.css
 */
export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  children,
  title = 'VeckHub',
  width = 1180,
  height = 560,
  inputText = 'Ketik perintah disini...',
  showCursor = true,
  highlightAI = false,
  addOnActiveCount = 0,
  style,
}) => {
  const isPlaceholder = inputText === 'Ketik perintah disini...';

  return (
    <div
      style={{
        width,
        height,
        background: `linear-gradient(145deg, ${COLORS.bgPanel}, ${COLORS.bgPanelDark})`,
        borderRadius: 28,
        border: '1.5px solid rgba(34, 211, 238, 0.28)',
        boxShadow:
          '0 28px 80px rgba(0, 0, 0, 0.85), 0 0 50px rgba(34, 211, 238, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
        fontFamily: FONTS.mono,
        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '15px 24px',
          background: 'rgba(2, 4, 10, 0.78)',
          borderBottom: '1px solid rgba(34, 211, 238, 0.12)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flexShrink: 0,
        }}
      >
        <div style={{display: 'flex', gap: 9, alignItems: 'center'}}>
          <span
            style={{width: 13, height: 13, borderRadius: '50%', background: COLORS.dotRed}}
          />
          <span
            style={{width: 13, height: 13, borderRadius: '50%', background: COLORS.dotYellow}}
          />
          <span
            style={{width: 13, height: 13, borderRadius: '50%', background: COLORS.dotGreen}}
          />
        </div>

        <div
          style={{
            flex: 1,
            textAlign: 'center',
            fontSize: 16,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #22d3ee, #0284c7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: 0.4,
          }}
        >
          {title}
        </div>

        {/* Navigation pills matching index.html */}
        <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
          <span
            style={{
              color: COLORS.cyan,
              fontSize: 12,
              padding: '3px 10px',
              borderRadius: 6,
              background: 'rgba(34,211,238,0.1)',
              border: '1px solid rgba(34,211,238,0.25)',
              fontWeight: 600,
            }}
          >
            Utama
          </span>
          <span
            style={{
              color: '#3b82f6',
              fontSize: 12,
              padding: '3px 10px',
              borderRadius: 6,
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.25)',
              fontWeight: 600,
            }}
          >
            Article
          </span>
          <span
            style={{
              color: COLORS.textMuted,
              fontSize: 12,
              padding: '3px 8px',
            }}
          >
            Tentang
          </span>
          <span
            style={{
              color: COLORS.green,
              fontSize: 12,
              padding: '3px 10px',
              borderRadius: 6,
              background: 'rgba(74,222,128,0.1)',
              border: '1px solid rgba(74,222,128,0.28)',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            Add-on
            {addOnActiveCount > 0 && (
              <span
                style={{
                  background: COLORS.green,
                  color: '#02040a',
                  borderRadius: 999,
                  fontSize: 10,
                  fontWeight: 800,
                  padding: '1px 5px',
                }}
              >
                {addOnActiveCount}
              </span>
            )}
          </span>
          <span
            style={{
              color: highlightAI ? '#fff' : COLORS.purple,
              fontSize: 12,
              padding: '3px 10px',
              borderRadius: 6,
              background: highlightAI ? COLORS.purple : 'rgba(168,85,247,0.14)',
              border: '1px solid rgba(168,85,247,0.4)',
              fontWeight: 600,
              boxShadow: highlightAI ? `0 0 18px ${COLORS.purple}` : 'none',
            }}
          >
            mode AI
          </span>
        </div>
      </div>

      {/* Output area */}
      <div
        style={{
          flex: 1,
          padding: '22px 28px',
          background: 'rgba(2, 4, 10, 0.34)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {children}
      </div>

      {/* Input row */}
      <div
        style={{
          padding: '14px 28px 18px 28px',
          background: 'rgba(2, 4, 10, 0.58)',
          borderTop: '1px solid rgba(34, 211, 238, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexShrink: 0,
        }}
      >
        <span style={{color: COLORS.cyan, fontSize: 22, fontWeight: 700}}>❯</span>
        <span
          style={{
            flex: 1,
            fontSize: 20,
            color: isPlaceholder ? 'rgba(255,255,255,0.22)' : '#e2e8f0',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {inputText}
          {showCursor && (
            <span
              style={{
                display: 'inline-block',
                width: 10,
                height: 22,
                backgroundColor: COLORS.cyan,
                marginLeft: 4,
                borderRadius: 2,
              }}
            />
          )}
        </span>
        <span
          style={{
            fontSize: 12,
            color: 'rgba(255,255,255,0.35)',
            padding: '4px 12px',
            borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          ↵ enter
        </span>
      </div>
    </div>
  );
};
