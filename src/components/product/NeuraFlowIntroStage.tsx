import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import { animateSpring, SPRING_OVERSHOOT, SPRING_SMOOTH, SPRING_SNAPPY } from '../../animations/spring';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { CameraRig } from '../camera/CameraRig';
import {
  FloatingScreen3D,
  LightSweepOverlay,
  VolumetricBackdrop,
} from './CinematicStage3D';
import { ThreeLogoLockup } from './SaasOverlays';
import { MagkomLandingScrollScreen } from './MagkomLandingScrollScreen';

const theme = MAGKOM_THEME;

/**
 * 3-Act NeuraFlow-inspired continuous single-shot 00:00–00:06 opening (194 frames):
 * - Act 1 (0..50f): Overhead blue spotlight + 3 untouched logos + MAGKOM + rising sapphire halo sphere
 * - Act 2 (44..122f): Rising hero dashboard + centered minimal header + pop-out micro-cards & live 40->90% counter
 * - Act 3 (110..194f): Dramatic pull-back into glowing Bento-Grid UI wall + giant gradient "MAGKOM" watermark
 */
export const NeuraFlowIntroStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Act 1 branding visibility (fades cleanly as Act 2 rises)
  const act1Exit = clampInterpolate(frame, [40, 56], [1, 0], EASE_IN_OUT_QUART);
  const act1LiftY = clampInterpolate(frame, [40, 56], [0, -34], EASE_IN_OUT_QUART);

  // Rising glowing sapphire halo sphere behind Act 1/2
  const sphereY = clampInterpolate(frame, [16, 48], [620, 118], EASE_OUT_EXPO);
  const sphereScale = clampInterpolate(frame, [16, 48], [0.88, 1], EASE_OUT_EXPO);
  const sphereFadeOut = clampInterpolate(frame, [108, 128], [1, 0], EASE_IN_OUT_QUART);
  const sphereOpacity = clampInterpolate(frame, [14, 26], [0, 0.95]) * sphereFadeOut;

  // Act 2 header + pop-out satellite micro-cards (enter f=44..72, exit f=104..122)
  const act2HeaderIn = animateSpring({ frame, fps, delay: 44, config: SPRING_SNAPPY });
  const act2HeaderOut = clampInterpolate(frame, [106, 122], [1, 0], EASE_IN_OUT_QUART);
  const act2HeaderOpacity = clampInterpolate(act2HeaderIn, [0, 0.35], [0, 1]) * act2HeaderOut;
  const act2HeaderY =
    clampInterpolate(act2HeaderIn, [0, 1], [20, 0]) - (1 - act2HeaderOut) * 32;

  const popLeft1 = animateSpring({ frame, fps, delay: 56, config: SPRING_SNAPPY });
  const popLeft2 = animateSpring({ frame, fps, delay: 62, config: SPRING_SNAPPY });
  const popRight = animateSpring({ frame, fps, delay: 60, config: SPRING_SNAPPY });
  const popOutExit = clampInterpolate(frame, [104, 118], [1, 0], EASE_IN_OUT_QUART);

  // Live animated counter (40% -> 90%) in right pop-out card
  const counterPct = Math.round(
    clampInterpolate(frame, [62, 104], [40, 90], EASE_OUT_EXPO)
  );
  const ringRadius = 21;
  const ringCirc = 2 * Math.PI * ringRadius;

  // Act 2 -> Act 3 Hero Window choreography
  const winRise = animateSpring({ frame, fps, delay: 42, config: SPRING_SMOOTH });
  const pullBack = clampInterpolate(frame, [110, 142], [0, 1], EASE_IN_OUT_QUART);

  const heroTranslateY =
    clampInterpolate(winRise, [0, 1], [440, 82]) +
    clampInterpolate(pullBack, [0, 1], [0, -100]);
  const heroScale =
    clampInterpolate(winRise, [0, 1], [0.94, 1]) *
    clampInterpolate(pullBack, [0, 1], [1, 0.75]);
  const heroOpacity = clampInterpolate(winRise, [0, 0.2], [0, 1]);

  // Act 3 Giant Gradient Watermark + Architectural Grid + 8 Bento Tiles
  const watermarkY = clampInterpolate(pullBack, [0, 1], [-64, 10]);
  const watermarkOpacity = clampInterpolate(pullBack, [0.15, 0.9], [0, 1]);
  const bentoOpacity = clampInterpolate(pullBack, [0.2, 1], [0, 0.44]);
  const gridLineOpacity = clampInterpolate(pullBack, [0.15, 0.95], [0, 0.78]);

  // Center hero box dimensions after pullBack (1120 * 0.75 = 840, 630 * 0.75 = 472.5)
  const gridLeftX = 960 - 426;
  const gridRightX = 960 + 426;
  const gridTopY = 278;
  const gridBottomY = 766;

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.04} showRays />

      <CameraRig zoomFrom={0.98} zoomTo={1.04} driftAmplitude={2}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          {/* ACT 1 & ACT 2 — Rising Glowing Sapphire Energy Halo Sphere */}
          {frame >= 8 && frame < 132 && (
            <div
              style={{
                position: 'absolute',
                width: 590,
                height: 590,
                borderRadius: '50%',
                transform: `translate3d(0, ${sphereY}px, 0) scale(${sphereScale})`,
                opacity: sphereOpacity,
                background:
                  'radial-gradient(circle at 50% 25%, rgba(56, 189, 248, 0.28) 0%, rgba(37, 99, 235, 0.22) 38%, rgba(2, 10, 28, 0.92) 76%)',
                border: '2px solid rgba(186, 230, 255, 0.72)',
                boxShadow:
                  '0 0 90px rgba(56, 189, 248, 0.45), inset 0 0 60px rgba(37, 99, 235, 0.36)',
                pointerEvents: 'none',
                zIndex: 3,
              }}
            />
          )}

          {/* ACT 1 — Overhead Spotlight + 3 Untouched Logos + MAGKOM */}
          {frame < 58 && (
            <AbsoluteFill
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                opacity: act1Exit,
                transform: `translate3d(0, ${act1LiftY}px, 0)`,
                zIndex: 8,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 76,
                  fontFamily: theme.typography.mono,
                  fontSize: 16,
                  letterSpacing: '0.24em',
                  color: '#BAE6FD',
                  fontWeight: 700,
                  opacity: clampInterpolate(frame, [0, 14], [0, 0.92]),
                }}
              >
                DINAS KOMUNIKASI DAN INFORMATIKA KABUPATEN SLEMAN
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 26,
                  marginTop: -28,
                }}
              >
                <ThreeLogoLockup mode="intro" baseDelay={-10} />

                <div
                  style={{
                    fontFamily: theme.typography.display,
                    fontSize: 132,
                    fontWeight: 800,
                    lineHeight: 0.96,
                    letterSpacing: '0.05em',
                    color: MAGKOM_PALETTE.white,
                    textShadow: '0 0 46px rgba(125, 211, 252, 0.48)',
                    transform: `scale(${clampInterpolate(
                      animateSpring({ frame, fps, delay: 4, config: SPRING_OVERSHOOT }),
                      [0, 1],
                      [0.9, 1]
                    )})`,
                  }}
                >
                  MAGKOM
                </div>
              </div>
            </AbsoluteFill>
          )}

          {/* ACT 2 — Centered Minimal Top Header + Compact Untouched 3-Logo Lockup */}
          {frame >= 44 && frame < 124 && (
            <div
              style={{
                position: 'absolute',
                top: 46,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                opacity: act2HeaderOpacity,
                transform: `translate3d(0, ${act2HeaderY}px, 0)`,
                zIndex: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Img
                  src={staticFile('magkom/branding/sleman-crest.jpg')}
                  alt="Sleman"
                  style={{ height: 30, width: 'auto', borderRadius: 4, display: 'block' }}
                />
                <Img
                  src={staticFile('magkom/branding/logo-mi.png')}
                  alt="MI"
                  style={{ height: 24, width: 'auto', display: 'block' }}
                />
                <Img
                  src={staticFile('magkom/branding/logo-gram.png')}
                  alt="Gram"
                  style={{ height: 26, width: 'auto', display: 'block' }}
                />
              </div>

              <div
                style={{
                  fontFamily: theme.typography.display,
                  fontSize: 32,
                  fontWeight: 700,
                  color: MAGKOM_PALETTE.white,
                  lineHeight: 1.1,
                }}
              >
                Portal Terpadu
              </div>
              <div
                style={{
                  fontFamily: theme.typography.body,
                  fontSize: 16,
                  fontWeight: 500,
                  color: '#BAE6FD',
                }}
              >
                Tata Kelola Magang Diskominfo Sleman
              </div>
            </div>
          )}

          {/* ACT 3 — Giant Translucent Gradient "MAGKOM" Watermark Behind Hero Window */}
          {pullBack > 0.01 && (
            <div
              style={{
                position: 'absolute',
                top: 66,
                transform: `translate3d(0, ${watermarkY}px, 0)`,
                opacity: watermarkOpacity,
                fontFamily: theme.typography.display,
                fontSize: 256,
                fontWeight: 800,
                letterSpacing: '0.05em',
                lineHeight: 0.9,
                background:
                  'linear-gradient(180deg, rgba(186, 230, 255, 0.8) 0%, rgba(56, 189, 248, 0.34) 55%, rgba(10, 25, 62, 0.06) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                pointerEvents: 'none',
                userSelect: 'none',
                zIndex: 6,
              }}
            >
              MAGKOM
            </div>
          )}

          {/* ACT 3 — 8 Surrounding Dimmed Dark-Glass Bento Tiles */}
          {pullBack > 0.01 && (
            <AbsoluteFill style={{ opacity: bentoOpacity, pointerEvents: 'none', zIndex: 5 }}>
              {/* Left Column Tiles */}
              <div
                style={{
                  position: 'absolute',
                  left: 44,
                  top: gridTopY,
                  width: gridLeftX - 64,
                  height: 250,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                  backgroundColor: 'rgba(6, 18, 44, 0.72)',
                }}
              >
                <div style={{ width: '100%', height: '100%', opacity: 0.72 }}>
                  <MagkomLandingScrollScreen
                    staticPreview
                    scaleToWidth={gridLeftX - 64}
                    viewportHeight={Math.round(250 * (1260 / (gridLeftX - 64)))}
                  />
                </div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 44,
                  top: gridTopY + 268,
                  width: gridLeftX - 64,
                  height: 202,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                  backgroundColor: 'rgba(6, 18, 44, 0.72)',
                }}
              >
                <Img
                  src={staticFile('magkom/screens/03-register.png')}
                  alt="Pendaftaran Tile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
                />
              </div>

              {/* Right Column Tiles */}
              <div
                style={{
                  position: 'absolute',
                  left: gridRightX + 20,
                  top: gridTopY,
                  width: 1920 - (gridRightX + 64),
                  height: 250,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                  backgroundColor: 'rgba(6, 18, 44, 0.72)',
                }}
              >
                <Img
                  src={staticFile('magkom/screens/06-admin-penempatan.png')}
                  alt="Penempatan Tile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.62 }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: gridRightX + 20,
                  top: gridTopY + 268,
                  width: 1920 - (gridRightX + 64),
                  height: 202,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 197, 255, 0.16)',
                  backgroundColor: 'rgba(6, 18, 44, 0.72)',
                }}
              >
                <Img
                  src={staticFile('magkom/screens/07-pembimbing-dashboard.png')}
                  alt="Pembimbing Tile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.62 }}
                />
              </div>

              {/* Bottom Bento Strip */}
              <div
                style={{
                  position: 'absolute',
                  left: 44,
                  top: gridBottomY + 20,
                  width: gridLeftX - 64,
                  height: 250,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 197, 255, 0.14)',
                  backgroundColor: 'rgba(6, 18, 44, 0.72)',
                }}
              >
                <Img
                  src={staticFile('magkom/screens/08-pembimbing-tugas.png')}
                  alt="Tugas Tile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.52 }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: gridLeftX,
                  top: gridBottomY + 20,
                  width: gridRightX - gridLeftX,
                  height: 250,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 197, 255, 0.14)',
                  backgroundColor: 'rgba(6, 18, 44, 0.72)',
                }}
              >
                <Img
                  src={staticFile('magkom/screens/09-peserta-logbook.png')}
                  alt="Logbook Tile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.52 }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: gridRightX + 20,
                  top: gridBottomY + 20,
                  width: 1920 - (gridRightX + 64),
                  height: 250,
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 197, 255, 0.14)',
                  backgroundColor: 'rgba(6, 18, 44, 0.72)',
                }}
              >
                <Img
                  src={staticFile('magkom/screens/12-peserta-selesai-magang.png')}
                  alt="Selesai Tile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.52 }}
                />
              </div>
            </AbsoluteFill>
          )}

          {/* ACT 3 — Architectural Glowing Hairline Grid Lines Extending From Center Hero Frame */}
          {pullBack > 0.01 && (
            <AbsoluteFill style={{ opacity: gridLineOpacity, pointerEvents: 'none', zIndex: 9 }}>
              <div
                style={{
                  position: 'absolute',
                  left: gridLeftX,
                  top: 0,
                  bottom: 0,
                  width: 1,
                  background:
                    'linear-gradient(180deg, transparent 5%, rgba(125, 211, 252, 0.34) 30%, rgba(125, 211, 252, 0.34) 75%, transparent 98%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: gridRightX,
                  top: 0,
                  bottom: 0,
                  width: 1,
                  background:
                    'linear-gradient(180deg, transparent 5%, rgba(125, 211, 252, 0.34) 30%, rgba(125, 211, 252, 0.34) 75%, transparent 98%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: gridTopY,
                  left: 0,
                  right: 0,
                  height: 1,
                  background:
                    'linear-gradient(90deg, transparent 2%, rgba(125, 211, 252, 0.32) 25%, rgba(125, 211, 252, 0.32) 75%, transparent 98%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: gridBottomY,
                  left: 0,
                  right: 0,
                  height: 1,
                  background:
                    'linear-gradient(90deg, transparent 2%, rgba(125, 211, 252, 0.32) 25%, rgba(125, 211, 252, 0.32) 75%, transparent 98%)',
                }}
              />
            </AbsoluteFill>
          )}

          {/* ACT 2 & ACT 3 — Continuous Center Hero Window */}
          {frame >= 42 && (
            <div
              style={{
                position: 'relative',
                transform: `translate3d(0, ${heroTranslateY}px, 0) scale(${heroScale})`,
                opacity: heroOpacity,
                zIndex: 14,
              }}
            >
              {/* Act 2 Left Pop-Out Frosted Micro-Pills */}
              {frame >= 54 && frame < 120 && (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: -76,
                      bottom: 132,
                      padding: '10px 18px',
                      borderRadius: 12,
                      background:
                        'linear-gradient(180deg, rgba(20, 48, 98, 0.9) 0%, rgba(7, 20, 48, 0.95) 100%)',
                      border: '1px solid rgba(186, 230, 255, 0.42)',
                      boxShadow: '0 16px 36px rgba(0, 0, 0, 0.55), 0 0 22px rgba(56, 189, 248, 0.25)',
                      fontFamily: theme.typography.body,
                      fontSize: 15,
                      fontWeight: 600,
                      color: MAGKOM_PALETTE.white,
                      transform: `translate3d(${clampInterpolate(popLeft1, [0, 1], [-36, 0])}px, 0, 0)`,
                      opacity: clampInterpolate(popLeft1, [0, 0.35], [0, 1]) * popOutExit,
                      zIndex: 20,
                    }}
                  >
                    ● Verifikasi
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: -62,
                      bottom: 72,
                      padding: '10px 18px',
                      borderRadius: 12,
                      background:
                        'linear-gradient(180deg, rgba(20, 48, 98, 0.9) 0%, rgba(7, 20, 48, 0.95) 100%)',
                      border: '1px solid rgba(186, 230, 255, 0.42)',
                      boxShadow: '0 16px 36px rgba(0, 0, 0, 0.55), 0 0 22px rgba(56, 189, 248, 0.25)',
                      fontFamily: theme.typography.body,
                      fontSize: 15,
                      fontWeight: 600,
                      color: MAGKOM_PALETTE.white,
                      transform: `translate3d(${clampInterpolate(popLeft2, [0, 1], [-36, 0])}px, 0, 0)`,
                      opacity: clampInterpolate(popLeft2, [0, 0.35], [0, 1]) * popOutExit,
                      zIndex: 20,
                    }}
                  >
                    ● Logbook
                  </div>
                </>
              )}

              {/* Act 2 Right Pop-Out Animated Progress Counter Card (40% -> 90%) */}
              {frame >= 58 && frame < 120 && (
                <div
                  style={{
                    position: 'absolute',
                    right: -86,
                    top: 170,
                    width: 248,
                    padding: '16px 18px',
                    borderRadius: 16,
                    background:
                      'linear-gradient(180deg, rgba(18, 44, 92, 0.9) 0%, rgba(6, 16, 40, 0.95) 100%)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    border: '1px solid rgba(186, 230, 255, 0.45)',
                    boxShadow:
                      '0 22px 48px rgba(0, 0, 0, 0.65), 0 0 32px rgba(56, 189, 248, 0.3)',
                    transform: `translate3d(${clampInterpolate(popRight, [0, 1], [44, 0])}px, 0, 0)`,
                    opacity: clampInterpolate(popRight, [0, 0.35], [0, 1]) * popOutExit,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    zIndex: 20,
                  }}
                >
                  <svg width="56" height="56" viewBox="0 0 56 56">
                    <circle
                      cx="28"
                      cy="28"
                      r={ringRadius}
                      fill="none"
                      stroke="rgba(148, 197, 255, 0.2)"
                      strokeWidth="4.5"
                    />
                    <circle
                      cx="28"
                      cy="28"
                      r={ringRadius}
                      fill="none"
                      stroke="#7DD3FC"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={ringCirc}
                      strokeDashoffset={ringCirc * (1 - counterPct / 100)}
                      transform="rotate(-90 28 28)"
                    />
                  </svg>
                  <div>
                    <div
                      style={{
                        fontFamily: theme.typography.mono,
                        fontSize: 24,
                        fontWeight: 800,
                        color: MAGKOM_PALETTE.white,
                        fontVariantNumeric: 'tabular-nums',
                        lineHeight: 1.05,
                      }}
                    >
                      {counterPct}%
                    </div>
                    <div
                      style={{
                        fontFamily: theme.typography.body,
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: '#BAE6FD',
                        marginTop: 2,
                      }}
                    >
                      9/10 Berkas Lolos
                    </div>
                  </div>
                </div>
              )}

              <FloatingScreen3D
                screenshotSrc="magkom/screens/04-admin-dashboard.png"
                secondarySrc="magkom/screens/05-admin-verifikasi.png"
                alt="MAGKOM Dashboard Operasional"
                url="magkom.slemankab.go.id/admin/dashboard"
                secondaryUrl="magkom.slemankab.go.id/admin/pendaftaran"
                swapStartFrame={136}
                swapDurationFrames={22}
                width={1120}
                height={630}
                delay={42}
                rotateXFrom={8}
                rotateXTo={0}
                rotateYFrom={0}
                rotateYTo={0}
                driftRotateY={0}
                driftRotateX={0}
                driftScaleTo={1.0}
                translateXFrom={0}
                translateYFrom={0}
                rimColor="cyan"
                sweepFrameStart={62}
                headerBadge={
                  <span
                    style={{
                      fontFamily: theme.typography.mono,
                      fontSize: 12,
                      color: '#7DD3FC',
                      fontWeight: 700,
                    }}
                  >
                    ● SISTEM TERPADU
                  </span>
                }
              />
            </div>
          )}

          <LightSweepOverlay startFrame={126} durationFrames={30} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
