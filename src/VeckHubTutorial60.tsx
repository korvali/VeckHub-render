import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import tutorialMetaRaw from './tutorial-meta.json';
import {THEME} from './theme';
import {Background} from './components/Background';
import {VeckHubLogo} from './components/VeckHubLogo';
import {TerminalWindow} from './components/TerminalWindow';
import {SubtitleBar} from './components/SubtitleBar';

interface TutorialSceneMeta {
  id: string;
  title: string;
  audioFile: string;
  audioDurationSec: number;
  durationSec: number;
  frames: number;
}

interface TutorialMeta {
  hasAudio: boolean;
  totalFrames: number;
  totalDurationSec: number;
  scenes: TutorialSceneMeta[];
}

const tutorialMeta = tutorialMetaRaw as TutorialMeta;

const CAPTIONS: Record<string, string> = {
  '01-tut-hook': 'Belum pernah pakai terminal? 60 detik langsung bisa pakai VeckHub!',
  '02-tut-help': 'Langkah 1: Ketik help untuk memutar tutorial interaktif otomatis.',
  '03-tut-echo': 'Langkah 2: Ketik echo Halo VeckHub! lalu Enter — langsung muncul!',
  '04-tut-perintah': 'Langkah 3: Ketik perintah untuk melihat semua tools yang tersedia.',
  '05-tut-shortcut': 'Langkah 4: Pakai singkatan v (mis. v ip) + klik Share untuk bagikan link.',
  '06-tut-cta': 'Escape = batal ketik · clear = bersihkan layar. Coba di veckhub.cc!',
};

