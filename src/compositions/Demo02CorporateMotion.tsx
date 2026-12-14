import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { z } from 'zod';
import { FONTS, PALETTES } from '../config/video-presets';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../animations/easing';
import { animateSpring, SPRING_SMOOTH, SPRING_SNAPPY } from '../animations/spring';
import { getStaggerSpring } from '../animations/stagger';
import { clampInterpolate } from '../animations/motion-utils';
import { ProceduralBackdrop } from '../components/backgrounds/ProceduralBackdrop';
import { KineticText } from '../components/typography/KineticText';
import { MorphingShape } from '../components/shapes/MorphingShape';

export const demo02Schema = z.object({
  brandName: z.string(),
  tagline: z.string(),
  pillars: z.array(
    z.object({
      code: z.string(),
      title: z.string(),
      detail: z.string(),
    })
  ),
});

export type Demo02Props = z.infer<typeof demo02Schema>;

const palette = PALETTES.corporate;

const LOGO_HEX_PATH = 'M 120 20 L 207 70 L 207 170 L 120 220 L 33 170 L 33 70 Z';
const LOGO_INNER_DIAMOND = 'M 120 55 L 175 120 L 120 185 L 65 120 Z';

const CorporateIntroScene: React.FC<{ brandName: string; tagline: string }> = ({
  brandName,
  tagline,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProgress = clampInterpolate(frame, [6, 44], [0, 1], EASE_OUT_EXPO);
  const innerMorph = animateSpring({ frame, fps, delay: 20, config: SPRING_SMOOTH });
  const logoScale = clampInterpolate(
    animateSpring({ frame, fps, delay: 4, config: SPRING_SNAPPY }),
    [0, 1],
    [0.86, 1]
  );

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: 96,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 220,
            height: 220,
            transform: `scale(${logoScale})`,
          }}
        >
          <MorphingShape
            fromPath={LOGO_HEX_PATH}
            toPath={LOGO_HEX_PATH}
            progress={1}
            drawProgress={drawProgress}
            width={220}
            height={220}
            stroke={palette.accent}
            strokeWidth={6}
            fill={`${palette.accent}14`}
          />
          <div style={{ position: 'absolute', inset: 0 }}>
            <MorphingShape
              fromPath={LOGO_INNER_DIAMOND}
              toPath={LOGO_INNER_DIAMOND}
              progress={1}
              drawProgress={innerMorph}
              width={220}
              height={220}
              stroke={palette.accentSecondary}
              strokeWidth={5}
              fill={`${palette.accentSecondary}22`}
            />
          </div>
        </div>

        <KineticText
          text={brandName}
          mode="chars"
          delay={22}
          staggerFrames={2}
          travelY={40}
          style={{
            fontFamily: FONTS.display,
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: palette.text,
          }}
        />

        <KineticText
          text={tagline}
          mode="words"
          delay={38}
          staggerFrames={3}
          travelY={26}
          style={{
            fontFamily: FONTS.body,
            fontSize: 30,
            fontWeight: 500,
            color: palette.textMuted,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const CorporatePillarsScene: React.FC<{
  pillars: Demo02Props['pillars'];
}> = ({ pillars }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerLine = clampInterpolate(frame, [4, 30], [0, 320], EASE_OUT_EXPO);

  return (
    <AbsoluteFill
      style={{
        padding: '96px 120px',
        justifyContent: 'center',
      }}
    >
      <div style={{ marginBottom: 48 }}>
        <KineticText
          text="ENTERPRISE MOTION ARCHITECTURE"
          mode="words"
          delay={4}
          staggerFrames={3}
          travelY={24}
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            letterSpacing: '0.16em',
            color: palette.accent,
            fontWeight: 600,
          }}
        />
        <div style={{ marginTop: 14 }}>
          <KineticText
            text="Built for Clarity at Scale"
            mode="words"
            delay={10}
            staggerFrames={4}
            travelY={42}
            style={{
              fontFamily: FONTS.display,
              fontSize: 64,
              fontWeight: 700,
              color: palette.text,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 18,
            width: headerLine,
            height: 4,
            borderRadius: 2,
            background: `linear-gradient(90deg, ${palette.accent}, ${palette.accentSecondary})`,
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: 32 }}>
        {pillars.map((pillar, idx) => {
          const progress = getStaggerSpring({
            frame,
            fps,
            index: idx,
            total: pillars.length,
            stepFrames: 6,
            baseDelay: 18,
            config: SPRING_SNAPPY,
          });
          const ty = clampInterpolate(progress, [0, 1], [48, 0]);
          const opacity = clampInterpolate(progress, [0, 0.5], [0, 1]);

          return (
            <div
              key={pillar.code}
              style={{
                flex: 1,
                backgroundColor: palette.surface,
                border: `1px solid ${palette.border}`,
                borderTop: `4px solid ${idx % 2 === 0 ? palette.accent : palette.accentSecondary}`,
                borderRadius: 16,
                padding: '38px 34px',
                transform: `translate3d(0, ${ty}px, 0)`,
                opacity,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: palette.accent,
                  marginBottom: 16,
                  fontWeight: 700,
                }}
              >
                {pillar.code}
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 34,
                  fontWeight: 700,
                  color: palette.text,
                  marginBottom: 14,
                }}
              >
                {pillar.title}
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 22,
                  lineHeight: 1.5,
                  color: palette.textMuted,
                }}
              >
                {pillar.detail}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// 135 + 185 - 20 = 300 frames (10.0s @ 30fps)
export const DEMO02_DURATION = 300;

export const Demo02CorporateMotion: React.FC<Demo02Props> = ({
  brandName,
  tagline,
  pillars,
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
        <TransitionSeries.Sequence durationInFrames={135}>
          <CorporateIntroScene brandName={brandName} tagline={tagline} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 20, easing: EASE_IN_OUT_QUART })}
        />
        <TransitionSeries.Sequence durationInFrames={185}>
          <CorporatePillarsScene pillars={pillars} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
