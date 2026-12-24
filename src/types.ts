export interface WordTiming {
  text: string;
  startMs: number;
  endMs: number;
}

export interface SubtitleCue {
  text: string;
  startMs: number;
  endMs: number;
  words?: WordTiming[];
}

export interface SceneTimeline {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  narration: string;
  audioFile: string;
  startFrame: number;
  durationInFrames: number;
  audioDurationSec: number;
  paddingBeforeSec: number;
  subtitles: SubtitleCue[];
}

export interface ProjectTimeline {
  title: string;
  voice: string;
  fps: number;
  width: number;
  height: number;
  totalDurationSec: number;
  totalFrames: number;
  generatedBy: string;
  scenes: SceneTimeline[];
}
