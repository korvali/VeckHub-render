import React from 'react';

interface VeckHubLogoProps {
  size?: number;
  style?: React.CSSProperties;
}

export const VeckHubLogo: React.FC<VeckHubLogoProps> = ({ size = 200, style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1024 1024"
    width={size}
    height={size}
    style={{
      filter: 'drop-shadow(0 0 32px rgba(34, 211, 238, 0.42))',
      ...style,
    }}
  >
    <defs>
      <linearGradient id="pBorder" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#126BFF" />
        <stop offset="1" stopColor="#19D5E8" />
      </linearGradient>
      <linearGradient id="pKi" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#126BFF" />
        <stop offset="0.55" stopColor="#0FA8F5" />
        <stop offset="1" stopColor="#22D5E7" />
      </linearGradient>
      <linearGradient id="pShine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.16" />
        <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    <circle cx="512" cy="512" r="400" fill="#020A18" stroke="url(#pBorder)" strokeWidth="24" />
    <circle cx="512" cy="512" r="380" fill="none" stroke="#0A55FF" strokeOpacity="0.14" strokeWidth="18" />
    <path d="M295 335 H415 L512 566 L609 335 H729 L560 689 H464 Z" fill="url(#pKi)" />
    <path d="M295 335 H415 L512 566 L560 689 H464 L295 400 Z" fill="url(#pShine)" />
  </svg>
);
