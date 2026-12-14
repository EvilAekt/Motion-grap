import React from 'react';
import { AbsoluteFill } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import { clampInterpolate } from './motion-utils';
import { EASE_IN_OUT_QUART } from './easing';
import { MAGKOM_PALETTE } from '../config/magkom-theme';

type EmptyProps = Record<string, unknown>;

const ZoomThroughPresentation: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';

  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [0.86, 1])
    : clampInterpolate(eased, [0, 1], [1, 1.22]);
  const opacity = isEntering
    ? clampInterpolate(eased, [0, 0.75], [0, 1])
    : clampInterpolate(eased, [0.15, 1], [1, 0]);
  const blurPx = isEntering ? 0 : clampInterpolate(eased, [0.25, 1], [0, 5]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        opacity,
        filter: blurPx > 0.05 ? `blur(${blurPx}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Outgoing scene pushes forward through the lens while incoming emerges from Z-depth.
 */
export const zoomThroughTransition = (): TransitionPresentation<EmptyProps> => ({
  component: ZoomThroughPresentation,
  props: {},
});

export interface WhipPan3DProps extends Record<string, unknown> {
  readonly direction: 'left' | 'right' | 'up';
}

const WhipPan3DPresentation: React.FC<
  TransitionPresentationComponentProps<WhipPan3DProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';
  const dir = passedProps.direction;

  let tx = 0;
  let ty = 0;
  let rotY = 0;
  let rotX = 0;

  if (dir === 'left' || dir === 'right') {
    const sign = dir === 'left' ? 1 : -1;
    tx = isEntering
      ? clampInterpolate(eased, [0, 1], [sign * 1920, 0])
      : clampInterpolate(eased, [0, 1], [0, -sign * 1920]);
    rotY = isEntering
      ? clampInterpolate(eased, [0, 1], [-sign * 10, 0])
      : clampInterpolate(eased, [0, 1], [0, sign * 10]);
  } else {
    ty = isEntering
      ? clampInterpolate(eased, [0, 1], [1080, 0])
      : clampInterpolate(eased, [0, 1], [0, -1080]);
    rotX = isEntering
      ? clampInterpolate(eased, [0, 1], [-8, 0])
      : clampInterpolate(eased, [0, 1], [0, 8]);
  }

  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [0.94, 1])
    : clampInterpolate(eased, [0, 1], [1, 0.93]);
  const opacity = isEntering
    ? clampInterpolate(eased, [0, 0.2], [0, 1])
    : clampInterpolate(eased, [0.78, 1], [1, 0]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        perspective: 1600,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
        transformOrigin: 'center center',
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Coordinated 3D camera whip-pan where outgoing & incoming share identical momentum.
 */
export const whipPan3DTransition = (
  props: WhipPan3DProps
): TransitionPresentation<WhipPan3DProps> => ({
  component: WhipPan3DPresentation,
  props,
});

const DepthRevealPresentation: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';

  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [1.1, 1])
    : clampInterpolate(eased, [0, 1], [1, 0.88]);
  const translateY = isEntering
    ? clampInterpolate(eased, [0, 1], [56, 0])
    : clampInterpolate(eased, [0, 1], [0, -36]);
  const opacity = isEntering
    ? clampInterpolate(eased, [0, 0.65], [0, 1])
    : clampInterpolate(eased, [0.2, 1], [1, 0]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        transformOrigin: 'center center',
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Outgoing recedes upward into depth while incoming rises smoothly into foreground.
 */
export const depthRevealTransition = (): TransitionPresentation<EmptyProps> => ({
  component: DepthRevealPresentation,
  props: {},
});

const LightSweepBridgePresentation: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';

  const opacity = isEntering
    ? clampInterpolate(eased, [0.15, 0.85], [0, 1])
    : clampInterpolate(eased, [0.15, 0.85], [1, 0]);
  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [0.96, 1])
    : clampInterpolate(eased, [0, 1], [1, 1.04]);

  const beamX = clampInterpolate(eased, [0, 1], [-520, 2320]);
  const beamOpacity = clampInterpolate(eased, [0, 0.45, 1], [0, 0.92, 0]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        opacity,
      }}
    >
      {children}
      {isEntering && (
        <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 80 }}>
          <div
            style={{
              position: 'absolute',
              top: '-20%',
              bottom: '-20%',
              width: 520,
              background: `linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.35), rgba(255, 195, 0, 0.42), ${MAGKOM_PALETTE.indigoBlue}44, transparent)`,
              transform: `translate3d(${beamX}px, 0, 0) skewX(-20deg)`,
              opacity: beamOpacity,
              filter: 'blur(20px)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Cross-dissolve bridged by a sweeping volumetric royal-blue + gold light beam.
 */
export const lightSweepBridgeTransition = (): TransitionPresentation<EmptyProps> => ({
  component: LightSweepBridgePresentation,
  props: {},
});

const RadialWipePresentation: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';

  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [0.92, 1])
    : clampInterpolate(eased, [0, 1], [1, 1.08]);
  const opacity = isEntering
    ? clampInterpolate(eased, [0.08, 0.72], [0, 1])
    : clampInterpolate(eased, [0.18, 0.85], [1, 0]);
  const ringScale = clampInterpolate(eased, [0, 1], [0.15, 2.2]);
  const ringOpacity = clampInterpolate(eased, [0, 0.45, 1], [0, 0.75, 0]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        opacity,
      }}
    >
      {children}
      {isEntering && (
        <AbsoluteFill style={{ pointerEvents: 'none', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: 1100,
              height: 1100,
              borderRadius: '50%',
              border: '3px solid rgba(56, 189, 248, 0.65)',
              boxShadow: '0 0 64px rgba(56, 189, 248, 0.48), inset 0 0 42px rgba(37, 99, 235, 0.24)',
              transform: `scale(${ringScale})`,
              opacity: ringOpacity,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Circular radial iris wipe expanding from screen center with an ice-cyan glow ring.
 */
export const radialWipeTransition = (): TransitionPresentation<EmptyProps> => ({
  component: RadialWipePresentation,
  props: {},
});

const MatchCutScalePresentation: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';

  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [0.92, 1])
    : clampInterpolate(eased, [0, 1], [1, 1.09]);
  const rotY = isEntering
    ? clampInterpolate(eased, [0, 1], [5, 0])
    : clampInterpolate(eased, [0, 1], [0, -5]);
  const opacity = isEntering
    ? clampInterpolate(eased, [0.1, 0.72], [0, 1])
    : clampInterpolate(eased, [0.25, 0.9], [1, 0]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        perspective: 1600,
        transform: `scale(${scale}) rotateY(${rotY}deg)`,
        transformOrigin: 'center center',
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Screen-to-screen match-cut bridge sharing continuous Z-scale and perspective momentum.
 */
export const matchCutScaleTransition = (): TransitionPresentation<EmptyProps> => ({
  component: MatchCutScalePresentation,
  props: {},
});

const ObjectTransformPresentation: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';

  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [0.8, 1])
    : clampInterpolate(eased, [0, 1], [1, 0.78]);
  const rotX = isEntering
    ? clampInterpolate(eased, [0, 1], [-12, 0])
    : clampInterpolate(eased, [0, 1], [0, 12]);
  const opacity = isEntering
    ? clampInterpolate(eased, [0.18, 0.75], [0, 1])
    : clampInterpolate(eased, [0.12, 0.75], [1, 0]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        perspective: 1500,
        transform: `scale(${scale}) rotateX(${rotX}deg)`,
        transformOrigin: 'center center',
        opacity,
      }}
    >
      {children}
      {isEntering && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background:
              'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.32) 0%, rgba(37, 99, 235, 0.14) 42%, transparent 72%)',
            opacity: clampInterpolate(eased, [0, 0.45, 1], [0, 0.85, 0]),
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * 3D depth-transform bridge with radial electric-blue energy flash at the midpoint.
 */
export const objectTransformTransition = (): TransitionPresentation<EmptyProps> => ({
  component: ObjectTransformPresentation,
  props: {},
});

const VolumetricBlueSweepPresentation: React.FC<
  TransitionPresentationComponentProps<EmptyProps>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = EASE_IN_OUT_QUART(Math.max(0, Math.min(1, presentationProgress)));
  const isEntering = presentationDirection === 'entering';

  const opacity = isEntering
    ? clampInterpolate(eased, [0.14, 0.86], [0, 1])
    : clampInterpolate(eased, [0.14, 0.86], [1, 0]);
  const scale = isEntering
    ? clampInterpolate(eased, [0, 1], [0.96, 1])
    : clampInterpolate(eased, [0, 1], [1, 1.04]);

  const beamX = clampInterpolate(eased, [0, 1], [-560, 2360]);
  const beamOpacity = clampInterpolate(eased, [0, 0.48, 1], [0, 0.94, 0]);

  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        opacity,
      }}
    >
      {children}
      {isEntering && (
        <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 80 }}>
          <div
            style={{
              position: 'absolute',
              top: '-20%',
              bottom: '-20%',
              width: 560,
              background:
                'linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.34), rgba(125, 211, 252, 0.48), rgba(56, 189, 248, 0.28), transparent)',
              transform: `translate3d(${beamX}px, 0, 0) skewX(-20deg)`,
              opacity: beamOpacity,
              filter: 'blur(20px)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Pure midnight-navy / electric-blue / ice-cyan volumetric light sweep transition.
 */
export const volumetricBlueSweepTransition = (): TransitionPresentation<EmptyProps> => ({
  component: VolumetricBlueSweepPresentation,
  props: {},
});
