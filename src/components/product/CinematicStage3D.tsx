import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_CINEMATIC, EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { animateSpring, SPRING_SMOOTH } from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { AmbientParticles } from '../particles/AmbientParticles';

export type BackdropVariant = 'deep' | 'sapphire' | 'radiant';

export const VolumetricBackdrop: React.FC<{
  readonly gridOpacity?: number;
  readonly showRays?: boolean;
  readonly showSpotlight?: boolean;
  readonly showHorizon?: boolean;
  readonly spotlightX?: number;
  readonly variant?: BackdropVariant;
  readonly showGrain?: boolean;
}> = ({
  gridOpacity = 0.06,
  showRays = true,
  showSpotlight = true,
  showHorizon = false,
  spotlightX = 50,
  variant = 'deep',
  showGrain = true,
}) => {
  const frame = useCurrentFrame();

  const orb1X = 22 + Math.sin(frame * 0.015) * 10;
  const orb1Y = 20 + Math.cos(frame * 0.012) * 8;
  const orb2X = 78 + Math.cos(frame * 0.014) * 10;
  const orb2Y = 76 + Math.sin(frame * 0.016) * 8;
  const rayShift = Math.sin(frame * 0.012) * 38;
  const spotlightPulse = 0.88 + Math.sin(frame * 0.03) * 0.12;
  const horizonBreath = 0.85 + Math.sin(frame * 0.025) * 0.15;

  const baseGradient =
    variant === 'sapphire'
      ? `linear-gradient(180deg, #020612 0%, #04122B 52%, #071D46 100%)`
      : variant === 'radiant'
        ? `linear-gradient(180deg, #020612 0%, #051635 54%, #092252 100%)`
        : `linear-gradient(180deg, #01040C 0%, #020816 48%, #041432 100%)`;

  const cyanAlpha = variant === 'radiant' ? 0.28 : variant === 'sapphire' ? 0.24 : 0.18;

  return (
    <AbsoluteFill style={{ backgroundColor: '#020612', overflow: 'hidden' }}>
      {/* Obsidian-navy radial sapphire & ice-blue atmosphere (zero muddy yellow fog) */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(circle at ${orb1X}% ${orb1Y}%, rgba(15, 68, 158, 0.42) 0%, transparent 55%),
            radial-gradient(circle at ${orb2X}% ${orb2Y}%, rgba(56, 189, 248, ${cyanAlpha}) 0%, transparent 50%),
            radial-gradient(circle at 62% 24%, rgba(37, 99, 235, 0.24) 0%, transparent 48%),
            ${baseGradient}
          `,
        }}
      />

      {/* NeuraFlow-style overhead volumetric blue spotlight shaft (outer blur prevents hard clip edges) */}
      {showSpotlight && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: spotlightPulse, filter: 'blur(46px)' }}>
          {/* Top radial origin bloom */}
          <div
            style={{
              position: 'absolute',
              left: `${spotlightX}%`,
              top: -220,
              width: 960,
              height: 540,
              transform: 'translateX(-50%)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(125, 211, 252, 0.34) 0%, rgba(37, 99, 235, 0.22) 48%, transparent 74%)',
            }}
          />
          {/* Overhead conical light shaft */}
          <div
            style={{
              position: 'absolute',
              left: `${spotlightX}%`,
              top: -90,
              width: 920,
              height: '118%',
              transform: 'translateX(-50%)',
              background:
                'linear-gradient(180deg, rgba(147, 197, 253, 0.26) 0%, rgba(37, 99, 235, 0.16) 42%, rgba(1, 52, 124, 0.04) 78%, transparent 100%)',
              clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Subtle volumetric diagonal light cones */}
      {showRays && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: variant === 'radiant' ? 0.46 : 0.34 }}>
          <div
            style={{
              position: 'absolute',
              left: '10%',
              top: '-28%',
              width: 340,
              height: '165%',
              background:
                'linear-gradient(180deg, rgba(125, 211, 252, 0.18), rgba(37, 99, 235, 0.1), transparent)',
              transform: `rotate(22deg) translate3d(${rayShift}px, 0, 0)`,
              filter: 'blur(30px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: '12%',
              top: '-28%',
              width: 280,
              height: '165%',
              background:
                'linear-gradient(180deg, rgba(56, 189, 248, 0.15), rgba(1, 52, 124, 0.1), transparent)',
              transform: `rotate(-20deg) translate3d(${-rayShift}px, 0, 0)`,
              filter: 'blur(30px)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Subtle architectural perspective grid */}
      <AbsoluteFill
        style={{
          opacity: gridOpacity,
          backgroundImage: `
            linear-gradient(to right, rgba(148, 197, 255, 0.32) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 197, 255, 0.32) 1px, transparent 1px)
          `,
          backgroundSize: '74px 74px',
          transform: `perspective(920px) rotateX(18deg) scale(1.18) translate3d(0, ${Math.sin(frame * 0.01) * 10}px, 0)`,
          transformOrigin: 'center bottom',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 86%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 86%)',
        }}
      />

      {/* Cool ice-blue & sapphire micro-dust particles */}
      <AmbientParticles count={16} color="#93C5FD" maxSize={3.2} seedPrefix="mk-v4-ice" />
      <AmbientParticles count={14} color={MAGKOM_PALETTE.electricCyan} maxSize={3.8} seedPrefix="mk-v4-sky" />

      {/* NeuraFlow-style glowing curved sapphire planet horizon arc */}
      {showHorizon && (
        <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', opacity: horizonBreath }}>
          {/* Atmospheric halo above the horizon */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: -240,
              width: 1840,
              height: 460,
              transform: 'translateX(-50%)',
              borderRadius: '50%',
              background:
                'radial-gradient(ellipse at center top, rgba(125, 211, 252, 0.36) 0%, rgba(37, 99, 235, 0.22) 38%, transparent 72%)',
              filter: 'blur(24px)',
            }}
          />
          {/* Crisp luminous curved rim */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: -2340,
              width: 2800,
              height: 2440,
              transform: 'translateX(-50%)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle at 50% 6%, rgba(8, 28, 72, 0.96) 0%, #020612 22%)',
              borderTop: '2px solid rgba(186, 230, 255, 0.72)',
              boxShadow:
                '0 -12px 48px rgba(56, 189, 248, 0.45), inset 0 8px 32px rgba(125, 211, 252, 0.32)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Deterministic subtle film grain */}
      {showGrain && (
        <AbsoluteFill style={{ opacity: 0.025, pointerEvents: 'none', mixBlendMode: 'overlay' }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <filter id="magkom-grain-v4">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.72"
                numOctaves={2}
                seed={(frame % 12) + 1}
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#magkom-grain-v4)" />
          </svg>
        </AbsoluteFill>
      )}

      {/* Cinematic edge vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at center, transparent 56%, rgba(1, 4, 14, 0.68) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export interface FloatingScreen3DProps {
  readonly screenshotSrc?: string;
  readonly primaryContent?: React.ReactNode;
  readonly alt: string;
  readonly url: string;
  readonly width?: number;
  readonly height?: number;
  readonly delay?: number;
  readonly rotateXFrom?: number;
  readonly rotateXTo?: number;
  readonly rotateYFrom?: number;
  readonly rotateYTo?: number;
  readonly rotateZFrom?: number;
  readonly rotateZTo?: number;
  readonly translateXFrom?: number;
  readonly translateXTo?: number;
  readonly translateYFrom?: number;
  readonly translateYTo?: number;
  readonly scaleFrom?: number;
  readonly scaleTo?: number;
  readonly innerScaleFrom?: number;
  readonly innerScaleTo?: number;
  readonly innerPanXFrom?: number;
  readonly innerPanXTo?: number;
  readonly innerPanYFrom?: number;
  readonly innerPanYTo?: number;
  readonly driftRotateY?: number;
  readonly driftRotateX?: number;
  readonly driftScaleTo?: number;
  readonly driftTranslateX?: number;
  readonly driftTranslateY?: number;
  readonly objectPosition?: string;
  readonly rimColor?: 'blue' | 'gold' | 'cyan';
  readonly darkChrome?: boolean;
  readonly glassBezel?: boolean;
  readonly headerBadge?: React.ReactNode;
  readonly sweepFrameStart?: number;
  readonly secondarySrc?: string;
  readonly secondaryContent?: React.ReactNode;
  readonly secondaryUrl?: string;
  readonly secondaryObjectPosition?: string;
  readonly swapStartFrame?: number;
  readonly swapDurationFrames?: number;
  readonly chromeDotsVariant?: 'macos' | 'blue';
  readonly children?: React.ReactNode;
}

export const FloatingScreen3D: React.FC<FloatingScreen3DProps> = ({
  screenshotSrc,
  primaryContent,
  alt,
  url,
  width = 1420,
  height = 760,
  delay = 0,
  rotateXFrom = 12,
  rotateXTo = 2,
  rotateYFrom = -16,
  rotateYTo = -3,
  rotateZFrom = -1.5,
  rotateZTo = 0,
  translateXFrom = 120,
  translateXTo = 0,
  translateYFrom = 90,
  translateYTo = 0,
  scaleFrom = 0.86,
  scaleTo = 1,
  innerScaleFrom = 1,
  innerScaleTo = 1,
  innerPanXFrom = 0,
  innerPanXTo = 0,
  innerPanYFrom = 0,
  innerPanYTo = 0,
  driftRotateY = 2.5,
  driftRotateX = -1.2,
  driftScaleTo = 1.025,
  driftTranslateX = 0,
  driftTranslateY = 0,
  objectPosition = 'center top',
  rimColor = 'blue',
  darkChrome = true,
  glassBezel = true,
  headerBadge,
  sweepFrameStart = 18,
  secondarySrc,
  secondaryContent,
  secondaryUrl,
  secondaryObjectPosition,
  swapStartFrame = 90,
  swapDurationFrames = 22,
  chromeDotsVariant = 'macos',
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = animateSpring({
    frame,
    fps,
    delay,
    config: SPRING_SMOOTH,
  });

  const motionPhase = clampInterpolate(
    frame,
    [delay, Math.max(delay + 12, durationInFrames - 8)],
    [0, 1],
    EASE_CINEMATIC
  );

  const driftPhase = clampInterpolate(
    frame,
    [delay + 12, Math.max(delay + 24, durationInFrames)],
    [0, 1],
    EASE_CINEMATIC
  );

  const rx =
    clampInterpolate(enter, [0, 1], [rotateXFrom, rotateXTo]) +
    driftPhase * driftRotateX;
  const ry =
    clampInterpolate(enter, [0, 1], [rotateYFrom, rotateYTo]) +
    driftPhase * driftRotateY;
  const rz = clampInterpolate(enter, [0, 1], [rotateZFrom, rotateZTo]);
  const tx =
    clampInterpolate(enter, [0, 1], [translateXFrom, translateXTo]) +
    driftPhase * driftTranslateX;
  const ty =
    clampInterpolate(enter, [0, 1], [translateYFrom, translateYTo]) +
    driftPhase * driftTranslateY;
  const sc =
    clampInterpolate(enter, [0, 1], [scaleFrom, scaleTo]) *
    clampInterpolate(driftPhase, [0, 1], [1, driftScaleTo]);
  const opacity = clampInterpolate(enter, [0, 0.25], [0, 1]);

  const idleY = Math.sin((frame - delay) * 0.045) * 4.5 * enter;
  const idleRy = Math.cos((frame - delay) * 0.03) * 1.1 * enter;

  const innerScale = clampInterpolate(motionPhase, [0, 1], [innerScaleFrom, innerScaleTo]);
  const innerPanX = clampInterpolate(motionPhase, [0, 1], [innerPanXFrom, innerPanXTo]);
  const innerPanY = clampInterpolate(motionPhase, [0, 1], [innerPanYFrom, innerPanYTo]);

  const hasSecondary = Boolean(secondarySrc || secondaryContent);
  const swapProgress = hasSecondary
    ? clampInterpolate(
        frame,
        [swapStartFrame, swapStartFrame + swapDurationFrames],
        [0, 1],
        EASE_IN_OUT_QUART
      )
    : 0;

  const primaryShiftX = clampInterpolate(swapProgress, [0, 1], [0, -width * 0.14]);
  const primaryOpacity = clampInterpolate(swapProgress, [0.15, 0.95], [1, 0]);
  const secondaryShiftX = clampInterpolate(swapProgress, [0, 1], [width * 0.95, 0]);
  const secondaryOpacity = clampInterpolate(swapProgress, [0, 0.3], [0, 1]);

  const sweepX = clampInterpolate(
    frame,
    [sweepFrameStart, sweepFrameStart + 40],
    [-width * 0.6, width * 1.3],
    EASE_OUT_EXPO
  );
  const swapSweepX = hasSecondary
    ? clampInterpolate(
        frame,
        [swapStartFrame - 2, swapStartFrame + swapDurationFrames + 12],
        [-width * 0.5, width * 1.25],
        EASE_OUT_EXPO
      )
    : -width;

  // Cool frosted ice-blue/sapphire specular glass rim across ALL modes (zero yellow border outlines)
  const isHighlighted = rimColor === 'cyan' || rimColor === 'gold';
  const borderStroke = isHighlighted
    ? '1.5px solid rgba(125, 211, 252, 0.48)'
    : '1.5px solid rgba(148, 197, 255, 0.28)';
  const glowShadow = isHighlighted
    ? '0 44px 100px -18px rgba(0, 0, 0, 0.92), 0 0 84px rgba(56, 189, 248, 0.32), 0 0 38px rgba(37, 99, 235, 0.44)'
    : '0 44px 100px -18px rgba(0, 0, 0, 0.92), 0 0 72px rgba(37, 99, 235, 0.34), 0 0 30px rgba(1, 52, 124, 0.48)';

  const barHeight = 46;
  const showSecondaryUrl = Boolean(secondaryUrl) && swapProgress >= 0.5;
  const activeUrl = showSecondaryUrl ? secondaryUrl : url;

  return (
    <div
      style={{
        perspective: 1450,
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        style={{
          padding: glassBezel ? 7 : 0,
          borderRadius: glassBezel ? 28 : 22,
          background: glassBezel
            ? 'linear-gradient(145deg, rgba(148, 197, 255, 0.14), rgba(5, 18, 44, 0.58))'
            : 'transparent',
          border: glassBezel ? '1px solid rgba(148, 197, 255, 0.2)' : 'none',
          boxShadow: glowShadow,
          transform: `translate3d(${tx}px, ${ty + idleY}px, 0) scale(${sc}) rotateX(${rx}deg) rotateY(${ry + idleRy}deg) rotateZ(${rz}deg)`,
          transformOrigin: 'center center',
          opacity,
          position: 'relative',
        }}
      >
        {/* Top-edge glass specular highlight bar (NeuraFlow hardware sheen) */}
        {glassBezel && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '12%',
              right: '12%',
              height: 1.5,
              borderRadius: 999,
              background:
                'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.72), transparent)',
              pointerEvents: 'none',
              zIndex: 8,
            }}
          />
        )}

        <div
          style={{
            width,
            height,
            backgroundColor: darkChrome ? '#061530' : MAGKOM_PALETTE.white,
            borderRadius: 22,
            border: borderStroke,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          {/* Top chrome bar */}
          <div
            style={{
              height: barHeight,
              backgroundColor: darkChrome ? 'rgba(7, 22, 52, 0.96)' : '#F5F7FA',
              borderBottom: darkChrome
                ? '1px solid rgba(148, 197, 255, 0.14)'
                : '1px solid rgba(2, 39, 93, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 22px',
              flexShrink: 0,
              zIndex: 5,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              {chromeDotsVariant === 'blue' ? (
                <>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#38BDF8', boxShadow: '0 0 8px rgba(56, 189, 248, 0.5)' }} />
                  <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#2563EB' }} />
                  <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#7DD3FC' }} />
                </>
              ) : (
                <>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
                </>
              )}
            </div>

            <div
              style={{
                padding: '5px 22px',
                borderRadius: 999,
                backgroundColor: darkChrome ? 'rgba(2, 8, 22, 0.72)' : '#FFFFFF',
                border: darkChrome
                  ? '1px solid rgba(148, 197, 255, 0.18)'
                  : '1px solid rgba(2, 39, 93, 0.12)',
                fontFamily: MAGKOM_THEME.typography.mono,
                fontSize: 13.5,
                color: darkChrome ? '#CBD5E1' : '#555E6B',
              }}
            >
              {activeUrl}
            </div>

            <div style={{ minWidth: 140, display: 'flex', justifyContent: 'flex-end' }}>
              {headerBadge}
            </div>
          </div>

          {/* Viewport with inner focus zoom/pan & smooth secondary cross-slide */}
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden', backgroundColor: '#F8FAFC' }}>
            {/* Primary Screenshot or Live Content */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: `translate3d(${innerPanX + primaryShiftX}px, ${innerPanY}px, 0) scale(${innerScale})`,
                transformOrigin: 'center top',
                opacity: primaryOpacity,
              }}
            >
              {primaryContent ??
                (screenshotSrc ? (
                  <Img
                    src={staticFile(screenshotSrc)}
                    alt={alt}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition,
                      display: 'block',
                    }}
                  />
                ) : null)}
            </div>

            {/* Secondary Screenshot or Live Content (smooth in-viewport slide-over) */}
            {(secondaryContent || secondarySrc) && swapProgress > 0 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  transform: `translate3d(${innerPanX + secondaryShiftX}px, ${innerPanY}px, 0) scale(${innerScale})`,
                  transformOrigin: 'center top',
                  opacity: secondaryOpacity,
                  boxShadow: '-24px 0 60px rgba(2, 8, 22, 0.45)',
                  zIndex: 2,
                }}
              >
                {secondaryContent ??
                  (secondarySrc ? (
                    <Img
                      src={staticFile(secondarySrc)}
                      alt={`${alt} — lanjutan`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: secondaryObjectPosition ?? objectPosition,
                        display: 'block',
                      }}
                    />
                  ) : null)}
              </div>
            )}

            {children}

            {/* Specular glass reflection sweep (entrance) */}
            <div
              style={{
                position: 'absolute',
                top: -40,
                bottom: -40,
                width: 240,
                background:
                  'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.22), rgba(125, 211, 252, 0.16), transparent)',
                transform: `translate3d(${sweepX}px, 0, 0) skewX(-20deg)`,
                pointerEvents: 'none',
                zIndex: 10,
              }}
            />

            {/* Synced specular light sweep during screenshot cross-slide */}
            {hasSecondary &&
              frame >= swapStartFrame - 2 &&
              frame <= swapStartFrame + swapDurationFrames + 12 && (
                <div
                  style={{
                    position: 'absolute',
                    top: -40,
                    bottom: -40,
                    width: 260,
                    background:
                      'linear-gradient(90deg, transparent, rgba(125, 211, 252, 0.22), rgba(255, 255, 255, 0.32), rgba(56, 189, 248, 0.18), transparent)',
                    transform: `translate3d(${swapSweepX}px, 0, 0) skewX(-20deg)`,
                    pointerEvents: 'none',
                    zIndex: 11,
                  }}
                />
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const LightSweepOverlay: React.FC<{
  readonly startFrame: number;
  readonly durationFrames?: number;
}> = ({ startFrame, durationFrames = 26 }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > startFrame + durationFrames) {
    return null;
  }
  const x = clampInterpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [-600, 2200],
    EASE_IN_OUT_QUART
  );
  const opacity = clampInterpolate(
    frame,
    [startFrame, startFrame + durationFrames * 0.5, startFrame + durationFrames],
    [0, 0.85, 0]
  );

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 60 }}>
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          bottom: '-20%',
          width: 440,
          background:
            'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.28), rgba(147, 197, 253, 0.34), transparent)',
          transform: `translate3d(${x}px, 0, 0) skewX(-22deg)`,
          opacity,
          filter: 'blur(18px)',
        }}
      />
    </AbsoluteFill>
  );
};
