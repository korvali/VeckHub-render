import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {SubtitleCue} from '../types';

interface SubtitleOverlayProps {
  cues: SubtitleCue[];
  accent?: string;
}

/**
 * Displays frame-accurate subtitles synchronized to edge-tts WordBoundary timestamps.
 * Active spoken word is highlighted in cyan/accent color with subtle glow.
 */
export const SubtitleOverlay: React.FC<SubtitleOverlayProps> = ({
  cues,
  accent = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = (frame / fps) * 1000;

  const activeCue = cues.find((c) => nowMs >= c.startMs - 40 && nowMs <= c.endMs + 80);
  if (!activeCue) return null;

  const cueLocalStart = activeCue.startMs - 40;
  const cueLocalEnd = activeCue.endMs + 80;
  const fadeIn = interpolate(nowMs, [cueLocalStart, cueLocalStart + 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(nowMs, [cueLocalEnd - 120, cueLocalEnd], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [10, 0]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 42,
      }}
    >
      <div
        style={{
          maxWidth: 1460,
          padding: '14px 30px',
          borderRadius: 18,
          background: 'rgba(2, 6, 18, 0.84)',
          border: `1px solid ${accent}40`,
          boxShadow: `0 12px 36px rgba(0,0,0,0.75), 0 0 24px ${accent}18`,
          backdropFilter: 'blur(12px)',
          opacity,
          transform: `translateY(${translateY}px)`,
          textAlign: 'center',
          lineHeight: 1.4,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 30,
            fontWeight: 600,
            letterSpacing: 0.2,
            color: COLORS.text,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0 8px',
          }}
        >
          {activeCue.words && activeCue.words.length > 0 ? (
            activeCue.words.map((w, idx) => {
              const isActive = nowMs >= w.startMs - 20 && nowMs <= w.endMs + 40;
              const isPast = nowMs > w.endMs + 40;
              return (
                <span
                  key={`${w.text}-${idx}`}
                  style={{
                    color: isActive ? accent : isPast ? '#ffffff' : 'rgba(226, 232, 240, 0.62)',
                    textShadow: isActive ? `0 0 18px ${accent}AA` : 'none',
                    transform: isActive ? 'scale(1.04)' : 'scale(1)',
                    display: 'inline-block',
                    transition: 'color 80ms linear',
                  }}
                >
                  {w.text}
                </span>
              );
            })
          ) : (
            <span>{activeCue.text}</span>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
