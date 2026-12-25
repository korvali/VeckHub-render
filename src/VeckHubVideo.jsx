import React, { useEffect, useMemo, useRef } from 'react';
import {
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import timelineData from './timeline.json';
import { drawIKStickman, drawTerminalRain, clamp } from './ikEngine';
import { SceneStage, VeckHubLogo } from './scenes';
import './styles.css';

function findSegmentAtMs(segments, currentMs) {
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (currentMs >= seg.startMs && currentMs <= seg.endMs) {
      return { active: seg, index: i, inPause: false };
    }
    if (i < segments.length - 1 && currentMs > seg.endMs && currentMs < segments[i + 1].startMs) {
      return { active: seg, index: i, inPause: true };
    }
  }
  if (segments.length > 0 && currentMs < segments[0].startMs) {
    return { active: segments[0], index: 0, inPause: true };
  }
  const lastIdx = Math.max(0, segments.length - 1);
  return { active: segments[lastIdx] || null, index: lastIdx, inPause: true };
}

export const VeckHubVideo = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const canvasRef = useRef(null);

  const timeSec = frame / fps;
  const currentMs = timeSec * 1000;
  const segments = timelineData.segments || [];

  const { active, index, inPause } = useMemo(
    () => findSegmentAtMs(segments, currentMs),
    [segments, currentMs]
  );

  const prevSeg = index > 0 ? segments[index - 1] : null;
  const isBimaSpeaking = !!(active && !inPause && active.speaker === 'bima');
  const isRakaSpeaking = !!(active && !inPause && active.speaker === 'raka');

  const localFrame = active ? Math.max(0, frame - active.startFrame) : 0;
  const segProgress = active
    ? clamp((currentMs - active.startMs) / Math.max(1, active.durationMs), 0, 1)
    : 0;
  const transitionAlpha = active
    ? clamp((currentMs - active.startMs) / 420, 0, 1)
    : 1;

  const bimaGesture = active
    ? active.speaker === 'bima'
      ? active.gesture
      : active.listenerGesture || 'attentive_nod'
    : 'attentive_nod';
  const bimaPrevGesture = prevSeg
    ? prevSeg.speaker === 'bima'
      ? prevSeg.gesture
      : prevSeg.listenerGesture || 'attentive_nod'
    : 'attentive_nod';

  const rakaGesture = active
    ? active.speaker === 'raka'
      ? active.gesture
      : active.listenerGesture || 'attentive_nod'
    : 'attentive_nod';
  const rakaPrevGesture = prevSeg
    ? prevSeg.speaker === 'raka'
      ? prevSeg.gesture
      : prevSeg.listenerGesture || 'attentive_nod'
    : 'attentive_nod';

  // Render 2 Stickman IK + Latar Lantai Terminal + Efek Hujan Easter Egg di Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const floorY = 1096;

    // Latar hujan terminal saat scene terakhir (VeckHub --hujan)
    if (active && active.scene === 'ai_rain_outro') {
      const rainFade = clamp(segProgress * 2.2, 0, 1);
      drawTerminalRain(ctx, width, floorY, timeSec, rainFade);
    }

    // Dek lantai terminal futuristik
    const floorGrad = ctx.createLinearGradient(0, floorY, 0, height);
    floorGrad.addColorStop(0, '#0f1b38');
    floorGrad.addColorStop(0.25, '#070f24');
    floorGrad.addColorStop(1, '#02040a');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, floorY, width, height - floorY);

    // Garis horizon cyan menyala
    ctx.fillStyle = '#22d3ee';
    ctx.shadowColor = '#22d3ee';
    ctx.shadowBlur = 16;
    ctx.fillRect(0, floorY, width, 3);
    ctx.shadowBlur = 0;

    // Garis perspektif dek
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.14)';
    ctx.lineWidth = 1.4;
    for (let x = -120; x <= width + 120; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, floorY + 3);
      ctx.lineTo(width * 0.5 + (x - width * 0.5) * 1.48, height);
      ctx.stroke();
    }

    // Bima (Kiri, Pemula - menghadap kanan)
    drawIKStickman(ctx, {
      x: 200,
      baseY: floorY - 2,
      scale: 1.88,
      facing: 1,
      bodyColor: '#f1f5f9',
      accent: '#fbbf24',
      scarfColor: '#d97706',
      badgeLabel: 'Bima (Pemula)',
      isSpeaking: isBimaSpeaking,
      gesture: bimaGesture,
      prevGesture: bimaPrevGesture,
      transitionAlpha,
      timeSec,
      phase: 0.4,
    });

    // Raka (Kanan, Mentor - menghadap kiri)
    drawIKStickman(ctx, {
      x: 520,
      baseY: floorY - 2,
      scale: 1.92,
      facing: -1,
      bodyColor: '#e0f2fe',
      accent: '#22d3ee',
      scarfColor: '#0284c7',
      badgeLabel: 'Raka (Mentor)',
      isSpeaking: isRakaSpeaking,
      gesture: rakaGesture,
      prevGesture: rakaPrevGesture,
      transitionAlpha,
      timeSec,
      phase: 2.1,
    });
  }, [
    width,
    height,
    timeSec,
    active,
    segProgress,
    isBimaSpeaking,
    isRakaSpeaking,
    bimaGesture,
    bimaPrevGesture,
    rakaGesture,
    rakaPrevGesture,
    transitionAlpha,
  ]);

  const progressPct = clamp((frame / Math.max(1, durationInFrames - 1)) * 100, 0, 100);
  const elapsedSec = Math.floor(timeSec);
  const totalSec = Math.round(durationInFrames / fps);
  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="video-root">
      {/* Audio AI edge-tts id-ID-ArdiNeural (otomatis aktif setelah generate_tts.py) */}
      {timelineData.hasAudio && (
        <Audio src={staticFile(timelineData.audioFile)} />
      )}

      <div className="bg-grid" />
      <div className="bg-glow-top" />

      {/* Top Brand Header */}
      <div className="top-bar">
        <div className="brand-chip">
          <VeckHubLogo size={34} />
          <span>VeckHub</span>
        </div>
        <div className="episode-chip">PANDUAN PEMULA • 01</div>
      </div>

      {/* Upper Dynamic Visual Element */}
      <div className="scene-wrapper">
        {active && (
          <SceneStage
            scene={active.scene}
            localFrame={localFrame}
            fps={fps}
            progress={segProgress}
          />
        )}
      </div>

      {/* 2 Stickman IK Canvas */}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="stickman-canvas"
      />

      {/* Footer Progress */}
      <div className="footer-bar">
        <div className="footer-meta">
          <span>veckhub.cc</span>
          <span>
            {formatTime(elapsedSec)} / {formatTime(totalSec)}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>
    </div>
  );
};
