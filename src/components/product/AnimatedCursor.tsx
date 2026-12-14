import React from 'react';
import { useCurrentFrame } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';

export interface CursorWaypoint {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
}

export interface AnimatedCursorProps {
  readonly waypoints: readonly CursorWaypoint[];
  readonly clickFrame?: number;
  readonly accentColor?: string;
}

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  waypoints,
  clickFrame,
  accentColor = '#7C3AED',
}) => {
  const frame = useCurrentFrame();

  if (waypoints.length === 0) {
    return null;
  }

  let x = waypoints[0].x;
  let y = waypoints[0].y;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const curr = waypoints[i];
    const next = waypoints[i + 1];
    if (frame >= curr.frame && frame <= next.frame) {
      x = clampInterpolate(frame, [curr.frame, next.frame], [curr.x, next.x], EASE_IN_OUT_QUART);
      y = clampInterpolate(frame, [curr.frame, next.frame], [curr.y, next.y], EASE_IN_OUT_QUART);
      break;
    }
    if (frame > next.frame) {
      x = next.x;
      y = next.y;
    }
  }

  const entryOpacity = clampInterpolate(
    frame,
    [waypoints[0].frame, waypoints[0].frame + 8],
    [0, 1]
  );

  // Subtle click press scale dip
  let pressScale = 1;
  let rippleRadius = 0;
  let rippleOpacity = 0;

  if (clickFrame !== undefined && frame >= clickFrame) {
    const dt = frame - clickFrame;
    if (dt <= 8) {
      pressScale = dt <= 4
        ? clampInterpolate(dt, [0, 4], [1, 0.84])
        : clampInterpolate(dt, [4, 8], [0.84, 1]);
    }
    if (dt <= 20) {
      rippleRadius = clampInterpolate(dt, [0, 20], [6, 46], EASE_OUT_EXPO);
      rippleOpacity = clampInterpolate(dt, [0, 20], [0.85, 0]);
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        opacity: entryOpacity,
        zIndex: 50,
      }}
    >
      {rippleOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -rippleRadius,
            top: -rippleRadius,
            width: rippleRadius * 2,
            height: rippleRadius * 2,
            borderRadius: '50%',
            border: `3px solid ${accentColor}`,
            opacity: rippleOpacity,
          }}
        />
      )}

      <svg
        width="34"
        height="38"
        viewBox="0 0 28 32"
        style={{
          transform: `scale(${pressScale})`,
          transformOrigin: '4px 4px',
          filter: 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.45))',
        }}
      >
        <path
          d="M 3 2 L 3 24 L 9.5 18.5 L 14.5 28.5 L 18.5 26.5 L 13.5 16.5 L 22 16.5 Z"
          fill="#FFFFFF"
          stroke="#120C24"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
