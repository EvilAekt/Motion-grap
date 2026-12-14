import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export interface ProceduralBackdropProps {
  readonly baseColor: string;
  readonly accentColor: string;
  readonly secondaryColor?: string;
  readonly showGrid?: boolean;
  readonly gridOpacity?: number;
  readonly grainOpacity?: number;
}

export const ProceduralBackdrop: React.FC<ProceduralBackdropProps> = ({
  baseColor,
  accentColor,
  secondaryColor = accentColor,
  showGrid = true,
  gridOpacity = 0.08,
  grainOpacity = 0.04,
}) => {
  const frame = useCurrentFrame();

  const glowX = 28 + Math.sin(frame * 0.018) * 12;
  const glowY = 25 + Math.cos(frame * 0.014) * 10;
  const glow2X = 76 + Math.cos(frame * 0.015) * 10;
  const glow2Y = 74 + Math.sin(frame * 0.019) * 10;
  const grainOffset = (frame * 37) % 200;

  return (
    <AbsoluteFill style={{ backgroundColor: baseColor, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(circle at ${glowX}% ${glowY}%, ${accentColor}33 0%, transparent 48%),
            radial-gradient(circle at ${glow2X}% ${glow2Y}%, ${secondaryColor}2B 0%, transparent 52%)
          `,
        }}
      />

      {showGrid && (
        <AbsoluteFill
          style={{
            opacity: gridOpacity,
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)
            `,
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(circle at center, black 35%, transparent 88%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 88%)',
          }}
        />
      )}

      {grainOpacity > 0 && (
        <AbsoluteFill
          style={{
            opacity: grainOpacity,
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.8) 0.7px, transparent 0.7px)',
            backgroundSize: '6px 6px',
            backgroundPosition: `${grainOffset}px ${grainOffset * 0.7}px`,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
