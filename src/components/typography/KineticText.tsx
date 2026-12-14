import React from 'react';
import { useCurrentFrame, useVideoConfig, type SpringConfig } from 'remotion';
import { animateSpring, SPRING_OVERSHOOT, SPRING_SNAPPY } from '../../animations/spring';
import { getStaggerDelay, type StaggerMode } from '../../animations/stagger';
import { clampInterpolate } from '../../animations/motion-utils';

export interface KineticTextProps {
  readonly text: string;
  readonly mode?: 'chars' | 'words' | 'lines';
  readonly delay?: number;
  readonly staggerFrames?: number;
  readonly staggerOrder?: StaggerMode;
  readonly maskReveal?: boolean;
  readonly overshoot?: boolean;
  readonly travelY?: number;
  readonly trackingStart?: number;
  readonly trackingEnd?: number;
  readonly springConfig?: Partial<SpringConfig>;
  readonly style?: React.CSSProperties;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  mode = 'words',
  delay = 0,
  staggerFrames = 3,
  staggerOrder = 'forward',
  maskReveal = true,
  overshoot = false,
  travelY = 48,
  trackingStart = 0,
  trackingEnd = 0,
  springConfig,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tokens = React.useMemo(() => {
    if (mode === 'lines') {
      return text.split('\n');
    }
    if (mode === 'chars') {
      return Array.from(text);
    }
    return text.split(' ');
  }, [text, mode]);

  const activeSpring = springConfig ?? (overshoot ? SPRING_OVERSHOOT : SPRING_SNAPPY);

  const trackingProgress = animateSpring({
    frame,
    fps,
    delay,
    config: activeSpring,
  });
  const letterSpacing = clampInterpolate(
    trackingProgress,
    [0, 1],
    [trackingStart, trackingEnd]
  );

  return (
    <span
      style={{
        display: mode === 'lines' ? 'flex' : 'inline-flex',
        flexDirection: mode === 'lines' ? 'column' : 'row',
        flexWrap: mode === 'lines' ? 'nowrap' : 'wrap',
        letterSpacing: trackingStart !== trackingEnd ? `${letterSpacing}em` : style?.letterSpacing,
        ...style,
      }}
    >
      {tokens.map((token, idx) => {
        const itemDelay = getStaggerDelay(
          idx,
          tokens.length,
          staggerFrames,
          staggerOrder,
          delay
        );
        const progress = animateSpring({
          frame,
          fps,
          delay: itemDelay,
          config: activeSpring,
        });

        const y = clampInterpolate(progress, [0, 1], [travelY, 0]);
        const scale = overshoot
          ? clampInterpolate(progress, [0, 0.7, 1], [0.82, 1.06, 1])
          : 1;
        const opacity = clampInterpolate(progress, [0, 0.35], [0, 1]);
        const displayToken =
          mode === 'chars' && token === ' '
            ? '\u00A0'
            : mode === 'words' && idx < tokens.length - 1
              ? `${token}\u00A0`
              : token;

        return (
          <span
            key={`${idx}-${token}`}
            style={{
              display: 'inline-block',
              overflow: maskReveal ? 'hidden' : 'visible',
              paddingBottom: maskReveal ? '0.12em' : undefined,
              marginBottom: maskReveal ? '-0.12em' : undefined,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
                opacity,
                transformOrigin: 'center bottom',
              }}
            >
              {displayToken}
            </span>
          </span>
        );
      })}
    </span>
  );
};
