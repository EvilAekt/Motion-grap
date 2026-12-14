import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { wipe } from '@remotion/transitions/wipe';
import { z } from 'zod';
import { FONTS, PALETTES } from '../config/video-presets';
import {
  DEMO_KPI_METRICS,
  DEMO_PROGRESS_GAUGES,
  DEMO_QUARTERLY_GROWTH,
} from '../data/demo-metrics';
import { EASE_IN_OUT_QUART } from '../animations/easing';
import { getStaggerSpring } from '../animations/stagger';
import { SPRING_SNAPPY } from '../animations/spring';
import { clampInterpolate } from '../animations/motion-utils';
import { ProceduralBackdrop } from '../components/backgrounds/ProceduralBackdrop';
import { KineticText } from '../components/typography/KineticText';
import { AnimatedCounter } from '../components/charts/AnimatedCounter';
import { AnimatedBarChart } from '../components/charts/AnimatedBarChart';
import { ProgressRing } from '../components/charts/ProgressRing';

export const demo04Schema = z.object({
  reportTitle: z.string(),
  subtitle: z.string(),
});

export type Demo04Props = z.infer<typeof demo04Schema>;

const palette = PALETTES.infographic;

const KpiOverviewScene: React.FC<{ reportTitle: string; subtitle: string }> = ({
  reportTitle,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ padding: '86px 110px', justifyContent: 'space-between' }}>
      <div>
        <KineticText
          text="DATA-DRIVEN MOTION REPORT"
          mode="words"
          delay={2}
          staggerFrames={3}
          travelY={20}
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            letterSpacing: '0.16em',
            color: palette.accent,
            fontWeight: 700,
          }}
        />
        <div style={{ marginTop: 12 }}>
          <KineticText
            text={reportTitle}
            mode="words"
            delay={8}
            staggerFrames={4}
            travelY={40}
            style={{
              fontFamily: FONTS.display,
              fontSize: 62,
              fontWeight: 700,
              color: palette.text,
            }}
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <KineticText
            text={subtitle}
            mode="words"
            delay={16}
            staggerFrames={2}
            travelY={24}
            style={{
              fontFamily: FONTS.body,
              fontSize: 26,
              color: palette.textMuted,
            }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 28 }}>
        {DEMO_KPI_METRICS.map((kpi, idx) => {
          const cardProgress = getStaggerSpring({
            frame,
            fps,
            index: idx,
            total: DEMO_KPI_METRICS.length,
            stepFrames: 5,
            baseDelay: 18,
            config: SPRING_SNAPPY,
          });
          const ty = clampInterpolate(cardProgress, [0, 1], [44, 0]);
          const opacity = clampInterpolate(cardProgress, [0, 0.5], [0, 1]);

          return (
            <div
              key={kpi.id}
              style={{
                flex: 1,
                backgroundColor: palette.surface,
                border: `1px solid ${palette.border}`,
                borderRadius: 18,
                padding: '34px 32px',
                transform: `translate3d(0, ${ty}px, 0)`,
                opacity,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 22,
                  color: palette.textMuted,
                  marginBottom: 18,
                }}
              >
                {kpi.label}
              </div>
              <AnimatedCounter
                value={kpi.value}
                startFrame={24 + idx * 5}
                durationFrames={44}
                decimals={kpi.decimals ?? 0}
                prefix={kpi.prefix ?? ''}
                suffix={kpi.suffix ?? ''}
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 68,
                  fontWeight: 700,
                  color: idx === 0 ? palette.accent : palette.text,
                  display: 'block',
                  marginBottom: 14,
                }}
              />
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  color: palette.accentSecondary,
                }}
              >
                {kpi.deltaLabel}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          backgroundColor: palette.surface,
          border: `1px solid ${palette.border}`,
          borderRadius: 18,
          padding: '28px 36px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 26,
              fontWeight: 600,
              color: palette.text,
            }}
          >
            Quarterly Production Velocity Index
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              color: palette.accent,
            }}
          >
            SCALE 0–100%
          </span>
        </div>
        <AnimatedBarChart
          data={DEMO_QUARTERLY_GROWTH}
          barColor={palette.accentSecondary}
          highlightColor={palette.accent}
          labelColor={palette.text}
          height={230}
          baseDelay={28}
          fontFamily={FONTS.body}
          monoFontFamily={FONTS.mono}
        />
      </div>
    </AbsoluteFill>
  );
};

const GaugesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ padding: '96px 120px', justifyContent: 'center' }}>
      <KineticText
        text="Operational Reliability Benchmarks"
        mode="words"
        delay={6}
        staggerFrames={4}
        travelY={36}
        style={{
          fontFamily: FONTS.display,
          fontSize: 58,
          fontWeight: 700,
          color: palette.text,
          marginBottom: 56,
        }}
      />

      <div style={{ display: 'flex', gap: 36 }}>
        {DEMO_PROGRESS_GAUGES.map((gauge, idx) => {
          const progress = getStaggerSpring({
            frame,
            fps,
            index: idx,
            total: DEMO_PROGRESS_GAUGES.length,
            stepFrames: 6,
            baseDelay: 14,
            config: SPRING_SNAPPY,
          });
          const ty = clampInterpolate(progress, [0, 1], [36, 0]);
          const opacity = clampInterpolate(progress, [0, 0.5], [0, 1]);

          return (
            <div
              key={gauge.id}
              style={{
                flex: 1,
                backgroundColor: palette.surface,
                border: `1px solid ${palette.border}`,
                borderRadius: 20,
                padding: '44px 32px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 24,
                transform: `translate3d(0, ${ty}px, 0)`,
                opacity,
              }}
            >
              <ProgressRing
                percentage={gauge.percentage}
                size={196}
                strokeWidth={14}
                color={idx === 1 ? palette.accent : palette.accentSecondary}
                textColor={palette.text}
                delay={18 + idx * 6}
                monoFontFamily={FONTS.mono}
              />
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 30,
                    fontWeight: 700,
                    color: palette.text,
                    marginBottom: 8,
                  }}
                >
                  {gauge.label}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    color: palette.textMuted,
                  }}
                >
                  {gauge.caption}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// 170 + 148 - 18 = 300 frames (10.0s @ 30fps)
export const DEMO04_DURATION = 300;

export const Demo04InfographicMotion: React.FC<Demo04Props> = ({
  reportTitle,
  subtitle,
}) => {
  return (
    <AbsoluteFill>
      <ProceduralBackdrop
        baseColor={palette.bg}
        accentColor={palette.accent}
        secondaryColor={palette.accentSecondary}
        gridOpacity={0.07}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={170}>
          <KpiOverviewScene reportTitle={reportTitle} subtitle={subtitle} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 18, easing: EASE_IN_OUT_QUART })}
        />
        <TransitionSeries.Sequence durationInFrames={148}>
          <GaugesScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
