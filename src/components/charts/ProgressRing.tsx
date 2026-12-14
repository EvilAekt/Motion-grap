import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { animateSpring, SPRING_SMOOTH } from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';

export interface ProgressRingProps {
  readonly percentage: number;
  readonly size?: number;
  readonly strokeWidth?: number;
  readonly color: string;
  readonly trackColor?: string;
  readonly textColor: string;
  readonly delay?: number;
  readonly monoFontFamily?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percentage,
  size = 156,
  strokeWidth = 12,
  color,
  trackColor = 'rgba(255, 255, 255, 0.1)',
  textColor,
  delay = 0,
  monoFontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = animateSpring({
    frame,
    fps,
    delay,
    config: SPRING_SMOOTH,
  });

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetRatio = Math.max(0, Math.min(1, percentage / 100));
  const animatedRatio = clampInterpolate(progress, [0, 1], [0, targetRatio]);
  const dashOffset = circumference * (1 - animatedRatio);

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
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span
        style={{
          position: 'absolute',
          fontFamily: monoFontFamily,
          fontSize: Math.round(size * 0.21),
          fontWeight: 700,
          color: textColor,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {Math.round(percentage * progress)}%
      </span>
    </div>
  );
};
