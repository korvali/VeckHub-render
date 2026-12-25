import React from 'react';
import { interpolate, spring } from 'remotion';

// Logo VeckHub asli dari V-icon.html
export const VeckHubLogo = ({ size = 96 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1024 1024"
    width={size}
    height={size}
    style={{ display: 'block' }}
  >
    <defs>
      <linearGradient id="vhBorder" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#126BFF" />
        <stop offset="1" stopColor="#19D5E8" />
      </linearGradient>
      <linearGradient id="vhFill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#126BFF" />
        <stop offset="0.55" stopColor="#0FA8F5" />
        <stop offset="1" stopColor="#22D5E7" />
      </linearGradient>
      <linearGradient id="vhShine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.16" />
        <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    <circle
      cx="512"
      cy="512"
      r="400"
      fill="#020A18"
      stroke="url(#vhBorder)"
      strokeWidth="28"
    />
    <circle
      cx="512"
      cy="512"
      r="380"
      fill="none"
      stroke="#0A55FF"
      strokeOpacity="0.16"
      strokeWidth="18"
    />
    <path
      d="M295 335 H415 L512 566 L609 335 H729 L560 689 H464 Z"
      fill="url(#vhFill)"
    />
    <path
      d="M295 335 H415 L512 566 L560 689 H464 L295 400 Z"
      fill="url(#vhShine)"
    />
  </svg>
);

// Helper animasi mengetik deterministik
function typedText(text, localFrame, startFrame = 4, charsPerFrame = 0.75) {
  const count = Math.max(0, Math.floor((localFrame - startFrame) * charsPerFrame));
  return text.slice(0, count);
}

const MiniTerminal = ({ title = 'VeckHub', children, accentBorder }) => (
  <div
    className="mini-terminal"
    style={accentBorder ? { borderColor: accentBorder } : undefined}
  >
    <div className="mini-terminal-header">
      <div className="dot-row">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
      </div>
      <div className="mini-title">
        <strong>{title}</strong>
      </div>
      <div className="mini-pill">veckhub.cc</div>
    </div>
    <div className="mini-terminal-body">{children}</div>
  </div>
);

const Cursor = ({ frame }) => (
  <span className="cursor-blink" style={{ opacity: Math.floor(frame / 12) % 2 === 0 ? 1 : 0.15 }}>
    ▌
  </span>
);

export const SceneStage = ({ scene, localFrame, fps, progress }) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.7 },
  });
  const translateY = interpolate(enter, [0, 1], [28, 0]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);

  let content = null;

  switch (scene) {
    case 'intro_logo':
      content = (
        <div className="scene-center">
          <div className="logo-orbit">
            <VeckHubLogo size={136} />
          </div>
          <div className="brand-wordmark">VeckHub</div>
          <MiniTerminal title="VeckHub Terminal">
            <div className="t-line dim">
              ● Baru datang kesini? ketik <span className="c-cyan">help</span> untuk lihat tutorial.
            </div>
            <div className="t-input">
              <span className="c-cyan">❯</span> Ketik perintah disini... <Cursor frame={localFrame} />
            </div>
          </MiniTerminal>
        </div>
      );
      break;

    case 'badges_free':
      content = (
        <div className="scene-stack">
          <div className="scene-heading">Kenapa Pilih VeckHub?</div>
          {[
            { label: '100% GRATIS', desc: 'Tanpa biaya tersembunyi & tanpa limit', color: '#4ade80' },
            { label: 'TANPA LOGIN', desc: 'Langsung pakai, tidak perlu daftar akun', color: '#22d3ee' },
            { label: 'LOKAL DI BROWSER', desc: 'Privasi terjaga, tanpa server penyimpanan', color: '#a855f7' },
          ].map((item, idx) => {
            const cardPop = spring({
              frame: Math.max(0, localFrame - idx * 10),
              fps,
              config: { damping: 13, stiffness: 170 },
            });
            return (
              <div
                key={item.label}
                className="feature-card"
                style={{
                  borderColor: `${item.color}55`,
                  transform: `translateY(${interpolate(cardPop, [0, 1], [24, 0])}px) scale(${interpolate(cardPop, [0, 1], [0.92, 1])})`,
                  opacity: cardPop,
                }}
              >
                <div className="feature-check" style={{ background: `${item.color}22`, color: item.color }}>
                  ✓
                </div>
                <div>
                  <div className="feature-title" style={{ color: item.color }}>{item.label}</div>
                  <div className="feature-desc">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      );
      break;

    case 'terminal_prompt':
      content = (
        <div className="scene-center">
          <div className="step-badge">LANGKAH 1 • PEMULA</div>
          <MiniTerminal title="VeckHub" accentBorder="rgba(34, 211, 238, 0.55)">
            <div className="t-line dim" style={{ marginBottom: 14 }}>
              ● Fokus pada kolom input di bagian bawah layar:
            </div>
            <div className="t-input-focus">
              <span className="c-cyan" style={{ fontSize: 28 }}>❯</span>
              <span className="c-white" style={{ fontSize: 26 }}>
                {typedText('Ketik disini...', localFrame, 6, 0.5)}
              </span>
              <Cursor frame={localFrame} />
            </div>
            <div className="t-hint-row">
              <span className="key-chip">↵ enter</span> untuk menjalankan perintah
            </div>
          </MiniTerminal>
        </div>
      );
      break;

    case 'cmd_help':
      content = (
        <div className="scene-center">
          <div className="step-badge">TUTORIAL INTERAKTIF</div>
          <MiniTerminal title="VeckHub — help">
            <div className="t-line">
              <span className="c-cyan">❯</span>{' '}
              <span className="c-white">{typedText('help', localFrame, 4, 0.35)}</span>
              {localFrame < 24 && <Cursor frame={localFrame} />}
            </div>
            {localFrame >= 24 && (
              <>
                <div className="t-line">
                  <span className="c-cyan">╭─</span> <strong>VeckHub — Tutorial</strong>
                </div>
                <div className="t-line dim">│ Halo! Selamat datang di VeckHub.</div>
              </>
            )}
            {localFrame >= 45 && (
              <div className="t-line dim">│ 1. Kamu ketik perintah di kolom bawah.</div>
            )}
            {localFrame >= 68 && (
              <div className="t-line dim">│ 2. Tekan Enter.</div>
            )}
            {localFrame >= 90 && (
              <div className="t-line dim">│ 3. Hasilnya muncul di layar ini.</div>
            )}
            {localFrame >= 110 && (
              <div className="t-line c-green">╰─ ✓ Panduan berjalan otomatis!</div>
            )}
          </MiniTerminal>
        </div>
      );
      break;

    case 'cmd_help_done':
      content = (
        <div className="scene-stack">
          <div className="scene-heading">Alur Kerja Terminal</div>
          <div className="flow-row">
            {[
              { num: '1', label: 'Ketik', sub: 'di kolom input', color: '#22d3ee' },
              { num: '2', label: 'Enter', sub: 'kirim perintah', color: '#fbbf24' },
              { num: '3', label: 'Hasil', sub: 'langsung tampil', color: '#4ade80' },
            ].map((s, idx) => (
              <React.Fragment key={s.num}>
                <div className="flow-card" style={{ borderColor: `${s.color}66` }}>
                  <div className="flow-num" style={{ background: `${s.color}22`, color: s.color }}>
                    {s.num}
                  </div>
                  <div className="flow-label">{s.label}</div>
                  <div className="flow-sub">{s.sub}</div>
                </div>
                {idx < 2 && <div className="flow-arrow">→</div>}
              </React.Fragment>
            ))}
          </div>
        </div>
      );
      break;

    case 'cmd_echo_error': {
      const showError = progress > 0.45;
      content = (
        <div className="scene-stack">
          <MiniTerminal
            title="Valid vs Tidak Valid"
            accentBorder={showError ? 'rgba(251, 113, 133, 0.5)' : 'rgba(74, 222, 128, 0.5)'}
          >
            <div className="t-line">
              <span className="c-cyan">❯</span>{' '}
              <span className="c-white">{typedText('echo Halo VeckHub!', localFrame, 4, 0.65)}</span>
            </div>
            {localFrame > 32 && (
              <>
                <div className="t-line c-white" style={{ paddingLeft: 20 }}>Halo VeckHub!</div>
                <div className="t-line c-green">│ ✓ Berhasil! Perintah VALID.</div>
              </>
            )}
            {showError && (
              <div className="t-divider" />
            )}
            {showError && (
              <>
                <div className="t-line">
                  <span className="c-cyan">❯</span> <span className="c-white">halo dunia</span>
                </div>
                <div className="t-line c-rose">✕ Tidak dapat menemukan perintah halo dunia</div>
              </>
            )}
          </MiniTerminal>
        </div>
      );
      break;
    }

    case 'list_hint':
      content = (
        <div className="scene-center">
          <div className="step-badge">LIHAT SEMUA TOOLS</div>
          <div className="big-cmd-pill">
            <span className="c-cyan">❯</span> perintah
          </div>
          <div className="scene-sub">
            Pintu masuk utama untuk melihat seluruh daftar tools yang siap dipakai di VeckHub.
          </div>
        </div>
      );
      break;

    case 'cmd_perintah_ip':
      content = (
        <div className="scene-center">
          <div className="step-badge">DAFTAR &amp; JALANKAN TOOL</div>
          <MiniTerminal title="VeckHub — perintah">
            <div className="t-line"><span className="c-cyan">❯</span> perintah</div>
            <div className="t-line"><span className="c-cyan">╭─</span> <strong>VeckHub — Commands</strong></div>
            <div className="t-line"><span className="c-cyan">├ perintah</span> <span className="dim">→ Daftar perintah</span></div>
            <div className="t-line"><span className="c-cyan">├ help</span> <span className="dim">→ Tutorial pemula</span></div>
            <div className="t-line"><span className="c-cyan">├ clear</span> <span className="dim">→ Bersihkan layar</span></div>
            <div className="t-line"><span className="c-cyan">├ echo</span> <span className="dim">→ Munculkan teks</span></div>
            {progress > 0.38 && (
              <>
                <div className="t-divider" />
                <div className="t-line">
                  <span className="c-cyan">❯</span>{' '}
                  <span className="c-amber">{typedText('VeckHub ip', localFrame - 45, 0, 0.45)}</span>
                </div>
              </>
            )}
            {progress > 0.62 && (
              <div className="t-line c-green">
                VeckHub ip berhasil dijalankan ✓ <span className="share-pill">Share</span>
              </div>
            )}
          </MiniTerminal>
        </div>
      );
      break;

    case 'shortcut_question':
      content = (
        <div className="scene-center">
          <div className="step-badge">TIPS SINGKATAN</div>
          <div className="morph-box">
            <div className="morph-old">VeckHub ip</div>
            <div className="morph-arrow">↓</div>
            <div className="morph-new">v ip</div>
          </div>
          <div className="scene-sub">Lebih cepat &amp; hemat ketikan!</div>
        </div>
      );
      break;

    case 'tips_shortcuts':
      content = (
        <div className="scene-stack">
          <div className="scene-heading">4 Pintasan Wajib Tahu</div>
          <div className="tips-grid">
            {[
              { key: 'v <tool>', label: 'Singkatan cepat dari VeckHub', color: '#22d3ee' },
              { key: 'Escape', label: 'Batalkan tulisan di kolom input', color: '#fbbf24' },
              { key: '↑ / ↓', label: 'Riwayat perintah (maks 10 FIFO)', color: '#a855f7' },
              { key: 'clear', label: 'Bersihkan seluruh layar terminal', color: '#4ade80' },
            ].map((tip, idx) => {
              const p = spring({
                frame: Math.max(0, localFrame - idx * 10),
                fps,
                config: { damping: 14, stiffness: 170 },
              });
              return (
                <div
                  key={tip.key}
                  className="tip-card"
                  style={{
                    borderColor: `${tip.color}55`,
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <div className="tip-key" style={{ color: tip.color, background: `${tip.color}18` }}>
                    {tip.key}
                  </div>
                  <div className="tip-label">{tip.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      );
      break;

    case 'header_buttons':
      content = (
        <div className="scene-center">
          <div className="step-badge">NAVIGASI ATAS VECKHUB</div>
          <div className="header-replica">
            <div className="hr-top">
              <div className="dot-row">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <strong className="c-cyan">VeckHub</strong>
            </div>
            <div className="hr-nav">
              <span className="hr-btn cyan">Utama</span>
              <span className="hr-btn blue glow">Article</span>
              <span className="hr-btn dim">Tentang</span>
              <span className="hr-btn green glow">Add-on</span>
              <span className="hr-btn purple glow">mode AI</span>
            </div>
          </div>
          <div className="scene-sub">Klik tombol berwarna untuk buka dokumentasi, Add-on, atau AI.</div>
        </div>
      );
      break;

    case 'ai_rain_outro':
    default:
      content = (
        <div className="scene-stack">
          <div className="ai-provider-row">
            {[
              { name: 'OpenAI', color: '#4ade80' },
              { name: 'Gemini', color: '#38bdf8' },
              { name: 'Groq', color: '#f97316' },
              { name: 'BYOS', color: '#22d3ee' },
            ].map((p) => (
              <div
                key={p.name}
                className="ai-chip"
                style={{ borderColor: `${p.color}66`, color: p.color, background: `${p.color}14` }}
              >
                {p.name}
              </div>
            ))}
          </div>
          <MiniTerminal title="Easter Egg: Hujan" accentBorder="rgba(34, 211, 238, 0.5)">
            <div className="t-line">
              <span className="c-cyan">❯</span> <span className="c-white">VeckHub --hujan</span>
            </div>
            <div className="t-line c-cyan">│ ● Hujan turun di terminal — 1.0x</div>
          </MiniTerminal>
          <div className="cta-pill">
            <VeckHubLogo size={38} />
            <span>Coba sekarang di <strong>veckhub.cc</strong></span>
          </div>
        </div>
      );
      break;
  }

  return (
    <div
      className="scene-stage"
      style={{
        opacity: enter,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      {content}
    </div>
  );
};
