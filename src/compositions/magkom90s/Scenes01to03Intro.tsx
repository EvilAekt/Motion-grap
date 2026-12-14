import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import {
  animateSpring,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../../animations/spring';
import { CameraRig } from '../../components/camera/CameraRig';
import {
  FloatingScreen3D,
  LightSweepOverlay,
  VolumetricBackdrop,
} from '../../components/product/CinematicStage3D';
import { MagkomAuthLiveScreen } from '../../components/product/MagkomAuthLiveScreen';
import { MagkomLandingScrollScreen } from '../../components/product/MagkomLandingScrollScreen';
import { MagkomLiveDashboardScreen } from '../../components/product/MagkomLiveDashboardScreen';
import {
  AnimatedKineticWordmark,
  ConvergingParticles,
  GlowingDataPathway,
  KineticTextSwap,
} from '../../components/product/MagkomMotionKit';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  KineticKicker,
  ThreeLogoLockup,
} from '../../components/product/SaasOverlays';
import { KineticText } from '../../components/typography/KineticText';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { MAGKOM_PROBLEM_CARDS, MAGKOM_SOLUTION_NODES } from '../../data/magkom-90s-data';

const theme = MAGKOM_THEME;

/**
 * SCENE 01 — CINEMATIC BRAND INTRO (00:00.0–00:09.0, 282f bruto)
 * Beat 1 (0..54f): Volumetric spotlight + converging particles + sequential 3-logo reveal + kinetic title
 * Beat 2 (38..100f): Rising sapphire sphere + counter-rotating glowing orbital rings + kinetic MAGKOM wordmark
 * Beat 3 (84..148f): 3D perspective main dashboard rise + pop-out telemetry cards
 * Beat 4 (142..282f): Camera dolly-out revealing giant staggered MAGKOM watermark + glowing architectural bento wall (~3.6s hold!)
 */
