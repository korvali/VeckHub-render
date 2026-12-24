import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from '../theme';

interface VeckHubLogoProps {
  size?: number;
  delay?: number;
  glow?: boolean;
}

export const VeckHubLogo: React.FC<VeckHubLogoProps> = ({
  size = 240,
  delay = 0,
  glow = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {damping: 12, stiffness: 120, mass: 0.7},
  });

  const pulse = glow
    ? interpolate(Math.sin(frame / 14), [-1, 1], [0.55, 1])
    : 0;

  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        filter: glow
          ? `drop-shadow(0 0 ${Math.round(size * 0.16)}px ${THEME.tealBrand}${Math.round(
              pulse * 140
            )
              .toString(16)
              .padStart(2, '0')})`
          : undefined,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1024 1024"
        width={size}
        height={size}
      >
        <defs>
          <linearGradient id="vh-border" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#126BFF" />
            <stop offset="1" stopColor="#19D5E8" />
          </linearGradient>
          <linearGradient id="vh-ki" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#126BFF" />
            <stop offset="0.55" stopColor="#0FA8F5" />
            <stop offset="1" stopColor="#22D5E7" />
          </linearGradient>
          <linearGradient id="vh-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".14" />
            <stop offset=".45" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="512"
          cy="512"
          r="400"
          fill="#020A18"
          stroke="url(#vh-border)"
          strokeWidth="24"
        />
        <circle
          cx="512"
          cy="512"
          r="380"
          fill="none"
          stroke="#0A55FF"
          strokeOpacity=".16"
          strokeWidth="18"
        />
        <path
          d="M295 335 H415 L512 566 L609 335 H729 L560 689 H464 Z"
          fill="url(#vh-ki)"
        />
        <path
          d="M295 335 H415 L512 566 L560 689 H464 L295 400 Z"
          fill="url(#vh-shine)"
        />
      </svg>
    </div>
  );
};
