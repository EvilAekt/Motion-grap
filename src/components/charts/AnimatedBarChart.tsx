import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { getStaggerSpring } from '../../animations/stagger';
import { SPRING_SNAPPY } from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';
import type { QuarterlyBarPoint } from '../../data/demo-metrics';

export interface AnimatedBarChartProps {
  readonly data: readonly QuarterlyBarPoint[];
  readonly maxValue?: number;
  readonly barColor: string;
  readonly highlightColor: string;
  readonly labelColor: string;
  readonly trackColor?: string;
  readonly baseDelay?: number;
  readonly height?: number;
  readonly fontFamily?: string;
  readonly monoFontFamily?: string;
}

export const AnimatedBarChart: React.FC<AnimatedBarChartProps> = ({
  data,
  maxValue = 100,
  barColor,
  highlightColor,
  labelColor,
  trackColor = 'rgba(255, 255, 255, 0.07)',
  baseDelay = 12,
  height = 300,
  fontFamily,
  monoFontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 32,
        height,
        width: '100%',
      }}
    >
      {data.map((item, idx) => {
        const progress = getStaggerSpring({
          frame,
          fps,
          index: idx,
          total: data.length,
          stepFrames: 5,
          baseDelay,
          config: SPRING_SNAPPY,
        });

        const ratio = Math.max(0, Math.min(1, item.value / maxValue));
        const fillPercent = clampInterpolate(progress, [0, 1], [0, ratio * 100]);
        const labelOpacity = clampInterpolate(progress, [0.4, 0.95], [0, 1]);
        const activeColor = item.highlight ? highlightColor : barColor;

        return (
          <div
            key={item.label}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              height: '100%',
              justifyContent: 'flex-end',
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily ?? fontFamily,
                fontSize: 22,
                fontWeight: 700,
                color: item.highlight ? highlightColor : labelColor,
                opacity: labelOpacity,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {Math.round(item.value * progress)}%
            </span>
            <div
              style={{
                width: '100%',
                flex: 1,
                backgroundColor: trackColor,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'flex-end',
                overflow: 'hidden',
                padding: 4,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: `${fillPercent}%`,
                  background: `linear-gradient(180deg, ${activeColor} 0%, ${activeColor}99 100%)`,
                  borderRadius: 8,
                }}
              />
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 20,
                fontWeight: 600,
                color: labelColor,
                opacity: 0.85,
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
