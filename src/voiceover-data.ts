export type SceneId =
  | '01-hook'
  | '02-definition'
  | '03-why'
  | '04-privacy'
  | '05-ai-mode'
  | '06-terminal-ux'
  | '07-addon-rain'
  | '08-docs'
  | '09-cta';

export interface SceneMeta {
  id: SceneId;
  title: string;
  audioFile: string;
  audioDurationSec: number;
  durationSec: number;
  frames: number;
}

export interface VoiceoverMeta {
  voice: string;
  rate: string;
  pitch: string;
  fps: number;
  hasAudio: boolean;
  totalFrames: number;
  totalDurationSec: number;
  scenes: SceneMeta[];
}

export const SCENE_CAPTIONS: Record<SceneId, string> = {
  '01-hook':
    'Capek buka puluhan tab cuma buat pakai tools berbeda? Kenalin, VeckHub!',
  '02-definition':
    'Terminal platform dengan berbagai tools untuk semua kalangan dalam 1 aplikasi.',
  '03-why':
    '100% gratis, tanpa login, dan tanpa limit. Buka veckhub.cc, langsung pakai!',
  '04-privacy':
    '100% diproses di browser kamu tanpa server VeckHub. Data & API Key tetap lokal.',
  '05-ai-mode':
    'Mode AI: OpenAI, Gemini, Groq, atau BYOS — bebas custom model & kepribadian AI!',
  '06-terminal-ux':
    'Ketik help untuk tutorial, perintah untuk daftar tools, atau singkat v ip + Share URL.',
  '07-addon-rain':
    'Mendukung Add-on modular, riwayat 10 perintah, PWA, dan easter egg VeckHub --hujan.',
  '08-docs':
    'Dilengkapi menu Article berisi panduan lengkap untuk pengguna non-IT maupun developer.',
  '09-cta':
    'Satu terminal, semua tools. Coba gratis sekarang di veckhub.cc!',
};
