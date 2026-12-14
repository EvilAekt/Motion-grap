import React from 'react';
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { z } from 'zod';
import { clampInterpolate } from '../animations/motion-utils';
import {
  matchCutScaleTransition,
  objectTransformTransition,
  radialWipeTransition,
  volumetricBlueSweepTransition,
  whipPan3DTransition,
  zoomThroughTransition,
} from '../animations/transitions';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../config/magkom-theme';
import {
  MAGKOM_90S_DURATION,
  MAGKOM_90S_SCENE_FRAMES,
  MAGKOM_90S_TRANSITION_FRAMES,
} from '../data/magkom-90s-data';
import {
  Scene01BrandIntro90s,
  Scene02ProblemHook90s,
  Scene03SolutionTransform90s,
} from './magkom90s/Scenes01to03Intro';
import {
  Scene04PublicPortal90s,
  Scene05Registration90s,
  Scene06AdminVerification90s,
  Scene07PlacementSystem90s,
} from './magkom90s/Scenes04to07Onboarding';
import {
  Scene08TaskAssignment90s,
  Scene09DigitalLogbook90s,
  Scene10ProcessTracking90s,
  Scene11CompletionPdf90s,
} from './magkom90s/Scenes08to11Execution';
import {
  Scene12AdminOverview90s,
  Scene13IntegratedEcosystem90s,
  Scene14BrandClosing90s,
} from './magkom90s/Scenes12to14Climax';

export const magkomShowcase90sSchema = z.object({
  includeAudio: z.boolean().default(true),
});

export type MagkomShowcase90sProps = z.infer<typeof magkomShowcase90sSchema>;

const theme = MAGKOM_THEME;

export const MAGKOM_SHOWCASE_90S_DURATION = MAGKOM_90S_DURATION;

/**
 * MAGKOM Product Showcase — 90-Second Major Revision (2700 frames @ 30fps, 1920x1080)
 * 14 scenes totaling 2856 bruto frames minus (13 transitions * 12f = 156f overlap) = 2700 frames exact.
 */
export const MagkomShowcase90s: React.FC<MagkomShowcase90sProps> = ({
  includeAudio = true,
}) => {
  const { durationInFrames } = useVideoConfig();
  const T = MAGKOM_90S_TRANSITION_FRAMES;

  return (
    <AbsoluteFill style={{ backgroundColor: MAGKOM_PALETTE.midnight }}>
      {includeAudio && (
        <Audio
          src={staticFile('magkom/audio/magkom-soundtrack-90s.wav')}
          volume={(f) => {
            const fadeIn = clampInterpolate(f, [0, 18], [0, theme.audio.bedVolume]);
            const fadeOut = clampInterpolate(
              f,
              [durationInFrames - 54, durationInFrames],
              [theme.audio.bedVolume, 0]
            );
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      <TransitionSeries>
        {/* 00:00–00:07 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s01}>
          <Scene01BrandIntro90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomThroughTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 00:07–00:14 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s02}>
          <Scene02ProblemHook90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={objectTransformTransition()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
        />

        {/* 00:14–00:20 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s03}>
          <Scene03SolutionTransform90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={radialWipeTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 00:20–00:27 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s04}>
          <Scene04PublicPortal90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={volumetricBlueSweepTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 00:27–00:34 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s05}>
          <Scene05Registration90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutScaleTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 00:34–00:41 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s06}>
          <Scene06AdminVerification90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan3DTransition({ direction: 'left' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: T })}
        />

        {/* 00:41–00:47 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s07}>
          <Scene07PlacementSystem90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={objectTransformTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 00:47–00:53 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s08}>
          <Scene08TaskAssignment90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomThroughTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 00:53–01:00 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s09}>
          <Scene09DigitalLogbook90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={radialWipeTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 01:00–01:06 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s10}>
          <Scene10ProcessTracking90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutScaleTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 01:06–01:12 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s11}>
          <Scene11CompletionPdf90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={matchCutScaleTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 01:12–01:17 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s12}>
          <Scene12AdminOverview90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan3DTransition({ direction: 'up' })}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 01:17–01:24 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s13}>
          <Scene13IntegratedEcosystem90s />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={volumetricBlueSweepTransition()}
          timing={linearTiming({ durationInFrames: T, easing: theme.animation.ease.inOut })}
        />

        {/* 01:24–01:30 */}
        <TransitionSeries.Sequence durationInFrames={MAGKOM_90S_SCENE_FRAMES.s14}>
          <Scene14BrandClosing90s />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
