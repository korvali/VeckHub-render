export interface WordTiming {
  text: string;
  startMs: number;
  endMs: number;
}

export interface SubtitleCue {
  text: string;
  startMs: number;
  endMs: number;
  words: WordTiming[];
}

export interface SceneData {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  narration: string;
  audioFile: string;
  hasAudio: boolean;
  leadInMs: number;
  audioDurationMs: number;
  durationMs: number;
  startFrame: number;
  durationInFrames: number;
  cues: SubtitleCue[];
}

export interface TimelineData {
  title: string;
  voice: string;
  rate: string;
  fps: number;
  width: number;
  height: number;
  totalFrames: number;
  totalDurationMs: number;
  isEstimatedTiming: boolean;
  scenes: SceneData[];
}
