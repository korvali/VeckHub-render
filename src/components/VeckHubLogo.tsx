import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

interface VeckHubLogoProps {
  size?: number;
  glow?: boolean;
  spinRing?: boolean;
}

export const VeckHubLogo: React.FC<VeckHubLogoProps> = ({
  size = 200,
  glow = true,
  spinRing = true,
}) => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame / 18), [-1, 1], [0.96, 1.04]);
  const ringRotate = (frame * 0.5) % 360;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {glow && (
        <div
          style={{
            position: 'absolute',
            inset: -size * 0.16,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(18,107,255,0.12) 45%, transparent 72%)',
            transform: `scale(${pulse})`,
            filter: 'blur(12px)',
          }}
        />
      )}

      {spinRing && (
        <div
          style={{
            position: 'absolute',
            inset: -size * 0.08,
            borderRadius: '50%',
            border: '2px dashed rgba(34,211,238,0.35)',
            transform: `rotate(${ringRotate}deg)`,
          }}
        />
      )}

      {/* SVG persis dari V-icon.html milik VeckHub */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1024 1024"
        width={size}
        height={size}
        style={{position: 'relative', zIndex: 2, transform: `scale(${pulse})`}}
      >
        <defs>
          <linearGradient id="vhBorder" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#126BFF" />
            <stop offset="1" stopColor="#19D5E8" />
          </linearGradient>
          <linearGradient id="vhKi" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#126BFF" />
            <stop offset="0.55" stopColor="#0FA8F5" />
            <stop offset="1" stopColor="#22D5E7" />
          </linearGradient>
          <linearGradient id="vhShine" x1="0" y1="0" x2="1" y2="1">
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
          stroke="url(#vhBorder)"
          strokeWidth="24"
        />
        <circle
          cx="512"
          cy="512"
          r="380"
          fill="none"
          stroke="#0A55FF"
          strokeOpacity=".18"
          strokeWidth="18"
        />
        <path
          d="M295 335 H415 L512 566 L609 335 H729 L560 689 H464 Z"
          fill="url(#vhKi)"
        />
        <path
          d="M295 335 H415 L512 566 L560 689 H464 L295 400 Z"
          fill="url(#vhShine)"
        />
      </svg>
    </div>
  );
};
