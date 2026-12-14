import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { animateSpring } from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';
import type { ProductTheme } from '../../config/product-theme';

export interface FloatingCardProps {
  readonly theme: ProductTheme;
  readonly children: React.ReactNode;
  readonly variant?: 'light' | 'dark';
  readonly delay?: number;
  readonly travelY?: number;
  readonly glowBorder?: boolean;
  readonly padding?: number | string;
  readonly style?: React.CSSProperties;
}

export const FloatingCard: React.FC<FloatingCardProps> = ({
  theme,
  children,
  variant = 'light',
  delay = 0,
  travelY = 44,
  glowBorder = false,
  padding = 28,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = animateSpring({
    frame,
    fps,
    delay,
    config: theme.animation.spring.snappy,
  });

  const ty = clampInterpolate(progress, [0, 1], [travelY, 0]);
  const scale = clampInterpolate(progress, [0, 1], [0.94, 1]);
  const opacity = clampInterpolate(progress, [0, 0.4], [0, 1]);

  const isLight = variant === 'light';

  return (
    <div
      style={{
        backgroundColor: isLight ? theme.colors.surfaceLight : theme.colors.surface,
        color: isLight ? theme.colors.textDark : theme.colors.text,
        borderRadius: theme.spacing.cardRadius,
        border: glowBorder
          ? `1.5px solid ${theme.colors.secondary}`
          : `1px solid ${isLight ? theme.colors.borderLight : theme.colors.border}`,
        boxShadow: isLight ? theme.shadows.cardLight : theme.shadows.card,
        padding,
        transform: `translate3d(0, ${ty}px, 0) scale(${scale})`,
        opacity,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
