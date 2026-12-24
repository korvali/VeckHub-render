import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';
import {Background} from '../components/Background';

export const Scene04Privacy: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const card1 = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 14}});
  const card2 = spring({frame: Math.max(0, frame - 34), fps, config: {damping: 14}});
  const listP = spring({frame: Math.max(0, frame - 60), fps, config: {damping: 14}});

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.cyan} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '120px 64px 310px',
          gap: 36,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <div
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 28,
              color: THEME.cyan,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Privasi & Keamanan Data
          </div>
          <div
            style={{
              fontFamily: THEME.fontSans,
              fontSize: 62,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Diproses <span style={{color: THEME.green}}>100% di Browser</span>
            <br />
            Tanpa Server VeckHub
          </div>
        </div>

        {/* Architecture flow diagram */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              transform: `scale(${card1})`,
              opacity: card1,
              background: 'rgba(74, 222, 128, 0.1)',
              border: '2px solid rgba(74, 222, 128, 0.45)',
              borderRadius: 24,
              padding: '28px 32px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: THEME.fontMono,
                fontSize: 36,
                fontWeight: 800,
                color: THEME.green,
                marginBottom: 8,
              }}
            >
              Browser Kamu (Lokal)
            </div>
            <div
              style={{
                fontFamily: THEME.fontSans,
                fontSize: 27,
                color: THEME.white,
              }}
            >
              File · Aktivitas · Token · API Key · Riwayat Perintah
            </div>
          </div>

          <div
            style={{
              transform: `scale(${card2})`,
              opacity: card2,
              background: 'rgba(251, 113, 133, 0.08)',
              border: '2px dashed rgba(251, 113, 133, 0.5)',
              borderRadius: 24,
              padding: '24px 32px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: THEME.fontMono,
                fontSize: 32,
                fontWeight: 800,
                color: THEME.rose,
              }}
            >
              ✕ Server Penyimpanan VeckHub (TIDAK ADA)
            </div>
          </div>
        </div>

        <div
          style={{
            width: '100%',
            opacity: listP,
            transform: `translateY(${(1 - listP) * 24}px)`,
            background: `linear-gradient(145deg, ${THEME.bgPanel}, ${THEME.bgPanelDeep})`,
            border: `1.5px solid ${THEME.borderCyan}`,
            borderRadius: 24,
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {[
            'Tidak mencatat aktivitas pengguna',
            'Tidak menyimpan file atau token di server',
            'Koneksi pihak ketiga langsung dari browser kamu',
          ].map((line) => (
            <div
              key={line}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                fontFamily: THEME.fontSans,
                fontSize: 29,
                color: THEME.white,
              }}
            >
              <span
                style={{
                  color: THEME.green,
                  fontFamily: THEME.fontMono,
                  fontWeight: 800,
                  fontSize: 30,
                }}
              >
                ✓
              </span>
              {line}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