const useTyped = (text: string, startFrame: number, endFrame: number) => {
  const frame = useCurrentFrame();
  const count = Math.floor(
    interpolate(frame, [startFrame, endFrame], [0, text.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  return {
    text: text.slice(0, count),
    done: frame >= endFrame + 6,
    showCursor: frame % 20 < 10,
  };
};

const StepBadge: React.FC<{label: string; color?: string}> = ({
  label,
  color = THEME.cyan,
}) => (
  <div
    style={{
      display: 'inline-block',
      fontFamily: THEME.fontMono,
      fontSize: 26,
      fontWeight: 700,
      color,
      background: `${color}1f`,
      border: `2px solid ${color}55`,
      padding: '8px 24px',
      borderRadius: 999,
      letterSpacing: 1.4,
      textTransform: 'uppercase',
    }}
  >
    {label}
  </div>
);

const TutScene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const titleP = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 12}});

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.cyan} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '100px 64px 290px',
          gap: 32,
          textAlign: 'center',
        }}
      >
        <StepBadge label="Tutorial 60 Detik" color={THEME.amber} />
        <VeckHubLogo size={270} delay={0} />
        <div
          style={{
            opacity: titleP,
            transform: `translateY(${(1 - titleP) * 28}px)`,
          }}
        >
          <div
            style={{
              fontFamily: THEME.fontSans,
              fontSize: 68,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Cara Pakai <span style={{color: THEME.cyan}}>VeckHub</span>
            <br />
            untuk Pemula
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: THEME.fontMono,
              fontSize: 30,
              color: THEME.green,
            }}
          >
            Gak perlu jago IT · Tanpa login
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TutScene02Help: React.FC = () => {
  const typed = useTyped('help', 18, 46);
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.blue} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '115px 56px 305px',
          gap: 36,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <StepBadge label="Langkah 01" color={THEME.cyan} />
          <div
            style={{
              marginTop: 18,
              fontFamily: THEME.fontSans,
              fontSize: 60,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Ketik <span style={{color: THEME.cyan}}>help</span>
            <br />
            untuk Tutorial Otomatis
          </div>
        </div>

        <TerminalWindow title="VeckHub — Tutorial">
          <div style={{fontSize: 34, display: 'flex', gap: 12}}>
            <span style={{color: THEME.cyan, fontWeight: 700}}>❯</span>
            <span style={{color: THEME.cyanSoft}}>{typed.text}</span>
            {typed.showCursor && <span style={{color: THEME.cyan}}>▍</span>}
          </div>

          {typed.done && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                fontSize: 27,
                lineHeight: 1.5,
                marginTop: 10,
                opacity: interpolate(frame, [52, 68], [0, 1], {
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div style={{color: THEME.white, fontWeight: 700}}>
                <span style={{color: THEME.cyan}}>╭─</span> VeckHub — Tutorial
              </div>
              <div style={{color: THEME.dim}}>
                <span style={{color: THEME.cyan}}>│</span> 1. Ketik perintah di kolom bawah.
              </div>
              <div style={{color: THEME.dim}}>
                <span style={{color: THEME.cyan}}>│</span> 2. Tekan Enter.
              </div>
              <div style={{color: THEME.dim}}>
                <span style={{color: THEME.cyan}}>│</span> 3. Hasilnya langsung muncul di layar!
              </div>
            </div>
          )}
        </TerminalWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TutScene03Echo: React.FC = () => {
  const typed = useTyped('echo Halo VeckHub!', 16, 72);
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.green} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '115px 56px 305px',
          gap: 36,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <StepBadge label="Langkah 02" color={THEME.green} />
          <div
            style={{
              marginTop: 18,
              fontFamily: THEME.fontSans,
              fontSize: 58,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Tes Perintah Valid:
            <br />
            <span style={{color: THEME.green}}>echo Halo VeckHub!</span>
          </div>
        </div>

        <TerminalWindow title="VeckHub">
          <div style={{fontSize: 33, display: 'flex', gap: 12}}>
            <span style={{color: THEME.cyan, fontWeight: 700}}>❯</span>
            <span style={{color: THEME.cyanSoft}}>{typed.text}</span>
            {typed.showCursor && <span style={{color: THEME.cyan}}>▍</span>}
          </div>

          {typed.done && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                marginTop: 12,
                opacity: interpolate(frame, [78, 92], [0, 1], {
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 700,
                  color: THEME.white,
                  padding: '18px 22px',
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.04)',
                }}
              >
                Halo VeckHub!
              </div>
              <div
                style={{
                  fontSize: 27,
                  color: THEME.green,
                  fontWeight: 700,
                }}
              >
                ✓ Berhasil! Teks langsung tampil di bawah perintah.
              </div>
            </div>
          )}
        </TerminalWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TutScene04Perintah: React.FC = () => {
  const typed = useTyped('perintah', 16, 50);
  const frame = useCurrentFrame();

  const items = [
    ['perintah', 'Tampilkan daftar semua tools'],
    ['help', 'Tutorial interaktif pemula'],
    ['clear', 'Hapus seluruh riwayat di layar'],
    ['echo', 'Memunculkan teks di terminal'],
    ['VeckHub <tool>', 'Jalankan tool tertentu'],
  ];

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.cyan} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '115px 56px 305px',
          gap: 36,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <StepBadge label="Langkah 03" color={THEME.cyan} />
          <div
            style={{
              marginTop: 18,
              fontFamily: THEME.fontSans,
              fontSize: 58,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Lihat Semua Tools
            <br />
            dengan <span style={{color: THEME.cyan}}>perintah</span>
          </div>
        </div>

        <TerminalWindow title="VeckHub — Commands">
          <div style={{fontSize: 33, display: 'flex', gap: 12}}>
            <span style={{color: THEME.cyan, fontWeight: 700}}>❯</span>
            <span style={{color: THEME.cyanSoft}}>{typed.text}</span>
            {typed.showCursor && <span style={{color: THEME.cyan}}>▍</span>}
          </div>

          {typed.done && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginTop: 8,
                opacity: interpolate(frame, [56, 70], [0, 1], {
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              {items.map(([cmd, desc]) => (
                <div
                  key={cmd}
                  style={{
                    fontSize: 25,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                  }}
                >
                  <span style={{color: THEME.cyan, fontWeight: 700}}>
                    ├ {cmd}
                  </span>
                  <span style={{color: THEME.dimmer}}>→</span>
                  <span style={{color: THEME.dim}}>{desc}</span>
                </div>
              ))}
            </div>
          )}
        </TerminalWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TutScene05Shortcut: React.FC = () => {
  const typed = useTyped('v ip', 18, 44);
  const frame = useCurrentFrame();
  const showShare = frame >= 92;

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.amber} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '115px 56px 305px',
          gap: 34,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <StepBadge label="Langkah 04 · Tips Cepat" color={THEME.amber} />
          <div
            style={{
              marginTop: 18,
              fontFamily: THEME.fontSans,
              fontSize: 56,
              fontWeight: 800,
              color: THEME.white,
              lineHeight: 1.15,
            }}
          >
            Singkat <span style={{color: THEME.amber}}>v ip</span>
            <br />
            + Tombol <span style={{color: THEME.sky}}>Share Link</span>
          </div>
        </div>

        <TerminalWindow title="VeckHub">
          <div style={{fontSize: 36, display: 'flex', gap: 12}}>
            <span style={{color: THEME.cyan, fontWeight: 700}}>❯</span>
            <span style={{color: THEME.amber, fontWeight: 700}}>
              {typed.text}
            </span>
            {typed.showCursor && <span style={{color: THEME.cyan}}>▍</span>}
          </div>

          {typed.done && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                marginTop: 10,
              }}
            >
              <div style={{fontSize: 27, color: THEME.dim}}>
                <span style={{color: THEME.amber, fontWeight: 700}}>v</span> =
                singkatan resmi dari{' '}
                <span style={{color: THEME.cyan, fontWeight: 700}}>VeckHub</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 14,
                  fontSize: 26,
                  padding: '18px 20px',
                  borderRadius: 14,
                  background: 'rgba(74, 222, 128, 0.08)',
                  border: '1.5px solid rgba(74, 222, 128, 0.35)',
                }}
              >
                <span style={{color: THEME.white, fontWeight: 700}}>
                  veckhub ip
                </span>
                <span style={{color: THEME.cyan}}>berhasil dijalankan</span>
                <span style={{color: THEME.green, fontWeight: 800}}>✓</span>
                <span
                  style={{
                    background: '#1f242c',
                    color: '#58a6ff',
                    border: '1.5px solid #30363d',
                    padding: '6px 14px',
                    borderRadius: 8,
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  Share
                </span>
              </div>

              {showShare && (
                <div
                  style={{
                    fontSize: 22,
                    color: THEME.sky,
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1.5px solid rgba(56, 189, 248, 0.35)',
                    padding: '14px 18px',
                    borderRadius: 12,
                    wordBreak: 'break-all',
                  }}
                >
                  Link tersalin: veckhub.cc/jalankan?perintah=ip
                </div>
              )}
            </div>
          )}
        </TerminalWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TutScene06Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const btnP = spring({frame: Math.max(0, frame - 22), fps, config: {damping: 11}});

  return (
    <AbsoluteFill>
      <Background accentColor={THEME.tealBrand} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '100px 64px 290px',
          gap: 30,
          textAlign: 'center',
        }}
      >
        <VeckHubLogo size={250} delay={0} />

        <div
          style={{
            width: '100%',
            display: 'flex',
            gap: 18,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 26,
              color: THEME.amber,
              background: 'rgba(251,191,36,0.1)',
              border: '1.5px solid rgba(251,191,36,0.4)',
              padding: '12px 22px',
              borderRadius: 14,
            }}
          >
            Esc = Batal ketik
          </span>
          <span
            style={{
              fontFamily: THEME.fontMono,
              fontSize: 26,
              color: THEME.rose,
              background: 'rgba(251,113,133,0.1)',
              border: '1.5px solid rgba(251,113,133,0.4)',
              padding: '12px 22px',
              borderRadius: 14,
            }}
          >
            clear = Bersihkan
          </span>
        </div>

        <div
          style={{
            fontFamily: THEME.fontSans,
            fontSize: 58,
            fontWeight: 800,
            color: THEME.white,
            lineHeight: 1.2,
          }}
        >
          Tutorial Selesai!
          <br />
          <span style={{color: THEME.cyan}}>Giliranmu Mencoba</span>
        </div>

        <div
          style={{
            transform: `scale(${btnP})`,
            background: `linear-gradient(135deg, ${THEME.blueBrand}, ${THEME.tealBrand})`,
            color: THEME.bgDark,
            fontFamily: THEME.fontMono,
            fontSize: 44,
            fontWeight: 800,
            padding: '24px 56px',
            borderRadius: 999,
            boxShadow: '0 20px 60px rgba(25, 213, 232, 0.45)',
          }}
        >
          veckhub.cc
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SCENE_MAP: Record<string, React.FC> = {
  '01-tut-hook': TutScene01Intro,
  '02-tut-help': TutScene02Help,
  '03-tut-echo': TutScene03Echo,
  '04-tut-perintah': TutScene04Perintah,
  '05-tut-shortcut': TutScene05Shortcut,
  '06-tut-cta': TutScene06Cta,
};

export const VeckHubTutorial60: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = Math.min(100, Math.max(0, (frame / durationInFrames) * 100));

  return (
    <AbsoluteFill style={{backgroundColor: THEME.bgDark}}>
      <Series>
        {tutorialMeta.scenes.map((scene, index) => {
          const SceneComp = SCENE_MAP[scene.id];
          return (
            <Series.Sequence
              key={scene.id}
              durationInFrames={scene.frames}
              name={scene.title}
            >
              <SceneComp />
              {tutorialMeta.hasAudio && (
                <Audio src={staticFile(scene.audioFile)} volume={1} />
              )}
              <SubtitleBar
                text={CAPTIONS[scene.id] ?? scene.title}
                sceneLabel={scene.title}
                stepIndex={index}
                totalSteps={tutorialMeta.scenes.length}
              />
            </Series.Sequence>
          );
        })}
      </Series>

      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 56,
          right: 56,
          height: 8,
          borderRadius: 999,
          background: 'rgba(255, 255, 255, 0.14)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${THEME.amber}, ${THEME.cyan})`,
            borderRadius: 999,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