export const Scene01BrandIntro90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 exit
  const act1Exit = clampInterpolate(frame, [44, 60], [1, 0], EASE_IN_OUT_QUART);
  const act1LiftY = clampInterpolate(frame, [44, 60], [0, -38], EASE_IN_OUT_QUART);

  // Beat 2: Rising sapphire sphere & counter-rotating orbital rings
  const sphereY = clampInterpolate(frame, [18, 52], [650, 86], EASE_OUT_EXPO);
  const sphereScale = clampInterpolate(frame, [18, 52], [0.8, 1], EASE_OUT_EXPO);
  const sphereFadeOut = clampInterpolate(frame, [126, 148], [1, 0], EASE_IN_OUT_QUART);
  const sphereOpacity = clampInterpolate(frame, [18, 30], [0, 0.96]) * sphereFadeOut;
  const ring1Rot = frame * 0.7;
  const ring2Rot = -frame * 0.5;

  // Beat 2 kinetic wordmark phase (f=38..100)
  const wordmarkOut = clampInterpolate(frame, [84, 100], [1, 0], EASE_IN_OUT_QUART);
  const wordmarkScale = clampInterpolate(frame, [84, 100], [1, 0.88], EASE_IN_OUT_QUART);

  // Beat 3: Header & Pop-out micro-cards around 3D hero dashboard (f=86..152)
  const act3HeaderIn = animateSpring({ frame, fps, delay: 86, config: SPRING_SNAPPY });
  const act3HeaderOut = clampInterpolate(frame, [138, 154], [1, 0], EASE_IN_OUT_QUART);
  const act3HeaderOpacity = clampInterpolate(act3HeaderIn, [0, 0.35], [0, 1]) * act3HeaderOut;
  const act3HeaderY =
    clampInterpolate(act3HeaderIn, [0, 1], [20, 0]) - (1 - act3HeaderOut) * 32;

  const popLeft1 = animateSpring({ frame, fps, delay: 98, config: SPRING_SNAPPY });
  const popLeft2 = animateSpring({ frame, fps, delay: 104, config: SPRING_SNAPPY });
  const popRight = animateSpring({ frame, fps, delay: 102, config: SPRING_SNAPPY });
  const popOutExit = clampInterpolate(frame, [136, 152], [1, 0], EASE_IN_OUT_QUART);

  const counterPct = Math.round(clampInterpolate(frame, [102, 136], [40, 90], EASE_OUT_EXPO));
  const ringRadius = 21;
  const ringCirc = 2 * Math.PI * ringRadius;

  // Beat 3 -> Beat 4: Hero Dashboard 3D rise -> Dolly-out to Bento Wall (f=142..174, settled through f=270!)
  const winRise = animateSpring({ frame, fps, delay: 84, config: SPRING_SMOOTH });
  const dollyOut = clampInterpolate(frame, [142, 174], [0, 1], EASE_IN_OUT_QUART);

  const heroTranslateY =
    clampInterpolate(winRise, [0, 1], [460, 74]) +
    clampInterpolate(dollyOut, [0, 1], [0, -96]);
  const heroScale =
    clampInterpolate(winRise, [0, 1], [0.92, 1]) *
    clampInterpolate(dollyOut, [0, 1], [1, 0.74]);
  const heroOpacity = clampInterpolate(winRise, [0, 0.2], [0, 1]);

  const watermarkOpacity = clampInterpolate(dollyOut, [0.1, 0.85], [0, 1]);
  const watermarkSheenX = clampInterpolate(frame, [176, 224], [-220, 1350], EASE_IN_OUT_QUART);
  const gridLineOpacity = clampInterpolate(dollyOut, [0.15, 0.9], [0, 0.78]);

  const gridLeftX = 960 - 420;
  const gridRightX = 960 + 420;
  const gridTopY = 278;
  const gridBottomY = 760;

  const tileSpring = (tileIdx: number) =>
    animateSpring({
      frame,
      fps,
      delay: 146 + tileIdx * 5,
      config: SPRING_SNAPPY,
    });

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.05} showRays />

      {/* Beat 1: Converging atmospheric particles pulling toward center */}
      <ConvergingParticles startFrame={0} durationFrames={52} count={44} mode="converge" radius={760} />

      <CameraRig zoomFrom={1.03} zoomTo={0.96} driftAmplitude={2}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          {/* Beat 2: Rising Sapphire Sphere + Counter-Rotating Orbital Rings */}
          {frame >= 16 && frame < 152 && (
            <div
              style={{
                position: 'absolute',
                width: 640,
                height: 640,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translate3d(0, ${sphereY}px, 0) scale(${sphereScale})`,
                opacity: sphereOpacity,
                pointerEvents: 'none',
                zIndex: 3,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  width: 540,
                  height: 540,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle at 50% 24%, rgba(56, 189, 248, 0.34) 0%, rgba(37, 99, 235, 0.24) 40%, rgba(2, 10, 28, 0.94) 76%)',
                  border: '2px solid rgba(186, 230, 255, 0.72)',
                  boxShadow:
                    '0 0 96px rgba(56, 189, 248, 0.45), inset 0 0 64px rgba(37, 99, 235, 0.36)',
                }}
              />
              <svg width="640" height="640" viewBox="0 0 640 640" style={{ position: 'absolute' }}>
                <g transform={`rotate(${ring1Rot} 320 320)`}>
                  <circle
                    cx="320"
                    cy="320"
                    r="285"
                    fill="none"
                    stroke="rgba(125, 211, 252, 0.55)"
                    strokeWidth="2"
                    strokeDasharray="320 140 200 120"
                    strokeLinecap="round"
                  />
                </g>
                <g transform={`rotate(${ring2Rot} 320 320)`}>
                  <circle
                    cx="320"
                    cy="320"
                    r="312"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.32)"
                    strokeWidth="1.5"
                    strokeDasharray="420 180 260 160"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>
          )}

          {/* Beat 1: Sequential 3 Untouched Official Logos + Kinetic Institutional Label */}
          {frame < 64 && (
            <AbsoluteFill
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                opacity: act1Exit,
                transform: `translate3d(0, ${act1LiftY}px, 0)`,
                zIndex: 8,
              }}
            >
              <div style={{ position: 'absolute', top: 82 }}>
                <KineticText
                  text="DINAS KOMUNIKASI DAN INFORMATIKA KABUPATEN SLEMAN"
                  mode="words"
                  delay={2}
                  staggerFrames={2}
                  travelY={18}
                  trackingStart={0.34}
                  trackingEnd={0.22}
                  style={{
                    fontFamily: theme.typography.mono,
                    fontSize: 16.5,
                    color: '#BAE6FD',
                    fontWeight: 700,
                  }}
                />
              </div>

              <div style={{ marginTop: -54 }}>
                <ThreeLogoLockup mode="intro" baseDelay={4} />
              </div>
            </AbsoluteFill>
          )}

          {/* Beat 2: Kinetic MAGKOM Wordmark Reveal with Tracking Expansion */}
          {frame >= 36 && frame < 104 && (
            <AbsoluteFill
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                opacity: wordmarkOut,
                transform: `scale(${wordmarkScale})`,
                zIndex: 10,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 22 }}>
                <AnimatedKineticWordmark
                  text="MAGKOM"
                  delay={38}
                  fontSize={140}
                  trackingStartEm={0.28}
                  trackingEndEm={0.06}
                  staggerFrames={3}
                  sheenFrame={18}
                />
                <KineticText
                  text="Sistem Informasi Manajemen & Tata Kelola Magang"
                  mode="words"
                  delay={52}
                  staggerFrames={3}
                  travelY={20}
                  style={{
                    fontFamily: theme.typography.body,
                    fontSize: 23,
                    fontWeight: 600,
                    color: '#BAE6FD',
                    letterSpacing: '0.02em',
                  }}
                />
              </div>
            </AbsoluteFill>
          )}

          {/* Beat 3: Centered Compact Official Lockup + Kinetic Portal Terpadu Header */}
          {frame >= 86 && frame < 156 && (
            <div
              style={{
                position: 'absolute',
                top: 40,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                opacity: act3HeaderOpacity,
                transform: `translate3d(0, ${act3HeaderY}px, 0)`,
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
              <EditorialHeadline
                segments={[
                  { text: 'Portal' },
                  { text: 'Terpadu', accent: 'ice' },
                ]}
                delay={88}
                staggerFrames={3}
                fontSize={34}
                align="center"
              />
              <KineticText
                text="Tata Kelola Magang Diskominfo Sleman"
                mode="words"
                delay={94}
                staggerFrames={2}
                travelY={12}
                style={{ fontFamily: theme.typography.body, fontSize: 16, fontWeight: 500, color: '#BAE6FD' }}
              />
            </div>
          )}

          {/* Beat 4: Staggered Giant Gradient MAGKOM Watermark + Specular Light Sweep */}
          {dollyOut > 0.01 && (
            <div
              style={{
                position: 'absolute',
                top: 66,
                opacity: watermarkOpacity,
                overflow: 'hidden',
                padding: '0 24px',
                pointerEvents: 'none',
                userSelect: 'none',
                zIndex: 6,
              }}
            >
              <div style={{ display: 'inline-flex', letterSpacing: `${clampInterpolate(dollyOut, [0, 1], [0.14, 0.05])}em` }}>
                {Array.from('MAGKOM').map((ch, idx) => {
                  const cp = animateSpring({ frame, fps, delay: 144 + idx * 3, config: SPRING_SNAPPY });
                  return (
                    <span
                      key={idx}
                      style={{
                        display: 'inline-block',
                        fontFamily: theme.typography.display,
                        fontSize: 252,
                        fontWeight: 800,
                        lineHeight: 0.9,
                        background:
                          'linear-gradient(180deg, rgba(186, 230, 255, 0.86) 0%, rgba(56, 189, 248, 0.36) 55%, rgba(10, 25, 62, 0.06) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        transform: `translate3d(0, ${clampInterpolate(cp, [0, 1], [48, 0])}px, 0)`,
                        opacity: clampInterpolate(cp, [0, 0.4], [0, 1]),
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </div>
              {frame >= 176 && frame <= 230 && (
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    bottom: -10,
                    width: 180,
                    background: 'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.28), transparent)',
                    transform: `translate3d(${watermarkSheenX}px, 0, 0) skewX(-24deg)`,
                  }}
                />
              )}
            </div>
          )}

          {/* Beat 4: Staggered Surrounding Bento Tiles (live landing scroll, real Login, & 6 animated dashboards) */}
          {dollyOut > 0.01 && (
            <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 5 }}>
              {/* Top-Left: Live Scrolling Landing Page */}
              {(() => {
                const p = tileSpring(0);
                return (
                  <div
                    style={{
                      position: 'absolute',
                      left: 44,
                      top: gridTopY,
                      width: gridLeftX - 64,
                      height: 250,
                      borderRadius: 14,
                      overflow: 'hidden',
                      border: '1px solid rgba(148, 197, 255, 0.24)',
                      backgroundColor: 'rgba(6, 18, 44, 0.78)',
                      opacity: clampInterpolate(p, [0, 0.4], [0, 0.68]),
                      transform: `translate3d(${clampInterpolate(p, [0, 1], [-24, 0])}px, ${clampInterpolate(p, [0, 1], [14, 0])}px, 0) scale(${0.92 + p * 0.08})`,
                    }}
                  >
                    <MagkomLandingScrollScreen
                      startFrame={144}
                      durationFrames={130}
                      scaleToWidth={gridLeftX - 64}
                      viewportHeight={Math.round(250 * (1260 / (gridLeftX - 64)))}
                    />
                  </div>
                );
              })()}

              {/* Mid-Left: Real Live Animated MAGKOM Login ("Selamat datang" + Radar + Carousel + Typing) */}
              {(() => {
                const p = tileSpring(1);
                return (
                  <div
                    style={{
                      position: 'absolute',
                      left: 44,
                      top: gridTopY + 268,
                      width: gridLeftX - 64,
                      height: 196,
                      borderRadius: 14,
                      overflow: 'hidden',
                      border: '1px solid rgba(125, 211, 252, 0.28)',
                      backgroundColor: 'rgba(6, 18, 44, 0.82)',
                      opacity: clampInterpolate(p, [0, 0.4], [0, 0.76]),
                      transform: `translate3d(${clampInterpolate(p, [0, 1], [-24, 0])}px, ${clampInterpolate(p, [0, 1], [14, 0])}px, 0) scale(${0.92 + p * 0.08})`,
                    }}
                  >
                    <MagkomAuthLiveScreen
                      mode="login"
                      startFrame={144}
                      loginSubmitFrame={86}
                      scaleToWidth={gridLeftX - 64}
                    />
                  </div>
                );
              })()}

              {/* Right & Bottom Tiles: Live Animated Dashboards */}
              {[
                { variant: 'admin-penempatan' as const, left: gridRightX + 20, top: gridTopY, w: 1920 - (gridRightX + 64), h: 250, fx: 24 },
                { variant: 'pembimbing-dashboard' as const, left: gridRightX + 20, top: gridTopY + 268, w: 1920 - (gridRightX + 64), h: 196, fx: 24 },
                { variant: 'pembimbing-tugas' as const, left: 44, top: gridBottomY + 20, w: gridLeftX - 64, h: 250, fx: -20 },
                { variant: 'peserta-logbook' as const, left: gridLeftX, top: gridBottomY + 20, w: gridRightX - gridLeftX, h: 250, fx: 0 },
                { variant: 'peserta-selesai-magang' as const, left: gridRightX + 20, top: gridBottomY + 20, w: 1920 - (gridRightX + 64), h: 250, fx: 24 },
              ].map((tile, tIdx) => {
                const p = tileSpring(tIdx + 2);
                return (
                  <div
                    key={tile.variant}
                    style={{
                      position: 'absolute',
                      left: tile.left,
                      top: tile.top,
                      width: tile.w,
                      height: tile.h,
                      borderRadius: 14,
                      overflow: 'hidden',
                      border: '1px solid rgba(148, 197, 255, 0.22)',
                      backgroundColor: 'rgba(6, 18, 44, 0.78)',
                      opacity: clampInterpolate(p, [0, 0.4], [0, 0.66]),
                      transform: `translate3d(${clampInterpolate(p, [0, 1], [tile.fx, 0])}px, ${clampInterpolate(p, [0, 1], [16, 0])}px, 0) scale(${0.92 + p * 0.08})`,
                    }}
                  >
                    <MagkomLiveDashboardScreen variant={tile.variant} startFrame={146 + tIdx * 4} />
                  </div>
                );
              })}
            </AbsoluteFill>
          )}

          {/* Beat 4: Architectural Hairline Grid */}
          {dollyOut > 0.01 && (
            <AbsoluteFill style={{ opacity: gridLineOpacity, pointerEvents: 'none', zIndex: 9 }}>
              <div style={{ position: 'absolute', left: gridLeftX, top: 0, bottom: 0, width: 1, background: 'linear-gradient(180deg, transparent 5%, rgba(125, 211, 252, 0.34) 30%, rgba(125, 211, 252, 0.34) 75%, transparent 98%)' }} />
              <div style={{ position: 'absolute', left: gridRightX, top: 0, bottom: 0, width: 1, background: 'linear-gradient(180deg, transparent 5%, rgba(125, 211, 252, 0.34) 30%, rgba(125, 211, 252, 0.34) 75%, transparent 98%)' }} />
              <div style={{ position: 'absolute', top: gridTopY, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent 2%, rgba(125, 211, 252, 0.32) 25%, rgba(125, 211, 252, 0.32) 75%, transparent 98%)' }} />
              <div style={{ position: 'absolute', top: gridBottomY, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent 2%, rgba(125, 211, 252, 0.32) 25%, rgba(125, 211, 252, 0.32) 75%, transparent 98%)' }} />
            </AbsoluteFill>
          )}

          {/* Beat 3 & Beat 4: Main 3D Perspective Dashboard */}
          {frame >= 84 && (
            <div
              style={{
                position: 'relative',
                transform: `translate3d(0, ${heroTranslateY}px, 0) scale(${heroScale})`,
                opacity: heroOpacity,
                zIndex: 14,
              }}
            >
              {frame >= 96 && frame < 154 && (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: -76,
                      bottom: 132,
                      padding: '10px 18px',
                      borderRadius: 12,
                      background: 'linear-gradient(180deg, rgba(20, 48, 98, 0.9) 0%, rgba(7, 20, 48, 0.95) 100%)',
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
                      background: 'linear-gradient(180deg, rgba(20, 48, 98, 0.9) 0%, rgba(7, 20, 48, 0.95) 100%)',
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

              {frame >= 100 && frame < 154 && (
                <div
                  style={{
                    position: 'absolute',
                    right: -86,
                    top: 170,
                    width: 248,
                    padding: '16px 18px',
                    borderRadius: 16,
                    background: 'linear-gradient(180deg, rgba(18, 44, 92, 0.9) 0%, rgba(6, 16, 40, 0.95) 100%)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    border: '1px solid rgba(186, 230, 255, 0.45)',
                    boxShadow: '0 22px 48px rgba(0, 0, 0, 0.65), 0 0 32px rgba(56, 189, 248, 0.3)',
                    transform: `translate3d(${clampInterpolate(popRight, [0, 1], [44, 0])}px, 0, 0)`,
                    opacity: clampInterpolate(popRight, [0, 0.35], [0, 1]) * popOutExit,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    zIndex: 20,
                  }}
                >
                  <svg width="56" height="56" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r={ringRadius} fill="none" stroke="rgba(148, 197, 255, 0.2)" strokeWidth="4.5" />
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
                    <div style={{ fontFamily: theme.typography.mono, fontSize: 24, fontWeight: 800, color: MAGKOM_PALETTE.white, fontVariantNumeric: 'tabular-nums', lineHeight: 1.05 }}>
                      {counterPct}%
                    </div>
                    <div style={{ fontFamily: theme.typography.body, fontSize: 12.5, fontWeight: 600, color: '#BAE6FD', marginTop: 2 }}>
                      9/10 Berkas Lolos
                    </div>
                  </div>
                </div>
              )}

              <FloatingScreen3D
                primaryContent={<MagkomLiveDashboardScreen variant="admin-dashboard" startFrame={84} />}
                secondaryContent={<MagkomLiveDashboardScreen variant="admin-verifikasi" startFrame={164} />}
                alt="MAGKOM Dashboard Operasional"
                url="magkom.slemankab.go.id/admin/dashboard"
                secondaryUrl="magkom.slemankab.go.id/admin/pendaftaran"
                swapStartFrame={168}
                swapDurationFrames={22}
                chromeDotsVariant="blue"
                width={1120}
                height={630}
                delay={84}
                rotateXFrom={14}
                rotateXTo={0}
                rotateYFrom={-10}
                rotateYTo={0}
                driftRotateY={0}
                driftRotateX={0}
                driftScaleTo={1}
                translateXFrom={0}
                translateYFrom={0}
                rimColor="cyan"
                sweepFrameStart={106}
                headerBadge={
                  <KineticTextSwap
                    items={[
                      { text: '● DASHBOARD UTAMA', startFrame: 0, color: '#7DD3FC' },
                      { text: '● VERIFIKASI LIVE', startFrame: 168, color: '#BAE6FD' },
                    ]}
                    style={{ fontFamily: theme.typography.mono, fontSize: 12, fontWeight: 700, minWidth: 164 }}
                  />
                }
              />
            </div>
          )}

          <LightSweepOverlay startFrame={168} durationFrames={32} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 02 — PROBLEM HOOK (00:09.0–00:15.4, 204f bruto)
 * Beat 1 (0..40f): Kinetic typography headline + blinking cyan caret
 * Beat 2 (16..98f): 4 problem cards enter from distinct 3D planes (3D rotation, floating spreadsheet plane, etc.)
 * Beat 3 (98..162f): Controlled collision & camera pan/recoil choreography
 * Beat 4 (162..204f): Gravitational pull inward preparing particle dissolution
 */
export const Scene02ProblemHook90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const caretOn = Math.floor(frame / 11) % 2 === 0;
  // Controlled collision at f=106..136, then inward pull f=162..204
  const collisionPulse = clampInterpolate(frame, [106, 122, 144], [0, 1, 0.25], EASE_IN_OUT_QUART);
  const inwardPull = clampInterpolate(frame, [162, 204], [0, 1], EASE_IN_OUT_QUART);

  const cardSpecs = [
    {
      ...MAGKOM_PROBLEM_CARDS[0], // Surat Permohonan Fisik -> 3D rotation
      baseX: -545,
      baseY: -255,
      fromX: -820,
      fromY: -360,
      rotY: -22,
      rotZ: -5,
      delay: 14,
      blur: 0,
      kind: 'document' as const,
    },
    {
      ...MAGKOM_PROBLEM_CARDS[1], // Absensi Kertas -> opposite side
      baseX: 545,
      baseY: -245,
      fromX: 840,
      fromY: -340,
      rotY: 20,
      rotZ: 4.5,
      delay: 22,
      blur: 0.8,
      kind: 'paper' as const,
    },
    {
      ...MAGKOM_PROBLEM_CARDS[2], // Spreadsheet Berulang -> floating spreadsheet plane
      baseX: -535,
      baseY: 245,
      fromX: -760,
      fromY: 440,
      rotY: -18,
      rotZ: 3.5,
      delay: 30,
      blur: 0.8,
      kind: 'sheet' as const,
    },
    {
      ...MAGKOM_PROBLEM_CARDS[3], // Pembimbing Belum Terdata -> visual card
      baseX: 535,
      baseY: 250,
      fromX: 780,
      fromY: 420,
      rotY: 16,
      rotZ: -4,
      delay: 38,
      blur: 0,
      kind: 'card' as const,
    },
  ];

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.07} />

      <CameraRig
        zoomFrom={0.96}
        zoomTo={1.06}
        panXFrom={-16}
        panXTo={16}
        driftAmplitude={3}
      >
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          {/* Center Sapphire Halo */}
          <div
            style={{
              position: 'absolute',
              width: 980,
              height: 380,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(37, 99, 235, 0.36) 0%, rgba(56, 189, 248, 0.14) 52%, transparent 74%)',
              filter: 'blur(30px)',
              pointerEvents: 'none',
            }}
          />

          {/* 4 Dynamic 3D Problem Cards with Controlled Collision & Depth */}
          {cardSpecs.map((c, idx) => {
            const enter = animateSpring({ frame, fps, delay: c.delay, config: SPRING_SNAPPY });
            const titleP = animateSpring({ frame, fps, delay: c.delay + 6, config: SPRING_SNAPPY });
            const curX =
              clampInterpolate(enter, [0, 1], [c.fromX, c.baseX]) *
              (1 - collisionPulse * 0.22) *
              (1 - inwardPull * 0.78);
            const curY =
              clampInterpolate(enter, [0, 1], [c.fromY, c.baseY]) *
              (1 - collisionPulse * 0.18) *
              (1 - inwardPull * 0.78);
            const rx = clampInterpolate(enter, [0, 1], [18, 4]) + inwardPull * 12;
            const ry = clampInterpolate(enter, [0, 1], [c.rotY * 1.8, c.rotY * 0.4]);
            const rz = c.rotZ + collisionPulse * (idx % 2 === 0 ? 3 : -3);
            const driftY = Math.sin((frame + idx * 14) * 0.045) * 6 * enter;
            const sc = (0.86 + enter * 0.14) * (1 - inwardPull * 0.45);
            const op = clampInterpolate(enter, [0, 0.35], [0, 0.94]) * clampInterpolate(inwardPull, [0.55, 1], [1, 0.15]);

            return (
              <div
                key={c.id}
                style={{
                  position: 'absolute',
                  width: 372,
                  perspective: 1100,
                  transform: `translate3d(${curX}px, ${curY + driftY}px, 0) scale(${sc})`,
                  opacity: op,
                  filter: c.blur > 0 ? `blur(${c.blur}px)` : undefined,
                  zIndex: idx === 0 || idx === 3 ? 8 : 5,
                }}
              >
                <div
                  style={{
                    padding: '18px 22px',
                    borderRadius: 18,
                    background:
                      'linear-gradient(180deg, rgba(16, 36, 76, 0.84) 0%, rgba(6, 16, 38, 0.92) 100%)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border:
                      collisionPulse > 0.45
                        ? '1px solid rgba(125, 211, 252, 0.55)'
                        : '1px solid rgba(148, 197, 255, 0.24)',
                    boxShadow:
                      collisionPulse > 0.45
                        ? '0 24px 48px rgba(0, 0, 0, 0.6), 0 0 28px rgba(56, 189, 248, 0.32)'
                        : '0 20px 44px rgba(0, 0, 0, 0.54)',
                    transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#7DD3FC' }}>
                      {c.tag}
                    </span>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#F87171', boxShadow: '0 0 10px rgba(248, 113, 113, 0.7)' }} />
                  </div>
                  <div style={{ overflow: 'hidden', marginTop: 6 }}>
                    <div
                      style={{
                        fontFamily: theme.typography.display,
                        fontSize: 22,
                        fontWeight: 700,
                        color: MAGKOM_PALETTE.white,
                        transform: `translate3d(0, ${clampInterpolate(titleP, [0, 1], [24, 0])}px, 0)`,
                        opacity: clampInterpolate(titleP, [0, 0.4], [0, 1]),
                      }}
                    >
                      {c.title}
                    </div>
                  </div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 13.5, color: '#CBD5E1', marginTop: 4, lineHeight: 1.4 }}>
                    {c.detail}
                  </div>

                  {/* Mini spreadsheet grid preview on Spreadsheet card */}
                  {c.kind === 'sheet' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, marginTop: 10 }}>
                      {Array.from({ length: 8 }).map((_, cellIdx) => (
                        <div
                          key={cellIdx}
                          style={{
                            height: 10,
                            borderRadius: 3,
                            backgroundColor: cellIdx % 3 === 0 ? 'rgba(56, 189, 248, 0.24)' : 'rgba(148, 197, 255, 0.12)',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Center Kinetic Typography Headline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              zIndex: 12,
              transform: `scale(${(1 + collisionPulse * 0.035) * (1 - inwardPull * 0.14)})`,
              opacity: 1 - clampInterpolate(inwardPull, [0.5, 1], [0, 0.7]),
            }}
          >
            <KineticKicker text="TANTANGAN PROSES MANUAL" delay={2} align="center" />

            <EditorialHeadline
              segments={[{ text: 'Mengelola magang' }]}
              delay={8}
              staggerFrames={4}
              fontSize={78}
              align="center"
            />

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
              <EditorialHeadline
                segments={[
                  { text: 'tidak harus' },
                  { text: 'rumit!', accent: 'ice', underline: true },
                ]}
                delay={18}
                staggerFrames={4}
                fontSize={86}
                align="center"
              />
              <span
                style={{
                  width: 4.5,
                  height: 64,
                  borderRadius: 2,
                  backgroundColor: '#BAE6FD',
                  boxShadow: '0 0 18px rgba(125, 211, 252, 0.78)',
                  opacity: frame >= 26 && frame < 176 && caretOn ? 1 : 0,
                }}
              />
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 03 — SOLUTION TRANSFORMATION (00:15.4–00:21.4, 192f bruto)
 * Beat 1 (0..44f): Problem cards dissolve into luminous particles converging to center
 * Beat 2 (34..96f): Central luminous sapphire sphere ignites with expanding orbital rings
 * Beat 3 (58..146f): Portal Kuota, Seleksi Live, and Logbook Digital orbit center with glowing connector beams
 * Beat 4 (108..192f): Masked kinetic MAGKOM headline + camera push into portal
 */
export const Scene03SolutionTransform90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coreEnter = animateSpring({ frame, fps, delay: 28, config: 'mass' in SPRING_SMOOTH ? SPRING_SMOOTH : SPRING_SMOOTH });
  const coreScale = clampInterpolate(coreEnter, [0, 1], [0.45, 1]);
  const coreOpacity = clampInterpolate(coreEnter, [0, 0.35], [0, 1]);

  const rot1 = frame * 0.65;
  const rot2 = -frame * 0.45;
  const radiusOrbit = 315;

  const centerX = 960;
  const centerY = 520;
  const sphereEdgeR = 172;
  const satellites = MAGKOM_SOLUTION_NODES.map((node, idx) => {
    const enter = animateSpring({ frame, fps, delay: 48 + idx * 10, config: SPRING_SNAPPY });
    const angleDeg = node.angleOffsetDeg + Math.max(0, frame - 42) * 0.55;
    const rad = (angleDeg * Math.PI) / 180;
    const r = clampInterpolate(enter, [0, 1], [sphereEdgeR + 20, radiusOrbit]);
    const sx = centerX + Math.cos(rad) * r;
    const sy = centerY + Math.sin(rad) * r * 0.78;
    const ex = centerX + Math.cos(rad) * sphereEdgeR;
    const ey = centerY + Math.sin(rad) * sphereEdgeR * 0.78;
    return { ...node, enter, sx, sy, ex, ey };
  });

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="radiant" showSpotlight gridOpacity={0.07} showRays />

      {/* Beat 1: Converging particles representing dissolved manual problem cards */}
      <ConvergingParticles startFrame={0} durationFrames={52} count={52} centerX={centerX} centerY={centerY} mode="converge" radius={720} />

      <CameraRig zoomFrom={0.96} zoomTo={1.06} driftAmplitude={2}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          {/* Glowing connector beams linking sphere rim to orbiting nodes */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}
          >
            {satellites.map((sat, idx) => (
              <GlowingDataPathway
                key={sat.label}
                x1={sat.ex}
                y1={sat.ey}
                cx1={sat.ex + (sat.sx - sat.ex) * 0.4}
                cy1={sat.ey + (sat.sy - sat.ey) * 0.25}
                cx2={sat.sx - (sat.sx - sat.ex) * 0.25}
                cy2={sat.sy}
                x2={sat.sx}
                y2={sat.sy}
                startFrame={50 + idx * 10}
                drawDuration={24}
                color="#38BDF8"
              />
            ))}
          </svg>

          {/* Central Luminous Sphere + Concentric Orbital Rings */}
          <div
            style={{
              position: 'absolute',
              left: centerX - 360,
              top: centerY - 360,
              width: 720,
              height: 720,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${coreScale})`,
              opacity: coreOpacity,
              zIndex: 6,
            }}
          >
            <div
              style={{
                position: 'absolute',
                width: 340,
                height: 340,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(37, 99, 235, 0.24) 50%, rgba(2, 10, 28, 0.85) 80%)',
                border: '2px solid rgba(186, 230, 255, 0.62)',
                boxShadow: '0 0 88px rgba(56, 189, 248, 0.45), inset 0 0 48px rgba(125, 211, 252, 0.24)',
              }}
            />

            <svg width="720" height="720" viewBox="0 0 720 720" style={{ position: 'absolute', inset: 0 }}>
              <g transform={`rotate(${rot1} 360 360)`}>
                <circle
                  cx="360"
                  cy="360"
                  r="235"
                  fill="none"
                  stroke="rgba(125, 211, 252, 0.52)"
                  strokeWidth="2"
                  strokeDasharray="340 120 220 140"
                  strokeLinecap="round"
                />
              </g>
              <g transform={`rotate(${rot2} 360 360)`}>
                <circle
                  cx="360"
                  cy="360"
                  r="315"
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.3)"
                  strokeWidth="1.5"
                  strokeDasharray="460 180 280 160"
                  strokeLinecap="round"
                />
              </g>
            </svg>

            <div style={{ textAlign: 'center', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <AnimatedKineticWordmark
                text="MAGKOM"
                delay={28}
                fontSize={60}
                trackingStartEm={0.18}
                trackingEndEm={0.04}
                staggerFrames={2}
                sheenFrame={24}
              />
              <KineticText
                text="Satu Ekosistem Digital"
                mode="words"
                delay={42}
                staggerFrames={3}
                travelY={14}
                style={{
                  fontFamily: theme.typography.body,
                  fontSize: 21,
                  fontWeight: 600,
                  color: '#BAE6FD',
                  marginTop: 4,
                }}
              />
            </div>
          </div>

          {/* 3 Orbiting Frosted Glass Nodes */}
          {satellites.map((sat) => (
            <div
              key={sat.label}
              style={{
                position: 'absolute',
                left: sat.sx,
                top: sat.sy,
                transform: `translate(-50%, -50%) scale(${0.86 + sat.enter * 0.14})`,
                opacity: clampInterpolate(sat.enter, [0, 0.35], [0, 1]),
                zIndex: 12,
              }}
            >
              <FloatingGlassBadge
                kicker={sat.code}
                title={sat.label}
                accent="ice"
                active
                delay={0}
                fromY={0}
              />
            </div>
          ))}

          {/* Beat 4: Kinetic Kicker + Editorial Headline Reveal at Top */}
          <div
            style={{
              position: 'absolute',
              top: 56,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              zIndex: 16,
            }}
          >
            <KineticKicker text="SOLUSI TERINTEGRASI DISKOMINFO SLEMAN" delay={84} align="center" />
            <EditorialHeadline
              segments={[
                { text: 'Dari proses manual menjadi' },
                { text: 'terpadu.', accent: 'ice', underline: true },
              ]}
              delay={90}
              staggerFrames={3}
              fontSize={52}
              align="center"
            />
          </div>

          <LightSweepOverlay startFrame={148} durationFrames={28} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
