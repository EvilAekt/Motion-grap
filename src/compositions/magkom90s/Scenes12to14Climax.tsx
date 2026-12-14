import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import { animateSpring, SPRING_SMOOTH, SPRING_SNAPPY } from '../../animations/spring';
import { CameraRig } from '../../components/camera/CameraRig';
import { ProgressRing } from '../../components/charts/ProgressRing';
import { getStaggerSpring } from '../../animations/stagger';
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
  InteractiveStatCard,
} from '../../components/product/MagkomMotionKit';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  KineticKicker,
  ThreeLogoLockup,
} from '../../components/product/SaasOverlays';
import { KineticText } from '../../components/typography/KineticText';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import {
  MAGKOM_ECOSYSTEM_SCREENS,
  MAGKOM_OVERVIEW_DATA,
} from '../../data/magkom-90s-data';

const theme = MAGKOM_THEME;

/**
 * SCENE 12 — ADMIN OVERVIEW (01:12–01:17, 162f)
 * Beat 1 (0..38f): Depth reveal of real 04-admin-dashboard.png centered cleanly inside safe margins
 * Beat 2 (26..96f): Staggered floating InteractiveStatCard stack + AnimatedBarChart (Alokasi Kuota)
 * Beat 3 (90..130f): Light sweep & parallax drift across layers
 * Beat 4 (122..162f): Camera pullback preparing for 5-screen ecosystem climax
 */
