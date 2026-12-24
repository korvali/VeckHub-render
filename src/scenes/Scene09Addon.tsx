import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const ADDONS = [
  {name: 'Theme & Visual Pack', desc: 'Kustomisasi tampilan & nuansa terminal.', status: 'Aktif', color: '#4ade80'},
  {name: 'Developer Helper', desc: 'Ekstensi tambahan untuk kebutuhan teknis.', status: 'Aktif', color: '#4ade80'},
  {name: 'Utility Module', desc: 'Modul bantu siap diaktifkan kapan saja.', status: 'Memuat', color: '#fbbf24'},
  {name: 'Custom Script Hook', desc: 'Ekstensi modular yang ringan & opsional.', status: 'Siaga', color: '#94a3b8'},
];

export const Scene09Addon: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const panelIn = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill
      style={{
        padding: '105px 104px 175px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 64,
      }}
    >
      {/* Left explanation */}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22}}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            color: '#4ade80',
            fontFamily: 'var(--vh-font-mono)',
            fontSize: 21,
            fontWeight: 700,
          }}
        >
          <span>⊞</span>
          <span>SISTEM ADD-ON MODULAR</span>
        </div>

        <h2 style={{fontSize: 60, fontWeight: 900, lineHeight: 1.08, color: '#f8fafc'}}>
          Aktifkan Hanya yang <span style={{color: '#4ade80'}}>Kamu Butuhkan</span>
        </h2>

        <p style={{fontSize: 25, lineHeight: 1.55, color: 'rgba(226,232,240,0.75)'}}>
          Kelola ekstensi langsung dari dropdown navigasi atas. Pantau badge jumlah add-on aktif, status secara langsung, refresh daftar, atau hentikan semua sekaligus agar terminal tetap ringan.
        </p>

        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 6}}>
          {['Badge Aktif Real-Time', 'Refresh Daftar', 'Hentikan Satu per Satu', 'Tombol Hentikan Semua'].map(
            (chip) => (
              <div
                key={chip}
                style={{
                  padding: '10px 18px',
                  borderRadius: 10,
                  background: 'rgba(74,222,128,0.12)',
                  border: '1px solid rgba(74,222,128,0.38)',
                  color: '#4ade80',
                  fontFamily: 'var(--vh-font-mono)',
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                ✓ {chip}
              </div>
            )
          )}
        </div>
      </div>

      {/* Right: Authentic Add-on Dropdown Mockup */}
      <div
        style={{
          flex: 0.95,
          background: 'linear-gradient(145deg, #0b1329, #060d1f)',
          border: '2px solid rgba(34,211,238,0.32)',
          borderRadius: 24,
          overflow: 'hidden',
          boxShadow: '0 26px 70px rgba(0,0,0,0.8), 0 0 42px rgba(74,222,128,0.1)',
          transform: `scale(${interpolate(panelIn, [0, 1], [0.9, 1])})`,
          fontFamily: 'var(--vh-font-mono)',
        }}
      >
        <div
          style={{
            padding: '18px 24px',
            background: 'rgba(2,4,10,0.85)',
            borderBottom: '1px solid rgba(34,211,238,0.15)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <span style={{color: '#4ade80', fontWeight: 700, fontSize: 22}}>Add-on</span>
            <span
              style={{
                background: '#4ade80',
                color: '#02040a',
                borderRadius: 999,
                padding: '2px 10px',
                fontSize: 16,
                fontWeight: 900,
              }}
            >
              2
            </span>
          </div>
          <span
            style={{
              color: '#22d3ee',
              border: '1px solid rgba(34,211,238,0.35)',
              borderRadius: 8,
              padding: '4px 12px',
              fontSize: 16,
            }}
          >
            ↻ Refresh
          </span>
        </div>

        <div style={{padding: 18, display: 'flex', flexDirection: 'column', gap: 12}}>
          {ADDONS.map((a, idx) => {
            const p = spring({
              frame: Math.max(0, frame - 25 - idx * 32),
              fps,
              config: {damping: 14},
            });
            return (
              <div
                key={a.name}
                style={{
                  background: a.status === 'Aktif' ? 'rgba(74,222,128,0.08)' : 'rgba(2,4,10,0.6)',
                  border: `1.5px solid ${a.status === 'Aktif' ? 'rgba(74,222,128,0.42)' : 'rgba(34,211,238,0.15)'}`,
                  borderRadius: 14,
                  padding: '16px 20px',
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [28, 0])}px)`,
                }}
              >
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span style={{color: a.status === 'Aktif' ? '#4ade80' : '#22d3ee', fontWeight: 700, fontSize: 20}}>
                    {a.name}
                  </span>
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: a.color,
                      background: `${a.color}1c`,
                      border: `1px solid ${a.color}55`,
                      borderRadius: 999,
                      padding: '3px 12px',
                    }}
                  >
                    ● {a.status}
                  </span>
                </div>
                <div style={{fontSize: 16, color: 'rgba(226,232,240,0.65)', marginTop: 6}}>
                  {a.desc}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            padding: '14px 18px',
            background: 'rgba(2,4,10,0.85)',
            borderTop: '1px solid rgba(34,211,238,0.15)',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              padding: '12px',
              borderRadius: 10,
              background: 'rgba(251,113,133,0.14)',
              border: '1.5px solid rgba(251,113,133,0.45)',
              color: '#fb7185',
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            ■ Hentikan Semua Add-on
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
