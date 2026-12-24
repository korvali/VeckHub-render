import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const FEATURES = [
  {
    badge: 'SHORTCUT',
    code: 'v ip',
    title: 'Singkatan "v"',
    desc: 'Ketik "v" sebagai pengganti "VeckHub" untuk eksekusi lebih kilat.',
    color: '#22d3ee',
  },
  {
    badge: 'SMART UX',
    code: 've → VeckHub ',
    title: 'Autocomplete & Navigasi',
    desc: 'Saran otomatis saat mengetik, ArrowUp/Down riwayat, & Escape batal.',
    color: '#38bdf8',
  },
  {
    badge: 'LOCAL MEMORY',
    code: 'MAX_LOGS = 10',
    title: 'Memori FIFO + Toast',
    desc: 'Menyimpan hingga 10 log di localStorage lengkap dengan pemulihan sesi.',
    color: '#fbbf24',
  },
  {
    badge: 'INSTANT SHARE',
    code: '/jalankan?perintah=ip',
    title: 'Share Link Auto-Run',
    desc: 'Tombol Share membuat tautan yang langsung menjalankan tool saat dibuka.',
    color: '#4ade80',
  },
];

export const Scene07Produktivitas: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const toastIn = interpolate(frame, [260, 290, 560, 600], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        padding: '105px 96px 175px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 38,
      }}
    >
      <div style={{textAlign: 'center'}}>
        <h2 style={{fontSize: 60, fontWeight: 900, color: '#f8fafc'}}>
          Detail Pintar untuk <span style={{color: '#fbbf24'}}>Produktivitas Maksimal</span>
        </h2>
        <div style={{fontSize: 25, color: 'rgba(226,232,240,0.68)', marginTop: 8}}>
          Dirancang cepat dengan keyboard maupun tautan langsung
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 30,
          width: '100%',
          maxWidth: 1620,
        }}
      >
        {FEATURES.map((f, idx) => {
          const p = spring({
            frame: Math.max(0, frame - 20 - idx * 45),
            fps,
            config: {damping: 13},
          });
          return (
            <div
              key={f.title}
              style={{
                background: 'rgba(11,19,41,0.88)',
                border: `2px solid ${f.color}44`,
                borderRadius: 22,
                padding: '30px 34px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [35, 0])}px)`,
                boxShadow: `0 18px 46px rgba(0,0,0,0.55), 0 0 28px ${f.color}14`,
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span
                  style={{
                    fontFamily: 'var(--vh-font-mono)',
                    fontSize: 15,
                    fontWeight: 700,
                    color: f.color,
                    background: `${f.color}18`,
                    border: `1px solid ${f.color}55`,
                    borderRadius: 999,
                    padding: '5px 14px',
                  }}
                >
                  {f.badge}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--vh-font-mono)',
                    fontSize: 20,
                    color: '#f8fafc',
                    background: 'rgba(2,4,10,0.7)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    borderRadius: 8,
                    padding: '6px 14px',
                  }}
                >
                  {f.code}
                </span>
              </div>
              <div style={{fontSize: 32, fontWeight: 800, color: '#f8fafc'}}>{f.title}</div>
              <div style={{fontSize: 22, color: 'rgba(226,232,240,0.72)', lineHeight: 1.48}}>
                {f.desc}
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated Amber FIFO Toast Notification (persis dari veckhub.css) */}
      <div
        style={{
          position: 'absolute',
          top: 98,
          right: 60,
          opacity: toastIn,
          transform: `translateX(${interpolate(toastIn, [0, 1], [80, 0])}px)`,
          background: 'rgba(11, 19, 41, 0.96)',
          border: '1.5px solid rgba(251, 191, 36, 0.5)',
          borderLeft: '5px solid #fbbf24',
          borderRadius: 12,
          padding: '14px 22px',
          fontSize: 19,
          fontFamily: 'var(--vh-font-mono)',
          color: '#e2e8f0',
          boxShadow: '0 12px 32px rgba(0,0,0,0.7)',
        }}
      >
        Memori penuh – perintah lama dihapus: <strong style={{color: '#fbbf24'}}>echo demo</strong>
      </div>
    </AbsoluteFill>
  );
};
