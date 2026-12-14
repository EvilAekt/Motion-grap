import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { animateSpring, SPRING_SMOOTH, SPRING_SNAPPY } from '../../animations/spring';
import { getStaggerSpring } from '../../animations/stagger';
import { clampInterpolate } from '../../animations/motion-utils';
import { CameraRig } from '../../components/camera/CameraRig';
import { KineticText } from '../../components/typography/KineticText';
import { AnimatedCursor } from '../../components/product/AnimatedCursor';
import {
  FloatingScreen3D,
  LightSweepOverlay,
  VolumetricBackdrop,
} from '../../components/product/CinematicStage3D';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  SpotlightRegion,
} from '../../components/product/SaasOverlays';

const theme = MAGKOM_THEME;

// SCENE 07 — 00:33–00:39 (194f): 3D Rack-Focus Layer Transfer + Panning Overhead Spotlight
export const Scene07TaskMonitoring: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rackPhase = clampInterpolate(frame, [84, 122], [0, 1], theme.animation.ease.inOut);
  const spotlightX = clampInterpolate(frame, [74, 126], [38, 62], theme.animation.ease.inOut);

  const leftX = clampInterpolate(rackPhase, [0, 1], [-50, -350]);
  const leftScale = clampInterpolate(rackPhase, [0, 1], [0.98, 0.8]);
  const leftOpacity = clampInterpolate(rackPhase, [0, 1], [1, 0.4]);
  const leftBlur = clampInterpolate(rackPhase, [0, 1], [0, 2]);

  const rightEnter = animateSpring({ frame, fps, delay: 86, config: SPRING_SMOOTH });
  const rightX = clampInterpolate(rightEnter, [0, 1], [540, 120]);
  const rightScale = clampInterpolate(rightEnter, [0, 1], [0.86, 1.0]);

  const isLogbookFocused = frame >= 100;

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight spotlightX={spotlightX} gridOpacity={0.06} />

          <CameraRig zoomFrom={0.98} zoomTo={1.04} panXFrom={-14} panXTo={18} driftAmplitude={2.2}>
            <AbsoluteFill style={{ padding: '42px 88px', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <KineticText
                    text="05 • PENUGASAN & MONITORING"
                    mode="chars"
                    delay={4}
                    staggerFrames={1}
                    travelY={16}
                    style={{
                      fontFamily: theme.typography.mono,
                      fontSize: 17,
                      letterSpacing: '0.18em',
                      color: '#7DD3FC',
                      fontWeight: 700,
                    }}
                  />
                  <EditorialHeadline
                    segments={[
                      { text: 'Penugasan dan monitoring dalam' },
                      { text: 'satu platform.', accent: 'ice' },
                    ]}
                    delay={10}
                    staggerFrames={4}
                    fontSize={50}
                  />
                </div>

                <FloatingGlassBadge
                  kicker={isLogbookFocused ? 'ROLE • PESERTA MAGANG' : 'ROLE • PEMBIMBING LAPANGAN'}
                  title={isLogbookFocused ? 'Logbook Mingguan Terpantau' : 'Tugas Mandiri & Tim'}
                  subtitle="Review progres & riwayat mingguan"
                  accent={isLogbookFocused ? 'ice' : 'cyan'}
                  delay={14}
                  fromY={20}
                  active
                />
              </div>

              <div
                style={{
                  position: 'relative',
                  height: 730,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Layer 1: Pembimbing Dashboard -> Pembimbing Tugas */}
                <div
                  style={{
                    position: 'absolute',
                    transform: `translate3d(${leftX}px, -14px, 0) scale(${leftScale})`,
                    opacity: leftOpacity,
                    filter: leftBlur > 0.1 ? `blur(${leftBlur}px)` : undefined,
                    zIndex: 4,
                  }}
                >
                  <FloatingScreen3D
                    screenshotSrc="magkom/screens/07-pembimbing-dashboard.png"
                    secondarySrc="magkom/screens/08-pembimbing-tugas.png"
                    alt="Dashboard & Penugasan Pembimbing MAGKOM"
                    url="magkom.slemankab.go.id/pembimbing/dashboard"
                    secondaryUrl="magkom.slemankab.go.id/pembimbing/tugas"
                    swapStartFrame={40}
                    swapDurationFrames={20}
                    width={1250}
                    height={650}
                    delay={4}
                    rotateXFrom={10}
                    rotateXTo={3}
                    rotateYFrom={14}
                    rotateYTo={5 + rackPhase * 10}
                    driftRotateY={1.8}
                    translateXFrom={-150}
                    translateXTo={0}
                    rimColor="cyan"
                    sweepFrameStart={20}
                    headerBadge={
                        <span style={{ fontFamily: theme.typography.mono, fontSize: 12.5, color: '#7DD3FC', fontWeight: 700 }}>
                          ● PEMBIMBING
                        </span>
                }
              />
                      </div>

            {/* Layer 2: Peserta Logbook Mingguan sweeps forward into primary focus */}
                    {frame >= 82 && (
                      <div
                        style={{
                          position: 'absolute',
                          transform: `translate3d(${rightX}px, 18px, 0) scale(${rightScale})`,
                          opacity: clampInterpolate(rightEnter, [0, 0.3], [0, 1]),
                          zIndex: 8,
                        }}
                      >
                        <FloatingScreen3D
                          screenshotSrc="magkom/screens/09-peserta-logbook.png"
                          alt="Logbook Mingguan Peserta MAGKOM"
                          url="magkom.slemankab.go.id/peserta/logbook"
                          width={1260}
                          height={660}
                          delay={84}
                          rotateXFrom={8}
                          rotateXTo={1.5}
                          rotateYFrom={-14}
                          rotateYTo={-3}
                          driftRotateY={2}
                          translateXFrom={180}
                          translateXTo={0}
                          rimColor="cyan"
                          sweepFrameStart={114}
                          headerBadge={
                              <span style={{ fontFamily: theme.typography.mono, fontSize: 12.5, color: '#BAE6FD', fontWeight: 700 }}>
                                ● LOGBOOK MINGGUAN
                              </span>
                  }
                />
                            </div>
            )}
                      </div>
        </AbsoluteFill>
              </CameraRig>
            </AbsoluteFill>
            );
};

// SCENE 08 — 00:39–00:45 (194f): Process Tracking with Frosted Stepper & Pop-Out Badge
export const Scene08ProcessTracking: React.FC = () => {
  const frame = useCurrentFrame();
            const {fps} = useVideoConfig();

            const states = ['Aktif Magang', 'Review Pembimbing', 'Selesai & Surat Terbit'];
            const activeStep = frame < 52 ? 0 : frame < 104 ? 1 : 2;
            const swapFrame = 84;
  const isCompletedView = frame >= swapFrame + 12;

            return (
            <AbsoluteFill>
              <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

                    <CameraRig zoomFrom={0.98} zoomTo={1.05} panXFrom={14} panXTo={-14} driftAmplitude={2.2}>
                      <AbsoluteFill style={{ padding: '42px 88px', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 10 }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <KineticText
                              text="06 • PEMANTAUAN PROGRES"
                              mode="chars"
                              delay={4}
                              staggerFrames={1}
                              travelY={16}
                              style={{
                                fontFamily: theme.typography.mono,
                                fontSize: 17,
                                letterSpacing: '0.18em',
                                color: '#7DD3FC',
                                fontWeight: 700,
                              }}
                            />
                            <EditorialHeadline
                              segments={[
                                { text: 'Setiap proses lebih mudah' },
                                { text: 'dipantau.', accent: 'ice' },
                              ]}
                              delay={10}
                              staggerFrames={4}
                              fontSize={52}
                            />
                          </div>

                            {/* Frosted glass milestone stepper (ZERO yellow borders) */}
                            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                              {states.map((label, idx) => {
                                const p = getStaggerSpring({
                                  frame,
                                  fps,
                                  index: idx,
                                  total: states.length,
                                  stepFrames: 6,
                                  baseDelay: 12,
                                  config: SPRING_SNAPPY,
                                });
                                const isCurrent = idx === activeStep;
                                return (
                                  <div
                                    key={label}
                                    style={{
                                      padding: '10px 17px',
                                      borderRadius: 999,
                                      background: isCurrent
                                        ? 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)'
                                        : 'rgba(12, 28, 62, 0.76)',
                                      backdropFilter: 'blur(10px)',
                                      WebkitBackdropFilter: 'blur(10px)',
                                      color: isCurrent ? MAGKOM_PALETTE.white : '#94A3B8',
                                      border: isCurrent
                                        ? '1px solid rgba(186, 230, 255, 0.55)'
                                        : '1px solid rgba(148, 197, 255, 0.16)',
                                      boxShadow: isCurrent ? '0 0 24px rgba(56, 189, 248, 0.36)' : undefined,
                                      fontFamily: theme.typography.mono,
                                      fontSize: 14,
                                      fontWeight: 700,
                                      transform: `scale(${0.92 + p * 0.08})`,
                                      opacity: clampInterpolate(p, [0, 0.4], [0, 1]),
                                    }}
                                  >
                                    {label}
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', zIndex: 6 }}>
                              {isCompletedView && (
                                <FloatingGlassBadge
                                  kicker="STATUS KELULUSAN"
                                  title="Progres Tuntas • Surat Terbit"
                                  subtitle="Siap diunduh peserta"
                                  accent="ice"
                                  delay={98}
                                  fromX={44}
                                  fromY={20}
                                  active
                                  style={{
                                    position: 'absolute',
                                    right: 14,
                                    top: 160,
                                    width: 270,
                                    zIndex: 22,
                                  }}
                                />
                              )}

                              <FloatingScreen3D
                                screenshotSrc="magkom/screens/09-peserta-logbook.png"
                                secondarySrc="magkom/screens/10-peserta-selesai.png"
                                alt="Pelaporan Logbook & Status Penyelesaian MAGKOM"
                                url="magkom.slemankab.go.id/peserta/logbook"
                                secondaryUrl="magkom.slemankab.go.id/peserta/dashboard"
                                swapStartFrame={swapFrame}
                                swapDurationFrames={24}
                                width={1360}
                                height={690}
                                delay={6}
                                rotateXFrom={9}
                                rotateXTo={1.5}
                                rotateYFrom={-10}
                                rotateYTo={1.5}
                                driftRotateY={-2.5}
                                driftRotateX={-1}
                                translateXFrom={110}
                                translateXTo={0}
                                innerScaleFrom={1.0}
                                innerScaleTo={1.05}
                                innerPanYFrom={0}
                                innerPanYTo={-18}
                                rimColor={isCompletedView ? 'cyan' : 'blue'}
                                sweepFrameStart={24}
                                headerBadge={
                                  <span
                                    style={{
                                      fontFamily: theme.typography.mono,
                                      fontSize: 12.5,
                                      color: '#7DD3FC',
                                      fontWeight: 700,
                                    }}
                                  >
                                    {isCompletedView ? '● SURAT SELESAI TERVERIFIKASI' : '● PROGRES MINGGUAN'}
                                  </span>
                                }
                              >
                                <SpotlightRegion
                                  x={256}
                                  y={210}
                                  width={1114}
                                  height={188}
                                  enterFrame={24}
                                  exitFrame={78}
                                  color="cyan"
                                  label="PROGRES LOGBOOK MINGGU KE-3"
                                />

                                <SpotlightRegion
                                  x={256}
                                  y={322}
                                  width={1114}
                                  height={268}
                                  enterFrame={112}
                                  exitFrame={170}
                                  color="ice"
                                  label="PENYELESAIAN PROGRAM & DOKUMEN RESMI"
                                />
                              </FloatingScreen3D>
                            </div>
                          </AbsoluteFill>
                        </CameraRig>
                      </AbsoluteFill>
                      );
};

// SCENE 09 — 00:45–00:51 (194f): iBanPay Macro Close-Up Click -> NeuraFlow Watermark Pullback
export const Scene09DetailedWorkflow: React.FC = () => {
  const frame = useCurrentFrame();

                      const swapFrame = 100;
                      const clickFrame = 66;
  const isVerified = frame >= clickFrame && frame < swapFrame + 8;
  const isAdminView = frame >= swapFrame + 10;

                      return (
                      <AbsoluteFill>
                        <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.05} />

                          <CameraRig zoomFrom={1.02} zoomTo={1.07} panXFrom={22} panXTo={-20} panYFrom={10} panYTo={-10} driftAmplitude={2}>
                            <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
                              {/* Subtle giant MAGKOM watermark peeking behind dashboard during Beat B pullback */}
                              {frame >= 96 && (
                                <div
                                  style={{
                                    position: 'absolute',
                                    top: 24,
                                    fontFamily: theme.typography.display,
                                    fontSize: 230,
                                    fontWeight: 800,
                                    letterSpacing: '0.06em',
                                    color: 'rgba(148, 197, 255, 0.08)',
                                    opacity: clampInterpolate(frame, [96, 126], [0, 1]),
                                    pointerEvents: 'none',
                                    zIndex: 1,
                                  }}
                                >
                                  MAGKOM
                                </div>
                              )}

                              {/* Large angled macro hero view */}
                              <div style={{ position: 'relative', zIndex: 6 }}>
                                <FloatingScreen3D
                                  screenshotSrc="magkom/screens/12-peserta-selesai-magang.png"
                                  secondarySrc="magkom/screens/04-admin-dashboard.png"
                                  alt="Detail Surat Keterangan Selesai & Dashboard Operasional MAGKOM"
                                  url="magkom.slemankab.go.id/peserta/selesai-magang"
                                  secondaryUrl="magkom.slemankab.go.id/admin/dashboard"
                                  swapStartFrame={swapFrame}
                                  swapDurationFrames={24}
                                  width={1490}
                                  height={790}
                                  delay={4}
                                  rotateXFrom={8}
                                  rotateXTo={3}
                                  rotateYFrom={-10}
                                  rotateYTo={-3}
                                  driftRotateY={5.5}
                                  driftRotateX={-1.5}
                                  translateXFrom={60}
                                  translateXTo={18}
                                  translateYTo={-26}
                                  innerScaleFrom={1.01}
                                  innerScaleTo={1.05}
                                  innerPanXFrom={0}
                                  innerPanXTo={0}
                                  innerPanYFrom={-16}
                                  innerPanYTo={-4}
                                  rimColor="cyan"
                                  sweepFrameStart={20}
                                  headerBadge={
                                    <span
                                      style={{
                                        fontFamily: theme.typography.mono,
                                        fontSize: 13,
                                        color: '#7DD3FC',
                                        fontWeight: 700,
                                      }}
                                    >
                                      {isAdminView ? '● DASHBOARD OPERASIONAL' : '● SURAT RESMI TERBIT'}
                                    </span>
                                  }
                                >
                                  <SpotlightRegion
                                    x={888}
                                    y={614}
                                    width={544}
                                    height={84}
                                    enterFrame={22}
                                    exitFrame={92}
                                    color="cyan"
                                    label="UNDUH SURAT SELESAI (PDF)"
                                  />
                                </FloatingScreen3D>

                                {frame >= 22 && frame <= 94 && (
                                  <AnimatedCursor
                                    waypoints={[
                                      { frame: 24, x: 760, y: 420 },
                                      { frame: 58, x: 1175, y: 696 },
                                      { frame: 88, x: 1175, y: 696 },
                                    ]}
                                    clickFrame={clickFrame}
                                    accentColor={MAGKOM_PALETTE.electricCyan}
                                  />
                                )}
                              </div>

                              {/* Floating frosted glass callout anchored safely inside zoomed CameraRig bounds (ZERO yellow border) */}
                              <div
                                style={{
                                  position: 'absolute',
                                  left: 118,
                                  bottom: 68,
                                  zIndex: 24,
                                  maxWidth: 640,
                                }}
                              >
                                <FloatingGlassBadge
                                  kicker={isAdminView ? '07 • KENDALI OPERASIONAL' : '07 • OUTPUT RESMI TERVERIFIKASI'}
                                  title={
                                    isAdminView
                                      ? 'Alur Penuh Terkendali dari Pendaftaran hingga Kelulusan'
                                      : isVerified
                                        ? '✓ Surat Keterangan Selesai Siap Diunduh (PDF)'
                                        : 'Validasi Akhir & Penerbitan Dokumen Kedinasan'
                                  }
                                  subtitle={
                                    isAdminView
                                      ? 'Admin, Pembimbing & Peserta sinkron dalam satu sistem'
                                      : 'Diterbitkan & diverifikasi resmi oleh Diskominfo Sleman'
                                  }
                                  accent={isAdminView ? 'cyan' : 'ice'}
                                  delay={10}
                                  fromX={-36}
                                  fromY={24}
                                  active
                                  style={{ padding: '18px 24px' }}
                                />
                              </div>

                              <LightSweepOverlay startFrame={96} durationFrames={28} />
                            </AbsoluteFill>
                          </CameraRig>
                      </AbsoluteFill>
                      );
};
