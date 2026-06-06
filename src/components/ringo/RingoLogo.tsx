'use client';

import React from 'react';

interface RingoLogoProps {
  size?: number;
}

// Source asset is a 936x356 lockup (icon + "Ripe Lead AI" wordmark) cropped
// from the brand artwork, transparent background — reads cleanly on light or dark.
const ASPECT_RATIO = 936 / 356;

// Brand mark: "Ripe Lead AI" lockup. `size` sets the rendered height in px;
// width follows the source aspect ratio so the wordmark never distorts.
export function RingoLogo({ size = 28 }: RingoLogoProps) {
  const height = Math.round(size * 1.7);
  const width = Math.round(height * ASPECT_RATIO);

  return (
    <img
      src="/logo-full.png"
      alt="Ripe Lead AI"
      width={width}
      height={height}
      style={{ height, width: 'auto', display: 'block', userSelect: 'none' }}
      draggable={false}
    />
  );
}
