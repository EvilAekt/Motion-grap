import React from 'react';
import { evolvePath, interpolatePath } from '@remotion/paths';

export interface MorphingShapeProps {
  readonly fromPath: string;
  readonly toPath: string;
  readonly progress: number;
  readonly drawProgress?: number;
  readonly width?: number;
  readonly height?: number;
  readonly viewBox?: string;
  readonly fill?: string;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly style?: React.CSSProperties;
}

export const MorphingShape: React.FC<MorphingShapeProps> = ({
  fromPath,
  toPath,
  progress,
  drawProgress = 1,
  width = 320,
  height = 320,
  viewBox = '0 0 240 240',
  fill = 'none',
  stroke = '#FFFFFF',
  strokeWidth = 4,
  style,
}) => {
  const clampedMorph = Math.max(0, Math.min(1, progress));
  const clampedDraw = Math.max(0, Math.min(1, drawProgress));

  const d =
    fromPath === toPath
      ? fromPath
      : interpolatePath(clampedMorph, fromPath, toPath);

  const evolved = clampedDraw < 1 ? evolvePath(clampedDraw, d) : null;

  return (
    <svg width={width} height={height} viewBox={viewBox} style={style}>
      <path
        d={d}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={evolved?.strokeDasharray}
        strokeDashoffset={evolved?.strokeDashoffset}
      />
    </svg>
  );
};
