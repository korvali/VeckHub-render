export const COLORS = {
  bgDeep: '#02040a',
  bgNavy: '#0b1329',
  bgPanel: '#060d1f',
  bgCard: 'rgba(11, 19, 41, 0.9)',
  cyan: '#22d3ee',
  cyanLight: '#a5f3fc',
  blue: '#0284c7',
  blueBright: '#3b82f6',
  green: '#4ade80',
  amber: '#fbbf24',
  rose: '#fb7185',
  purple: '#a855f7',
  orange: '#f97316',
  text: '#e2e8f0',
  textBright: '#f8fafc',
  textDim: 'rgba(226, 232, 240, 0.65)',
  dotRed: '#ff5f57',
  dotYellow: '#ffbd2e',
  dotGreen: '#28c840',
} as const;

export const FONT_MONO =
  "'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Menlo', 'Consolas', monospace";
export const FONT_SANS =
  "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";

export interface SceneTiming {
  id: string;
  num: string;
  title: string;
  audioFile: string;
  audioDurationSec: number;
  durationSec: number;
  startFrame: number;
  durationInFrames: number;
  text: string;
}

export interface TimingManifest {
  hasAudio: boolean;
  voice: string;
  fps: number;
  width: number;
  height: number;
  totalFrames: number;
  totalDurationSec: number;
  scenes: SceneTiming[];
}
