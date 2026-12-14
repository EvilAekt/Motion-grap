import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';

export interface AmbientParticlesProps {
  readonly count?: number;
  readonly color?: string;
  readonly maxSize?: number;
  readonly speed?: number;
  readonly seedPrefix?: string;
}

export const AmbientParticles: React.FC<AmbientParticlesProps> = ({
  count = 24,
  color = '#FFFFFF',
  maxSize = 6,
  speed = 0.012,
  seedPrefix = 'particle',
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
      const baseY = ((Math.sin(i * 78.233) * 29431.123) % 1 + 1) % 1;
      const depth = 0.35 + ((i % 5) / 4) * 0.65;
      return {
        id: i,
        baseX: baseX * width,
        baseY: baseY * height,
        size: Math.max(2, maxSize * depth),
        opacity: 0.14 + depth * 0.35,
        depth,
      };
    });
  }, [count, width, height, maxSize]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map((p) => {
        const dx = noise2D(`${seedPrefix}-x-${p.id}`, frame * speed, p.id * 0.1) * 46 * p.depth;
        const dy = noise2D(`${seedPrefix}-y-${p.id}`, p.id * 0.1, frame * speed) * 46 * p.depth;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.baseX,
              top: p.baseY,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: color,
              opacity: p.opacity,
              transform: `translate3d(${dx}px, ${dy}px, 0)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
