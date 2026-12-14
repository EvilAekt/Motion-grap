import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { z } from 'zod';
import { FONTS, PALETTES } from '../config/video-presets';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../animations/easing';
import { animateSpring, SPRING_OVERSHOOT, SPRING_SNAPPY } from '../animations/spring';
import { clampInterpolate } from '../animations/motion-utils';
import { KineticText } from '../components/typography/KineticText';
import { ProceduralBackdrop } from '../components/backgrounds/ProceduralBackdrop';

export const demo01Schema = z.object({
  kicker: z.string(),
  headline: z.string(),
  statement: z.string(),
  closingWord: z.string(),
});

export type Demo01Props = z.infer<typeof demo01Schema>;

const palette = PALETTES.editorial;

const BeatOne: React.FC<{ kicker: string; headline: string }> = ({ kicker, headline }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const isCompact = width < 1200;

  const lineProgress = animateSpring({
    frame,
    fps,
    delay: 4,
    config: SPRING_SNAPPY,
  });
  const ruleWidth = clampInterpolate(lineProgress, [0, 1], [0, isCompact ? 180 : 280]);

  return (
    <AbsoluteFill
      style={{
        padding: isCompact ? '120px 72px' : '96px 120px',
        justifyContent: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28 }}>
        <div
          style={{
            width: ruleWidth,
            height: 4,
            backgroundColor: palette.accent,
            borderRadius: 2,
          }}
        />
        <KineticText
          text={kicker}
          mode="chars"
          delay={6}
          staggerFrames={2}
          travelY={24}
          style={{
            fontFamily: FONTS.mono,
            fontSize: isCompact ? 24 : 26,
            letterSpacing: '0.18em',
            color: palette.accentSecondary,
            fontWeight: 600,
          }}
        />
      </div>

      <KineticText
        text={headline}
        mode="chars"
        delay={14}
        staggerFrames={2}
        staggerOrder="center"
        overshoot
        travelY={96}
        trackingStart={0.08}
        trackingEnd={-0.03}
        springConfig={SPRING_OVERSHOOT}
        style={{
          fontFamily: FONTS.display,
          fontSize: isCompact ? 88 : 118,
          fontWeight: 700,
          lineHeight: 1.02,
          color: palette.text,
        }}
      />
    </AbsoluteFill>
  );
};

const BeatTwo: React.FC<{ statement: string }> = ({ statement }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const isCompact = width < 1200;

  const pillWidth = clampInterpolate(frame, [8, 34], [0, isCompact ? 860 : 1220], EASE_OUT_EXPO);
  const tagScale = clampInterpolate(frame, [16, 40], [0.85, 1], EASE_OUT_EXPO);
  const tagOpacity = clampInterpolate(frame, [16, 32], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        padding: isCompact ? '120px 72px' : '96px 120px',
        justifyContent: 'center',
        backgroundColor: palette.surface,
      }}
    >
      <div
        style={{
          marginBottom: 32,
          opacity: tagOpacity,
          transform: `scale(${tagScale})`,
          transformOrigin: 'left center',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 14,
          padding: '10px 22px',
          borderRadius: 999,
          border: `1px solid ${palette.accent}`,
          backgroundColor: `${palette.accent}1A`,
          alignSelf: 'flex-start',
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: palette.accent,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            color: palette.text,
            letterSpacing: '0.12em',
          }}
        >
          TIMING • SPACING • OVERSHOOT
        </span>
      </div>

      <KineticText
        text={statement}
        mode="words"
        delay={10}
        staggerFrames={3}
        travelY={60}
        style={{
          fontFamily: FONTS.display,
          fontSize: isCompact ? 68 : 88,
          fontWeight: 700,
          lineHeight: 1.12,
          color: palette.text,
          maxWidth: isCompact ? 920 : 1400,
        }}
      />

      <div
        style={{
          marginTop: 48,
          width: pillWidth,
          height: 3,
          background: `linear-gradient(90deg, ${palette.accent}, ${palette.accentSecondary}, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};

const BeatThree: React.FC<{ closingWord: string }> = ({ closingWord }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const isCompact = width < 1200;

  const badgeY = clampInterpolate(frame, [18, 42], [24, 0], EASE_OUT_EXPO);
  const badgeOpacity = clampInterpolate(frame, [18, 36], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: 72,
      }}
    >
      <KineticText
        text={closingWord}
        mode="chars"
        delay={4}
        staggerFrames={2}
        staggerOrder="edges"
        overshoot
        travelY={110}
        springConfig={SPRING_OVERSHOOT}
        style={{
          fontFamily: FONTS.display,
          fontSize: isCompact ? 116 : 164,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          color: palette.accent,
          textAlign: 'center',
          justifyContent: 'center',
        }}
      />
      <div
        style={{
          marginTop: 28,
          opacity: badgeOpacity,
          transform: `translate3d(0, ${badgeY}px, 0)`,
          fontFamily: FONTS.mono,
          fontSize: isCompact ? 22 : 26,
          letterSpacing: '0.24em',
          color: palette.textMuted,
        }}
      >
        FRAME-ACCURATE MOTION ENGINE
      </div>
    </AbsoluteFill>
  );
};

// Beat durations: 88 + 92 + 90 - (15 + 15) = 240 frames (8.0s @ 30fps)
export const DEMO01_DURATION = 240;

export const Demo01KineticTypography: React.FC<Demo01Props> = ({
  kicker,
  headline,
  statement,
  closingWord,
}) => {
  return (
    <AbsoluteFill>
      <ProceduralBackdrop
        baseColor={palette.bg}
        accentColor={palette.accent}
        secondaryColor={palette.accentSecondary}
        gridOpacity={0.06}
      />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={88}>
          <BeatOne kicker={kicker} headline={headline} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: 15, easing: EASE_IN_OUT_QUART })}
        />
        <TransitionSeries.Sequence durationInFrames={92}>
          <BeatTwo statement={statement} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence durationInFrames={90}>
          <BeatThree closingWord={closingWord} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
