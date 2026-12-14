import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { animateSpring, SPRING_OVERSHOOT, SPRING_SMOOTH, SPRING_SNAPPY } from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';
import { CameraRig } from '../../components/camera/CameraRig';
import { KineticText } from '../../components/typography/KineticText';
import { LightSweepOverlay, VolumetricBackdrop } from '../../components/product/CinematicStage3D';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  ThreeLogoLockup,
} from '../../components/product/SaasOverlays';
import { MagkomLandingScrollScreen } from '../../components/product/MagkomLandingScrollScreen';

const theme = MAGKOM_THEME;

// SCENE 10 — 00:51–00:55 (134f): NeuraFlow-Style 3D Rotating Cylindrical Curved Showcase
export const Scene10IntegratedEcosystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous cylindrical orbit across the scene (-26deg to +26deg)
  const orbitDeg = clampInterpolate(frame, [0, 134], [-26, 26], theme.animation.ease.inOut);
  const radiusX = 680;

  const panels = [
    { src: 'magkom/screens/01-public-portal.png', label: 'Portal Publik', baseAngleDeg: -68, delay: 10 },
    { src: 'magkom/screens/03-register.png', label: 'Pendaftaran', baseAngleDeg: -34, delay: 6 },
    { src: 'magkom/screens/04-admin-dashboard.png', label: 'Dashboard Admin', baseAngleDeg: 0, delay: 2 },
    { src: 'magkom/screens/07-pembimbing-dashboard.png', label: 'Pembimbing', baseAngleDeg: 34, delay: 6 },
    { src: 'magkom/screens/09-peserta-logbook.png', label: 'Logbook Peserta', baseAngleDeg: 68, delay: 10 },
  ];

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="radiant" showSpotlight gridOpacity={0.07} showRays />

      <CameraRig zoomFrom={1.08} zoomTo={0.97} driftAmplitude={2.6}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 64 }}>
          <div
            style={{
              position: 'absolute',
              top: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              textAlign: 'center',
              zIndex: 30,
            }}
          >
            <KineticText
              text="EKOSISTEM MAGKOM"
              mode="chars"
              delay={2}
              staggerFrames={1}
              travelY={16}
              style={{
                fontFamily: theme.typography.mono,
                fontSize: 18,
                letterSpacing: '0.22em',
                color: '#7DD3FC',
                fontWeight: 700,
                justifyContent: 'center',
              }}
            />
            <EditorialHeadline
              segments={[
                { text: 'Satu Ekosistem' },
                { text: 'Terpadu.', accent: 'ice' },
              ]}
              delay={8}
              staggerFrames={4}
              fontSize={64}
              align="center"
            />
          </div>

          {/* True 3D Curved Cylindrical Carousel (NeuraFlow frames 10-12 inspiration, ZERO yellow borders) */}
          <div
            style={{
              position: 'relative',
              width: 1600,
              height: 520,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 72,
              perspective: 1600,
              transformStyle: 'preserve-3d',
              zIndex: 10,
            }}
          >
            {panels.map((pl, idx) => {
              const enter = animateSpring({
                frame,
                fps,
                delay: pl.delay,
                config: SPRING_SMOOTH,
              });
              const thetaDeg = pl.baseAngleDeg + orbitDeg;
              const rad = (thetaDeg * Math.PI) / 180;
              const cosVal = Math.cos(rad);
              const sinVal = Math.sin(rad);

              const x = sinVal * radiusX;
              const zOffset = (cosVal - 1) * 260;
              const depthScale = 0.72 + ((cosVal + 1) / 2) * 0.34;
              const rotY = -thetaDeg * 0.78;
              const zIndex = Math.round((cosVal + 1) * 12);
              const isFront = Math.abs(thetaDeg) < 22;
              const floatY = Math.sin((frame + idx * 12) * 0.045) * 4 * enter;

              return (
                <div
                  key={pl.src}
                  style={{
                    position: 'absolute',
                    width: 660,
                    height: 416,
                    borderRadius: 20,
                    overflow: 'hidden',
                    backgroundColor: '#05122C',
                    border: isFront
                      ? '1.5px solid rgba(186, 230, 255, 0.55)'
                      : '1px solid rgba(148, 197, 255, 0.24)',
                    boxShadow: isFront
                      ? '0 44px 100px rgba(0, 0, 0, 0.9), 0 0 72px rgba(56, 189, 248, 0.36)'
                      : '0 28px 64px rgba(0, 0, 0, 0.8), 0 0 36px rgba(37, 99, 235, 0.28)',
                    transform: `translate3d(${x}px, ${floatY}px, ${zOffset}px) rotateY(${rotY}deg) scale(${depthScale * clampInterpolate(enter, [0, 1], [0.84, 1])})`,
                    opacity: clampInterpolate(enter, [0, 0.35], [0, 1]) * (0.58 + ((cosVal + 1) / 2) * 0.42),
                    zIndex,
                  }}
                >
                  {idx === 0 ? (
                    <MagkomLandingScrollScreen
                      staticPreview
                      scaleToWidth={660}
                      viewportHeight={Math.round(416 * (1260 / 660))}
                    />
                  ) : (
                    <Img
                      src={staticFile(pl.src)}
                      alt={`MAGKOM ${pl.label}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ position: 'absolute', bottom: 48, zIndex: 30 }}>
            <FloatingGlassBadge
              kicker="TERHUBUNG END-TO-END"
              title="Portal Publik • Pendaftaran • Verifikasi • Penempatan • Penugasan & Logbook"
              accent="ice"
              delay={24}
              fromY={24}
              active
            />
          </div>

          <LightSweepOverlay startFrame={68} durationFrames={32} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

// SCENE 11 — 00:55–01:00 (150f): NeuraFlow Glowing Horizon & Overhead Spotlight Brand Closing
export const Scene11BrandClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const heroSpring = animateSpring({ frame, fps, delay: 6, config: SPRING_OVERSHOOT });
  const underlineW = clampInterpolate(frame, [16, 52], [0, 460], theme.animation.ease.out);
  const infoSpring = animateSpring({ frame, fps, delay: 26, config: SPRING_SNAPPY });

  const closingOpacity = clampInterpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0.18]);

  return (
    <AbsoluteFill style={{ opacity: closingOpacity }}>
      <VolumetricBackdrop variant="radiant" showSpotlight showHorizon gridOpacity={0.04} showRays />

      <CameraRig zoomFrom={1.04} zoomTo={1.0} driftAmplitude={1.5}>
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            padding: 72,
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: 960,
              height: 440,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(37, 99, 235, 0.36) 0%, rgba(56, 189, 248, 0.16) 48%, transparent 74%)',
              filter: 'blur(28px)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              zIndex: 6,
              textAlign: 'center',
            }}
          >
            {/* Hero MAGKOM Wordmark */}
            <div
              style={{
                fontFamily: theme.typography.display,
                fontSize: 136,
                fontWeight: 800,
                letterSpacing: '0.05em',
                lineHeight: 0.96,
                color: MAGKOM_PALETTE.white,
                textShadow: '0 0 48px rgba(125, 211, 252, 0.42)',
                transform: `scale(${clampInterpolate(heroSpring, [0, 1], [0.88, 1])})`,
                opacity: clampInterpolate(heroSpring, [0, 0.35], [0, 1]),
              }}
            >
              MAGKOM
            </div>

            {/* Thin cool icy-blue specular hairline (ZERO yellow bar) */}
            <div
              style={{
                width: underlineW,
                height: 2.5,
                borderRadius: 2,
                background:
                  'linear-gradient(90deg, transparent, #BAE6FD, #38BDF8, #BAE6FD, transparent)',
                boxShadow: '0 0 18px rgba(56, 189, 248, 0.52)',
              }}
            />

            {/* Existing Tagline */}
            <EditorialHeadline
              segments={[
                { text: 'Satu Sistem untuk Seluruh' },
                { text: 'Proses Magang.', accent: 'ice' },
              ]}
              delay={14}
              staggerFrames={4}
              fontSize={44}
              align="center"
            />

            {/* Clean Frosted Deep-Navy Glass Institutional Card (ZERO yellow borders!) */}
            <div
              style={{
                position: 'relative',
                marginTop: 14,
                padding: '26px 48px',
                borderRadius: 24,
                background:
                  'linear-gradient(180deg, rgba(14, 34, 72, 0.82) 0%, rgba(4, 14, 36, 0.92) 100%)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(148, 197, 255, 0.24)',
                boxShadow:
                  '0 28px 64px rgba(0, 0, 0, 0.62), 0 0 42px rgba(37, 99, 235, 0.32)',
                transform: `translate3d(0, ${clampInterpolate(infoSpring, [0, 1], [28, 0])}px, 0) scale(${0.94 + infoSpring * 0.06})`,
                opacity: clampInterpolate(infoSpring, [0, 0.35], [0, 1]),
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              {/* Top specular highlight strip */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '16%',
                  right: '16%',
                  height: 1.5,
                  background:
                    'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.78), transparent)',
                }}
              />

              <ThreeLogoLockup mode="closing" baseDelay={24} gap={36} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span
                  style={{
                    fontFamily: theme.typography.body,
                    fontSize: 22,
                    fontWeight: 700,
                    color: MAGKOM_PALETTE.white,
                  }}
                >
                  Sistem Informasi Manajemen dan Tata Kelola Magang Kominfo
                </span>
                <span
                  style={{
                    fontFamily: theme.typography.mono,
                    fontSize: 16,
                    color: '#7DD3FC',
                    letterSpacing: '0.06em',
                  }}
                >
                  Dinas Komunikasi dan Informatika Kabupaten Sleman
                </span>
              </div>
            </div>
          </div>

          <LightSweepOverlay startFrame={54} durationFrames={30} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