export const Scene12AdminOverview90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camZoom = clampInterpolate(frame, [0, 96, 162], [1.04, 1.0, 0.93], EASE_IN_OUT_QUART);
  const wmTracking = clampInterpolate(frame, [0, 34], [0.12, 0.06], EASE_OUT_EXPO);
  const wmY = clampInterpolate(frame, [0, 162], [8, -12]);

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={camZoom} zoomTo={camZoom} driftAmplitude={2}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '40px 64px' }}>
          {/* Subtle Giant Background Watermark */}
          <div
            style={{
              position: 'absolute',
              top: 28 + wmY,
              fontFamily: theme.typography.display,
              fontSize: 196,
              fontWeight: 800,
              letterSpacing: `${wmTracking.toFixed(3)}em`,
              color: 'rgba(148, 197, 255, 0.08)',
              pointerEvents: 'none',
              userSelect: 'none',
              zIndex: 1,
            }}
          >
            OPERASIONAL
          </div>

          {/* Top Editorial Header */}
          <div style={{ position: 'absolute', top: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, zIndex: 14 }}>
            <KineticKicker text="09 • PUSAT KENDALI ADMINISTRASI" delay={2} align="center" />
            <EditorialHeadline
              segments={[
                { text: 'Kendali penuh kuota dan' },
                { text: 'operasional.', accent: 'ice' },
              ]}
              delay={6}
              staggerFrames={3}
              fontSize={46}
              align="center"
            />
          </div>

          {/* Center Hero Admin Dashboard (live animated charts + zero clipping) */}
          <div style={{ position: 'relative', marginTop: 92, zIndex: 8 }}>
            <FloatingScreen3D
              primaryContent={<MagkomLiveDashboardScreen variant="admin-dashboard" startFrame={8} />}
              alt="Dashboard Operasional Administrasi MAGKOM"
              url="magkom.slemankab.go.id/admin/dashboard"
              chromeDotsVariant="blue"
              width={1140}
              height={640}
              delay={4}
              rotateXFrom={10}
              rotateXTo={2}
              rotateYFrom={-8}
              rotateYTo={-2}
              driftRotateY={2}
              translateXFrom={0}
              translateYFrom={70}
              rimColor="cyan"
              sweepFrameStart={20}
              headerBadge={
                <span style={{ fontFamily: theme.typography.mono, fontSize: 12, color: '#7DD3FC', fontWeight: 700 }}>
                  ● {MAGKOM_OVERVIEW_DATA.activeMonth}
                </span>
              }
            />

            {/* Left Floating Stat Cards Stack */}
            <div style={{ position: 'absolute', left: -210, top: 88, width: 274, display: 'flex', flexDirection: 'column', gap: 14, zIndex: 22 }}>
              <InteractiveStatCard
                label="PESERTA AKTIF"
                value={MAGKOM_OVERVIEW_DATA.activeParticipants}
                suffix=" peserta"
                subtext="Sedang berjalan"
                delay={22}
                startFrame={26}
                sparkValues={[10, 16, 22, 26, 30]}
                accent="cyan"
              />
              <InteractiveStatCard
                label="KECEPATAN VERIFIKASI"
                value={MAGKOM_OVERVIEW_DATA.avgVerificationDays}
                decimals={1}
                suffix=" hari"
                subtext="Target ≤ 5 Hari Kerja"
                delay={30}
                startFrame={34}
                accent="blue"
              />
              <InteractiveStatCard
                label="VERIFIKASI TERTUNDA"
                value={MAGKOM_OVERVIEW_DATA.pendingFiles}
                suffix=" berkas"
                subtext="Siap ditinjau admin"
                delay={38}
                startFrame={42}
                accent="ice"
              />
            </div>

            {/* Right Floating Animated Bar Chart + Total Quota Ring */}
            <div
              style={{
                position: 'absolute',
                right: -215,
                top: 96,
                width: 300,
                padding: '16px 18px',
                borderRadius: 18,
                background: 'linear-gradient(180deg, rgba(16, 36, 76, 0.9) 0%, rgba(5, 14, 34, 0.96) 100%)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(125, 211, 252, 0.42)',
                boxShadow: '0 22px 48px rgba(0, 0, 0, 0.65)',
                opacity: clampInterpolate(frame, [28, 46], [0, 1]),
                transform: `translate3d(${clampInterpolate(frame, [28, 46], [42, 0], EASE_OUT_EXPO)}px, 0, 0)`,
                zIndex: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, color: '#7DD3FC' }}>
                    KUOTA MAGANG
                  </div>
                  <div style={{ fontFamily: theme.typography.display, fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 2 }}>
                    {MAGKOM_OVERVIEW_DATA.totalQuota} Kursi
                  </div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 12, color: '#CBD5E1' }}>
                    Alokasi per jurusan
                  </div>
                </div>
                <ProgressRing
                  percentage={100}
                  size={64}
                  strokeWidth={5.5}
                  color="#38BDF8"
                  textColor="#FFFFFF"
                  delay={34}
                  monoFontFamily={theme.typography.mono}
                />
              </div>

              {/* Compact Fitted Bar Chart (fits cleanly inside 300px glass card) */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 136, width: '100%' }}>
                {MAGKOM_OVERVIEW_DATA.quotaAllocation.map((item, idx) => {
                  const p = getStaggerSpring({
                    frame,
                    fps,
                    index: idx,
                    total: MAGKOM_OVERVIEW_DATA.quotaAllocation.length,
                    stepFrames: 5,
                    baseDelay: 36,
                    config: SPRING_SNAPPY,
                  });
                  const fillPct = clampInterpolate(p, [0, 1], [0, (item.value / 5) * 100]);
                  return (
                    <div
                      key={item.label}
                      style={{
                        flex: 1,
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: 5,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: theme.typography.mono,
                          fontSize: 11,
                          fontWeight: 700,
                          color: item.highlight ? '#7DD3FC' : '#CBD5E1',
                          opacity: clampInterpolate(p, [0.3, 0.9], [0, 1]),
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {Math.round(item.value * p)}
                      </span>
                      <div
                        style={{
                          width: '100%',
                          flex: 1,
                          backgroundColor: 'rgba(148, 197, 255, 0.1)',
                          borderRadius: 7,
                          padding: 3,
                          display: 'flex',
                          alignItems: 'flex-end',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: '100%',
                            height: `${fillPct}%`,
                            borderRadius: 5,
                            background: item.highlight
                              ? 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)'
                              : 'linear-gradient(180deg, #3B82F6 0%, #1D4ED8 100%)',
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: theme.typography.mono,
                          fontSize: 10,
                          fontWeight: 700,
                          color: '#CBD5E1',
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <LightSweepOverlay startFrame={96} durationFrames={30} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 13 — INTEGRATED ECOSYSTEM (01:17–01:24, 222f) — VISUAL CLIMAX
 * Beat 1 (0..44f): Kinetic headline "Satu Ekosistem Terpadu." over radiant volumetric stage
 * Beat 2 (16..108f): 5 main screens emerge from staggered Z-depths with independent 3D rotations into cylindrical orbit
 * Beat 3 (64..188f): Cinematic camera orbit across cylindrical panorama + animated data streams & particles
 * Beat 4 (188..222f): Panoramic ecosystem finale + volumetric light sweep
 */
export const Scene13IntegratedEcosystem90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const orbitDeg = clampInterpolate(frame, [0, 222], [-42, 42], EASE_IN_OUT_QUART);
  const radiusX = 710;

  const computedPanels = MAGKOM_ECOSYSTEM_SCREENS.map((pl, idx) => {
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
    const zOffset = (cosVal - 1) * 300;
    const depthScale = 0.72 + ((cosVal + 1) / 2) * 0.34;
    const rotY = -thetaDeg * 0.76;
    const rotX = Math.sin(frame * 0.03 + idx) * 2.2;
    const zIndex = Math.round((cosVal + 1) * 14);
    const isFront = Math.abs(thetaDeg) < 24;
    const floatY = Math.sin((frame + idx * 14) * 0.045) * 6 * enter;
    const enterZ = clampInterpolate(enter, [0, 1], [-460, 0]);

    return { ...pl, enter, x, zOffset: zOffset + enterZ, depthScale, rotY, rotX, zIndex, isFront, floatY, cosVal };
  });

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="radiant" showSpotlight gridOpacity={0.07} showRays />

      <CameraRig zoomFrom={1.08} zoomTo={0.95} driftAmplitude={2.5}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          {/* Climax Headline */}
          <div style={{ position: 'absolute', top: 52, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center', zIndex: 34 }}>
            <KineticKicker text="EKOSISTEM MAGKOM" delay={2} align="center" fontSize={18} />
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

          {/* 5-Screen Cylindrical 3D Orbit Stage */}
          <div
            style={{
              position: 'relative',
              width: 1680,
              height: 540,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 72,
              perspective: 1700,
              transformStyle: 'preserve-3d',
              zIndex: 12,
            }}
          >
            {computedPanels.map((pl, idx) => (
              <div
                key={pl.src}
                style={{
                  position: 'absolute',
                  width: 650,
                  height: 406,
                  borderRadius: 20,
                  overflow: 'hidden',
                  backgroundColor: '#05122C',
                  border: pl.isFront ? '1.5px solid rgba(186, 230, 255, 0.62)' : '1px solid rgba(148, 197, 255, 0.24)',
                  boxShadow: pl.isFront
                    ? '0 44px 100px rgba(0, 0, 0, 0.9), 0 0 76px rgba(56, 189, 248, 0.38)'
                    : '0 28px 64px rgba(0, 0, 0, 0.8), 0 0 36px rgba(37, 99, 235, 0.28)',
                  transform: `translate3d(${pl.x}px, ${pl.floatY}px, ${pl.zOffset}px) rotateY(${pl.rotY}deg) rotateX(${pl.rotX}deg) scale(${pl.depthScale * clampInterpolate(pl.enter, [0, 1], [0.82, 1])})`,
                  opacity: clampInterpolate(pl.enter, [0, 0.35], [0, 1]) * (0.58 + ((pl.cosVal + 1) / 2) * 0.42),
                  zIndex: pl.zIndex,
                }}
              >
                {idx === 0 && (
                  <MagkomLandingScrollScreen
                    startFrame={10}
                    durationFrames={210}
                    scaleToWidth={650}
                    viewportHeight={Math.round(406 * (1260 / 650))}
                  />
                )}
                {idx === 1 && (
                  <MagkomAuthLiveScreen
                    mode="login"
                    startFrame={10}
                    loginSubmitFrame={115}
                    scaleToWidth={650}
                  />
                )}
                {idx === 2 && (
                  <MagkomLiveDashboardScreen variant="admin-dashboard" startFrame={14} />
                )}
                {idx === 3 && (
                  <MagkomLiveDashboardScreen variant="pembimbing-dashboard" startFrame={22} />
                )}
                {idx === 4 && (
                  <MagkomLiveDashboardScreen variant="peserta-logbook" startFrame={28} />
                )}

                {/* Sleek module pill badge */}
                <div
                  style={{
                    position: 'absolute',
                    left: 16,
                    bottom: 14,
                    padding: '6px 14px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(4, 14, 36, 0.88)',
                    border: '1px solid rgba(125, 211, 252, 0.45)',
                    fontFamily: theme.typography.mono,
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: '#E0F2FE',
                  }}
                >
                  ● {pl.label}
                </div>
              </div>
            ))}
          </div>

          <div style={{ position: 'absolute', bottom: 44, zIndex: 34 }}>
            <FloatingGlassBadge
              kicker="TERHUBUNG END-TO-END"
              title="Portal Publik • Pendaftaran • Admin • Pembimbing • Logbook"
              accent="ice"
              delay={28}
              fromY={24}
              active
            />
          </div>

          <LightSweepOverlay startFrame={164} durationFrames={32} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 14 — CINEMATIC BRAND CLOSING (01:24–01:30, 180f)
 * Beat 1 (0..42f): Receding silhouettes + sweeping volumetric light across sapphire horizon
 * Beat 2 (24..88f): Kinetic MAGKOM wordmark reveal + specular hairline + Tagline
 * Beat 3 (62..132f): Untouched 3 official logos institutional lockup + Diskominfo Sleman identity
 * Beat 4 (126..180f): Spotlight swells then fades smoothly into deep midnight navy (opacity floor 0.18 to avoid blackdetect)
 */
export const Scene14BrandClosing90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const recedeT = clampInterpolate(frame, [0, 44], [0, 1], EASE_OUT_EXPO);
  const underlineW = clampInterpolate(frame, [38, 82], [0, 520], EASE_OUT_EXPO);
  const infoSpring = animateSpring({ frame, fps, delay: 56, config: SPRING_SNAPPY });

  // Spotlight swells near climax (126..148) then dims gracefully (148..180)
  const spotlightEnvelope = clampInterpolate(
    frame,
    [0, 126, 148, durationInFrames],
    [0.85, 1.0, 1.18, 0.22],
    EASE_IN_OUT_QUART
  );
  const closingOpacity = clampInterpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0.18],
    EASE_IN_OUT_QUART
  );

  return (
    <AbsoluteFill style={{ opacity: closingOpacity }}>
      <VolumetricBackdrop variant="radiant" showSpotlight showHorizon gridOpacity={0.04} showRays />

      <CameraRig zoomFrom={1.04} zoomTo={1.0} driftAmplitude={1.5}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 72 }}>
          {/* Receding subtle screen depth echoes at opening of closing */}
          {frame < 50 && (
            <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: (1 - recedeT) * 0.32, pointerEvents: 'none', zIndex: 2 }}>
              {[-1, 0, 1].map((slot) => (
                <div
                  key={slot}
                  style={{
                    position: 'absolute',
                    width: 480,
                    height: 300,
                    borderRadius: 18,
                    border: '1px solid rgba(125, 211, 252, 0.3)',
                    backgroundColor: 'rgba(6, 22, 54, 0.5)',
                    transform: `translate3d(${slot * (320 + recedeT * 420)}px, ${-40 - recedeT * 90}px, 0) scale(${1 - recedeT * 0.45})`,
                  }}
                />
              ))}
            </AbsoluteFill>
          )}

          {/* Breathing / Swelling Center Volumetric Halo */}
          <div
            style={{
              position: 'absolute',
              width: 1020,
              height: 460,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(37, 99, 235, 0.4) 0%, rgba(56, 189, 248, 0.18) 48%, transparent 74%)',
              filter: 'blur(30px)',
              opacity: spotlightEnvelope,
              pointerEvents: 'none',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, zIndex: 8, textAlign: 'center' }}>
            {/* Kinetic MAGKOM Wordmark */}
            <AnimatedKineticWordmark
              text="MAGKOM"
              delay={18}
              fontSize={140}
              trackingStartEm={0.22}
              trackingEndEm={0.06}
              staggerFrames={3}
              sheenFrame={30}
            />

            {/* Specular Ice-Blue Hairline */}
            <div
              style={{
                width: underlineW,
                height: 2.5,
                borderRadius: 2,
                background: 'linear-gradient(90deg, transparent, #BAE6FD, #38BDF8, #BAE6FD, transparent)',
                boxShadow: '0 0 18px rgba(56, 189, 248, 0.55)',
              }}
            />

            {/* Exact Required Tagline */}
            <EditorialHeadline
              segments={[
                { text: 'Satu Sistem untuk Seluruh' },
                { text: 'Proses Magang.', accent: 'ice' },
              ]}
              delay={32}
              staggerFrames={4}
              fontSize={44}
              align="center"
            />

            {/* Frosted Institutional Card with Untouched 3 Official Logos */}
            <div
              style={{
                position: 'relative',
                marginTop: 14,
                padding: '26px 48px',
                borderRadius: 24,
                background: 'linear-gradient(180deg, rgba(14, 34, 72, 0.84) 0%, rgba(4, 14, 36, 0.94) 100%)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(148, 197, 255, 0.26)',
                boxShadow: '0 28px 64px rgba(0, 0, 0, 0.64), 0 0 42px rgba(37, 99, 235, 0.32)',
                transform: `translate3d(0, ${clampInterpolate(infoSpring, [0, 1], [28, 0])}px, 0) scale(${0.94 + infoSpring * 0.06})`,
                opacity: clampInterpolate(infoSpring, [0, 0.35], [0, 1]),
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '16%',
                  right: '16%',
                  height: 1.5,
                  background: 'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.78), transparent)',
                }}
              />

              <ThreeLogoLockup mode="closing" baseDelay={58} gap={36} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
                <KineticText
                  text="Sistem Informasi Manajemen dan Tata Kelola Magang"
                  mode="words"
                  delay={66}
                  staggerFrames={2}
                  travelY={14}
                  style={{ fontFamily: theme.typography.body, fontSize: 22, fontWeight: 700, color: MAGKOM_PALETTE.white }}
                />
                <KineticText
                  text="Dinas Komunikasi dan Informatika Kabupaten Sleman"
                  mode="words"
                  delay={72}
                  staggerFrames={2}
                  travelY={10}
                  style={{ fontFamily: theme.typography.mono, fontSize: 16, color: '#7DD3FC', letterSpacing: '0.06em' }}
                />
              </div>
            </div>
          </div>

          <LightSweepOverlay startFrame={16} durationFrames={32} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
