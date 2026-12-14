import React from 'react';
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { z } from 'zod';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../config/magkom-theme';
import { clampInterpolate } from '../animations/motion-utils';
import {
  depthRevealTransition,
  lightSweepBridgeTransition,
  whipPan3DTransition,
  zoomThroughTransition,
} from '../animations/transitions';
import {
  Scene01BrandIntro,
  Scene02ProductHook,
  Scene03CentralizedInfo,
} from './magkom/ScenesOpening';
import {
  Scene04RegistrationDocs,
  Scene05Verification,
  Scene06Placement,
} from './magkom/ScenesWorkflowA';
import {
  Scene07TaskMonitoring,
  Scene08ProcessTracking,
  Scene09DetailedWorkflow,
} from './magkom/ScenesWorkflowB';
import {
  Scene10IntegratedEcosystem,
  Scene11BrandClosing,
} from './magkom/ScenesClosing';

export const magkomShowcaseSchema = z.object({
  includeAudio: z.boolean().default(true),
});

export type MagkomShowcaseProps = z.infer<typeof magkomShowcaseSchema>;

const theme = MAGKOM_THEME;

// 11 scenes totaling 1940f minus (10 transitions * 14f = 140f) = 1800 frames (60.00s @ 30fps)
export const MAGKOM_SHOWCASE_DURATION = 1800;

export const MagkomShowcase60s: React.FC<MagkomShowcaseProps> = ({ includeAudio = true }) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: MAGKOM_PALETTE.midnight }}>
      {includeAudio && (
        <Audio
          src={staticFile('magkom/audio/magkom-soundtrack-60s.wav')}
          volume={(f) => {
            const fadeIn = clampInterpolate(f, [0, theme.audio.fadeInFrames], [0, theme.audio.bedVolume]);
            const fadeOut = clampInterpolate(
              f,
              [durationInFrames - theme.audio.fadeOutFrames, durationInFrames],
              [theme.audio.bedVolume, 0]
            );
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      <TransitionSeries>
        {/* 00:00–00:06 */}
        <TransitionSeries.Sequence durationInFrames={194}>
          <Scene01BrandIntro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomThroughTransition()}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:06–00:12 */}
        <TransitionSeries.Sequence durationInFrames={184}>
          <Scene02ProductHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={depthRevealTransition()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 14 })}
        />

        {/* 00:12–00:17 */}
        <TransitionSeries.Sequence durationInFrames={164}>
          <Scene03CentralizedInfo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan3DTransition({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:17–00:22 */}
        <TransitionSeries.Sequence durationInFrames={184}>
          <Scene04RegistrationDocs />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={depthRevealTransition()}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:22–00:28 */}
        <TransitionSeries.Sequence durationInFrames={184}>
          <Scene05Verification />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan3DTransition({ direction: 'up' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 14 })}
        />

        {/* 00:28–00:34 */}
        <TransitionSeries.Sequence durationInFrames={184}>
          <Scene06Placement />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={whipPan3DTransition({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:34–00:39 */}
        <TransitionSeries.Sequence durationInFrames={184}>
          <Scene07TaskMonitoring />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomThroughTransition()}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:39–00:45 */}
        <TransitionSeries.Sequence durationInFrames={184}>
          <Scene08ProcessTracking />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={depthRevealTransition()}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:45–00:51 */}
        <TransitionSeries.Sequence durationInFrames={194}>
          <Scene09DetailedWorkflow />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomThroughTransition()}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:51–00:55 */}
        <TransitionSeries.Sequence durationInFrames={134}>
          <Scene10IntegratedEcosystem />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={lightSweepBridgeTransition()}
          timing={linearTiming({ durationInFrames: 14, easing: theme.animation.ease.inOut })}
        />

        {/* 00:55–01:00 */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene11BrandClosing />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
