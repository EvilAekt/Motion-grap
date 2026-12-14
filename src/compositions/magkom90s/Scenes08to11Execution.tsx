import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import { animateSpring, SPRING_OVERSHOOT, SPRING_SNAPPY } from '../../animations/spring';
import { getStaggerSpring } from '../../animations/stagger';
import { CameraRig } from '../../components/camera/CameraRig';
import { ProgressRing } from '../../components/charts/ProgressRing';
import { AnimatedCursor } from '../../components/product/AnimatedCursor';
import {
  FloatingScreen3D,
  LightSweepOverlay,
  VolumetricBackdrop,
} from '../../components/product/CinematicStage3D';
import { MagkomLiveDashboardScreen } from '../../components/product/MagkomLiveDashboardScreen';
import {
  AnimatedLineChart,
  FloatingPdfDocument3D,
  GlowingDataPathway,
  KineticTextSwap,
} from '../../components/product/MagkomMotionKit';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  KineticKicker,
  SpotlightRegion,
} from '../../components/product/SaasOverlays';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import {
  MAGKOM_COMPLETION_DATA,
  MAGKOM_LOGBOOK_DATA,
  MAGKOM_TASK_DATA,
} from '../../data/magkom-90s-data';

const theme = MAGKOM_THEME;

const cubicPoint = (t: number, p0: number, p1: number, p2: number, p3: number): number => {
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
};

/**
 * SCENE 08 — TASK ASSIGNMENT (00:47–00:53, 192f)
 * Beat 1 (0..44f): Left floating 3D Pembimbing monitor enters
 * Beat 2 (42..114f): Task card detaches & flies along glowing data pathway while camera tracks it
 * Beat 3 (80..158f): Right floating 3D Peserta monitor enters; task lands with animated confirmation
 * Beat 4 (158..192f): Camera pushes toward Peserta monitor into zoom-through transition
 */
export const Scene08TaskAssignment90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flight progress of Task Card from left monitor (x=470, y=540) to right monitor (x=1450, y=510)
  const flightT = clampInterpolate(frame, [52, 114], [0, 1], EASE_IN_OUT_QUART);
  const taskEnter = animateSpring({ frame, fps, delay: 42, config: SPRING_SNAPPY });
  const taskX = cubicPoint(flightT, 480, 760, 1160, 1420);
  const taskY = cubicPoint(flightT, 510, 210, 210, 495);
  const taskScale = clampInterpolate(flightT, [0, 0.5, 1], [0.9, 1.06, 0.88]) * clampInterpolate(taskEnter, [0, 1], [0.7, 1]);
  const taskOpacity =
    clampInterpolate(taskEnter, [0, 0.3], [0, 1]) *
    clampInterpolate(frame, [116, 130], [1, 0]);

  const isConfirmed = frame >= 112;
  const confirmEnter = animateSpring({ frame, fps, delay: 112, config: SPRING_OVERSHOOT });

  // Camera tracks horizontally with the flying card, then pushes in toward right screen
  const camPanX = clampInterpolate(frame, [16, 120, 192], [38, -28, -42], EASE_IN_OUT_QUART);
  const camZoom = clampInterpolate(frame, [0, 120, 192], [0.97, 1.01, 1.06], EASE_IN_OUT_QUART);

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={camZoom} zoomTo={camZoom} panXFrom={camPanX} panXTo={camPanX} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '38px 72px', justifyContent: 'space-between' }}>
          {/* Top Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <KineticKicker text="05 • PENUGASAN PEMBIMBING & PESERTA" delay={4} />
              <EditorialHeadline
                segments={[
                  { text: 'Penugasan mengalir real-time ke' },
                  { text: 'peserta.', accent: 'ice' },
                ]}
                delay={10}
                staggerFrames={4}
                fontSize={48}
              />
            </div>

            <FloatingGlassBadge
              kicker={
                <KineticTextSwap
                  items={[
                    { text: 'PEMBIMBING LAPANGAN', startFrame: 0 },
                    { text: 'KONFIRMASI PESERTA', startFrame: 112 },
                  ]}
                  style={{ minWidth: 190 }}
                />
              }
              title={
                <KineticTextSwap
                  items={[
                    { text: MAGKOM_TASK_DATA.mentorName, startFrame: 0 },
                    { text: 'Tugas Diterima', startFrame: 112 },
                  ]}
                  style={{ minWidth: 210 }}
                />
              }
              subtitle={
                <KineticTextSwap
                  items={[
                    { text: `${MAGKOM_TASK_DATA.menteeActive}/${MAGKOM_TASK_DATA.menteeCap} Mentee Aktif`, startFrame: 0 },
                    { text: `${MAGKOM_TASK_DATA.featuredStudent} • ${MAGKOM_TASK_DATA.featuredTeam}`, startFrame: 112 },
                  ]}
                  style={{ minWidth: 260 }}
                />
              }
              accent={isConfirmed ? 'ice' : 'cyan'}
              delay={12}
              fromY={18}
              active
            />
          </div>

          {/* Dual 3D Monitors + Glowing Data Pathway + Flying Task Card */}
          <div style={{ position: 'relative', height: 730, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Glowing Data Pathway SVG bridge between monitors */}
            <svg
              width={1920}
              height={730}
              viewBox="0 0 1920 730"
              style={{ position: 'absolute', left: -72, top: 0, pointerEvents: 'none', zIndex: 10 }}
            >
              <GlowingDataPathway
                x1={520}
                y1={390}
                cx1={780}
                cy1={175}
                cx2={1140}
                cy2={175}
                x2={1400}
                y2={370}
                startFrame={42}
                drawDuration={42}
                color="#38BDF8"
                strokeWidth={3}
              />
            </svg>

            {/* Left 3D Pembimbing Monitor */}
            <div style={{ position: 'absolute', left: 10, top: 108, zIndex: 6 }}>
              <FloatingScreen3D
                primaryContent={<MagkomLiveDashboardScreen variant="pembimbing-dashboard" startFrame={6} />}
                secondaryContent={<MagkomLiveDashboardScreen variant="pembimbing-tugas" startFrame={26} />}
                alt="Dashboard & Penugasan Pembimbing MAGKOM"
                url="magkom.slemankab.go.id/pembimbing/dashboard"
                secondaryUrl="magkom.slemankab.go.id/pembimbing/tugas"
                swapStartFrame={24}
                swapDurationFrames={18}
                chromeDotsVariant="blue"
                width={850}
                height={515}
                delay={4}
                rotateXFrom={10}
                rotateXTo={3}
                rotateYFrom={18}
                rotateYTo={11}
                driftRotateY={1.5}
                translateXFrom={-120}
                translateXTo={0}
                rimColor="cyan"
                sweepFrameStart={18}
                headerBadge={
                  <span style={{ fontFamily: theme.typography.mono, fontSize: 11.5, color: '#7DD3FC', fontWeight: 700 }}>
                    ● PEMBIMBING ({MAGKOM_TASK_DATA.totalTasks} TUGAS)
                  </span>
                }
              />
            </div>

            {/* Right 3D Peserta Monitor */}
            {frame >= 56 && (
              <div style={{ position: 'absolute', right: 10, top: 108, zIndex: 8 }}>
                <FloatingScreen3D
                  primaryContent={<MagkomLiveDashboardScreen variant="peserta-logbook" startFrame={58} />}
                  alt="Monitor Peserta MAGKOM"
                  url="magkom.slemankab.go.id/peserta/tugas"
                  chromeDotsVariant="blue"
                  width={850}
                  height={515}
                  delay={58}
                  rotateXFrom={10}
                  rotateXTo={2.5}
                  rotateYFrom={-18}
                  rotateYTo={-10}
                  driftRotateY={-1.5}
                  translateXFrom={140}
                  translateXTo={0}
                  rimColor="cyan"
                  sweepFrameStart={96}
                  headerBadge={
                    <KineticTextSwap
                      items={[
                        { text: '● MONITOR PESERTA', startFrame: 0, color: '#BAE6FD' },
                        { text: '✓ TUGAS DITERIMA', startFrame: 112, color: '#7DD3FC' },
                      ]}
                      style={{ fontFamily: theme.typography.mono, fontSize: 11.5, fontWeight: 700, minWidth: 156 }}
                    />
                  }
                />
              </div>
            )}

            {/* Flying Detached Task Card */}
            {frame >= 42 && frame <= 134 && (
              <div
                style={{
                  position: 'absolute',
                  left: taskX - 72,
                  top: taskY - 170,
                  width: 310,
                  padding: '16px 20px',
                  borderRadius: 16,
                  background: 'linear-gradient(180deg, rgba(22, 54, 112, 0.94) 0%, rgba(7, 20, 48, 0.98) 100%)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  border: '1.5px solid rgba(125, 211, 252, 0.72)',
                  boxShadow: '0 26px 56px rgba(0, 0, 0, 0.72), 0 0 38px rgba(56, 189, 248, 0.45)',
                  transform: `translate(-50%, -50%) scale(${taskScale}) rotate(${clampInterpolate(flightT, [0, 0.5, 1], [-4, 2, 0])}deg)`,
                  opacity: taskOpacity,
                  zIndex: 20,
                }}
              >
                <div style={{ fontFamily: theme.typography.mono, fontSize: 10.5, fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.1em' }}>
                  + TUGAS BARU • APTIKA
                </div>
                <div style={{ fontFamily: theme.typography.display, fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>
                  {MAGKOM_TASK_DATA.featuredTeam}
                </div>
                <div style={{ fontFamily: theme.typography.body, fontSize: 12.5, color: '#CBD5E1', marginTop: 3 }}>
                  {MAGKOM_TASK_DATA.assignedTasks} Ditugaskan • {MAGKOM_TASK_DATA.completedTasks} Selesai
                </div>
              </div>
            )}

            {/* Animated Confirmation Toast on Peserta Monitor (100% MAGKOM Blue/Cyan) */}
            {isConfirmed && (
              <div
                style={{
                  position: 'absolute',
                  right: 48,
                  bottom: 64,
                  padding: '13px 20px',
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, rgba(1, 52, 124, 0.94), rgba(6, 27, 63, 0.98))',
                  border: '1.5px solid rgba(56, 189, 248, 0.72)',
                  boxShadow: '0 20px 44px rgba(0, 0, 0, 0.65), 0 0 30px rgba(56, 189, 248, 0.35)',
                  transform: `scale(${0.86 + confirmEnter * 0.14})`,
                  opacity: clampInterpolate(confirmEnter, [0, 0.35], [0, 1]),
                  zIndex: 24,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #38BDF8)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                  ✓
                </span>
                <div>
                  <div style={{ fontFamily: theme.typography.display, fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
                    Tugas Diterima Peserta
                  </div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 12.5, color: '#BAE6FD' }}>
                    {MAGKOM_TASK_DATA.featuredStudent} • Sinkron ke Logbook Mingguan
                  </div>
                </div>
              </div>
            )}
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 09 — DIGITAL LOGBOOK (00:53–01:00, 222f)
 * Beat 1 (0..44f): Real 09-peserta-logbook.png enters center-stage with cinematic push-in
 * Beat 2 (38..118f): Sequential weekly activity cards + ProgressRing (15%) + AnimatedLineChart
 * Beat 3 (110..186f): Spotlight on Minggu ke-3 + foreground Review Pembimbing card
 * Beat 4 (186..222f): Push-in + light sweep into radial wipe transition
 */
export const Scene09DigitalLogbook90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const weeklyItems = [
    { week: 'Minggu ke-1', status: '✓ Terkirim', note: MAGKOM_LOGBOOK_DATA.week1Note, highlight: false },
    { week: 'Minggu ke-2', status: '✓ Terisi', note: 'Dokumentasi modul layanan publik', highlight: false },
    { week: 'Minggu ke-3', status: '● Berjalan', note: 'Pengembangan & pelaporan aktif', highlight: true },
  ];

  const reviewEnter = animateSpring({ frame, fps, delay: 108, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={0.98} zoomTo={1.06} panXFrom={10} panXTo={-10} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '38px 80px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 6, zIndex: 12 }}>
            <KineticKicker text="06 • LOGBOOK MINGGUAN DIGITAL" delay={4} align="center" />
            <EditorialHeadline
              segments={[
                { text: 'Pelaporan progres mingguan lebih' },
                { text: 'rapi & terukur.', accent: 'ice' },
              ]}
              delay={10}
              staggerFrames={4}
              fontSize={48}
              align="center"
            />
          </div>

          {/* Center Hero Logbook + Flanking 2.5D Analytics & Review Panels */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 6 }}>
            {/* Left Floating Weekly Cards Stack */}
            <div style={{ position: 'absolute', left: -210, top: 82, width: 288, display: 'flex', flexDirection: 'column', gap: 10, zIndex: 22 }}>
              {weeklyItems.map((w, idx) => {
                const p = getStaggerSpring({
                  frame,
                  fps,
                  index: idx,
                  total: weeklyItems.length,
                  stepFrames: 10,
                  baseDelay: 32,
                  config: SPRING_SNAPPY,
                });
                const isActive = w.highlight && frame >= 92;
                return (
                  <div
                    key={w.week}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 14,
                      background: isActive
                        ? 'linear-gradient(180deg, rgba(22, 54, 112, 0.92) 0%, rgba(7, 20, 48, 0.96) 100%)'
                        : 'linear-gradient(180deg, rgba(14, 30, 64, 0.84) 0%, rgba(6, 15, 36, 0.92) 100%)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      border: isActive ? '1.5px solid rgba(125, 211, 252, 0.65)' : '1px solid rgba(148, 197, 255, 0.22)',
                      boxShadow: isActive ? '0 18px 40px rgba(0, 0, 0, 0.62), 0 0 28px rgba(56, 189, 248, 0.28)' : '0 14px 32px rgba(0, 0, 0, 0.45)',
                      transform: `translate3d(${clampInterpolate(p, [0, 1], [-48, 0])}px, 0, 0)`,
                      opacity: clampInterpolate(p, [0, 0.35], [0, 1]),
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: theme.typography.display, fontSize: 15.5, fontWeight: 700, color: '#FFFFFF' }}>{w.week}</span>
                      <span style={{ fontFamily: theme.typography.mono, fontSize: 10.5, fontWeight: 700, color: isActive ? '#38BDF8' : '#BAE6FD' }}>{w.status}</span>
                    </div>
                    <div style={{ fontFamily: theme.typography.body, fontSize: 12, color: '#CBD5E1', marginTop: 3 }}>{w.note}</div>
                  </div>
                );
              })}
            </div>

            {/* Right Floating ProgressRing + Activity Line Chart */}
            <div
              style={{
                position: 'absolute',
                right: -210,
                top: 70,
                width: 284,
                padding: '16px 18px',
                borderRadius: 18,
                background: 'linear-gradient(180deg, rgba(16, 36, 76, 0.9) 0%, rgba(5, 14, 34, 0.95) 100%)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(125, 211, 252, 0.42)',
                boxShadow: '0 22px 48px rgba(0, 0, 0, 0.65)',
                opacity: clampInterpolate(frame, [42, 60], [0, 1]),
                transform: `translate3d(${clampInterpolate(frame, [42, 60], [44, 0], EASE_OUT_EXPO)}px, 0, 0)`,
                zIndex: 22,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div style={{ width: '100%', fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.08em' }}>
                PROGRES LOGBOOK
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%' }}>
                <ProgressRing
                  percentage={MAGKOM_LOGBOOK_DATA.progressPct}
                  size={74}
                  strokeWidth={6}
                  color="#38BDF8"
                  textColor="#FFFFFF"
                  delay={48}
                  monoFontFamily={theme.typography.mono}
                />
                <div>
                  <div style={{ fontFamily: theme.typography.display, fontSize: 18, fontWeight: 800, color: '#FFFFFF' }}>
                    {MAGKOM_LOGBOOK_DATA.filledWeeks} / {MAGKOM_LOGBOOK_DATA.totalWeeks} Minggu
                  </div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 12, color: '#CBD5E1', marginTop: 2 }}>
                    Aktif: {MAGKOM_LOGBOOK_DATA.currentWeek}
                  </div>
                </div>
              </div>
              <AnimatedLineChart points={MAGKOM_LOGBOOK_DATA.weeklyTrend} startFrame={58} width={250} height={88} />
            </div>

            {/* Foreground Pembimbing Review Layer */}
            {frame >= 106 && (
              <div
                style={{
                  position: 'absolute',
                  right: -140,
                  bottom: 24,
                  width: 340,
                  padding: '14px 18px',
                  borderRadius: 16,
                  background: 'linear-gradient(180deg, rgba(16, 48, 86, 0.94) 0%, rgba(5, 18, 40, 0.98) 100%)',
                  border: '1px solid rgba(56, 189, 248, 0.58)',
                  boxShadow: '0 22px 48px rgba(0, 0, 0, 0.7), 0 0 28px rgba(56, 189, 248, 0.25)',
                  transform: `translate3d(0, ${clampInterpolate(reviewEnter, [0, 1], [32, 0])}px, 0)`,
                  opacity: clampInterpolate(reviewEnter, [0, 0.35], [0, 1]),
                  zIndex: 24,
                }}
              >
                <div style={{ fontFamily: theme.typography.mono, fontSize: 10.5, fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.08em' }}>
                  REVIEW PEMBIMBING • {MAGKOM_LOGBOOK_DATA.mentor}
                </div>
                <div style={{ fontFamily: theme.typography.display, fontSize: 15.5, fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>
                  &ldquo;Dokumentasi progres harian terverifikasi baik.&rdquo;
                </div>
              </div>
            )}

            <FloatingScreen3D
              primaryContent={<MagkomLiveDashboardScreen variant="peserta-logbook" startFrame={8} />}
              alt="Logbook Mingguan Peserta MAGKOM"
              url="magkom.slemankab.go.id/peserta/logbook"
              chromeDotsVariant="blue"
              width={1180}
              height={640}
              delay={6}
              rotateXFrom={11}
              rotateXTo={2}
              rotateYFrom={-8}
              rotateYTo={1}
              driftRotateY={-1.5}
              translateXFrom={0}
              translateYFrom={90}
              innerScaleFrom={1}
              innerScaleTo={1.06}
              innerPanYFrom={0}
              innerPanYTo={-20}
              rimColor="cyan"
              sweepFrameStart={24}
              headerBadge={
                <KineticTextSwap
                  items={[
                    { text: '● LOGBOOK PESERTA', startFrame: 0, color: '#BAE6FD' },
                    { text: '● MINGGU KE-3 AKTIF', startFrame: 84, color: '#7DD3FC' },
                  ]}
                  style={{ fontFamily: theme.typography.mono, fontSize: 12, fontWeight: 700, minWidth: 168 }}
                />
              }
            >
              <SpotlightRegion
                x={414}
                y={304}
                width={106}
                height={42}
                enterFrame={84}
                exitFrame={168}
                color="cyan"
              />
            </FloatingScreen3D>
          </div>

          <LightSweepOverlay startFrame={170} durationFrames={28} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 10 — PROCESS TRACKING (01:00–01:06, 192f)
 * Beat 1 (0..48f): Horizontal timeline grows across screen while spotlight tracks progress
 * Beat 2 (32..110f): Milestones (Aktif Magang -> Review Pembimbing -> Selesai & Surat Terbit) connect via animated lines
 * Beat 3 (88..162f): Match-cut cross transformation from Logbook to 10-peserta-selesai.png
 * Beat 4 (162..192f): Spotlight locks on official certificate panel
 */
export const Scene10ProcessTracking90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const milestones = [
    { code: 'FASE 01', label: 'Aktif Magang', desc: 'Pelaksanaan & logbook mingguan' },
    { code: 'FASE 02', label: 'Review Pembimbing', desc: 'Evaluasi tugas & validasi jurnal' },
    { code: 'FASE 03', label: 'Selesai & Surat Terbit', desc: 'Surat resmi PDF siap diunduh' },
  ];

  const activeIdx = frame < 52 ? 0 : frame < 104 ? 1 : 2;
  const spotlightX = clampInterpolate(frame, [16, 134], [20, 82], EASE_IN_OUT_QUART);
  const timelineGrow = clampInterpolate(frame, [14, 118], [0, 1], EASE_IN_OUT_QUART);
  const swapFrame = 86;
  const isCompletedView = frame >= swapFrame + 12;

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight spotlightX={spotlightX} gridOpacity={0.06} />

      <CameraRig zoomFrom={0.98} zoomTo={1.04} panXFrom={12} panXTo={-12} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '36px 84px', justifyContent: 'space-between' }}>
          {/* Top Title */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 4, zIndex: 12 }}>
            <KineticKicker text="07 • PEMANTAUAN KRONOLOGIS" delay={4} align="center" />
            <EditorialHeadline
              segments={[
                { text: 'Setiap tahapan proses lebih mudah' },
                { text: 'dipantau.', accent: 'ice' },
              ]}
              delay={8}
              staggerFrames={4}
              fontSize={48}
              align="center"
            />
          </div>

          {/* Horizontal Growing Chronological Timeline */}
          <div style={{ position: 'relative', display: 'flex', gap: 36, alignItems: 'center', zIndex: 12, marginTop: 4 }}>
            <div style={{ position: 'absolute', left: '8%', right: '8%', top: '50%', height: 3, backgroundColor: 'rgba(148, 197, 255, 0.16)', borderRadius: 2 }} />
            <div
              style={{
                position: 'absolute',
                left: '8%',
                width: `${timelineGrow * 84}%`,
                top: '50%',
                height: 3.5,
                borderRadius: 2,
                background: 'linear-gradient(90deg, #2563EB, #38BDF8, #BAE6FD)',
                boxShadow: '0 0 20px rgba(56, 189, 248, 0.68)',
              }}
            />
            {milestones.map((m, idx) => {
              const p = getStaggerSpring({
                frame,
                fps,
                index: idx,
                total: milestones.length,
                stepFrames: 12,
                baseDelay: 16,
                config: SPRING_SNAPPY,
              });
              const isCurrent = idx === activeIdx;
              const isReached = idx <= activeIdx;
              return (
                <div
                  key={m.label}
                  style={{
                    flex: 1,
                    padding: '14px 20px',
                    borderRadius: 16,
                    background: isCurrent
                      ? 'linear-gradient(180deg, rgba(22, 56, 118, 0.92) 0%, rgba(7, 20, 48, 0.96) 100%)'
                      : 'linear-gradient(180deg, rgba(12, 28, 62, 0.84) 0%, rgba(5, 14, 34, 0.9) 100%)',
                    border: isCurrent ? '1.5px solid rgba(125, 211, 252, 0.65)' : '1px solid rgba(148, 197, 255, 0.22)',
                    boxShadow: isCurrent ? '0 18px 44px rgba(0, 0, 0, 0.6), 0 0 28px rgba(56, 189, 248, 0.3)' : undefined,
                    transform: `translate3d(0, ${clampInterpolate(p, [0, 1], [22, 0])}px, 0) scale(${isCurrent ? 1.03 : 0.98})`,
                    opacity: clampInterpolate(p, [0, 0.35], [0, 1]),
                    zIndex: 2,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, color: isReached ? '#7DD3FC' : '#94A3B8' }}>
                      {m.code}
                    </span>
                    <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: isReached ? '#38BDF8' : '#475569', boxShadow: isReached ? '0 0 12px #38BDF8' : undefined }} />
                  </div>
                  <div style={{ fontFamily: theme.typography.display, fontSize: 19, fontWeight: 700, color: '#FFFFFF', marginTop: 4 }}>
                    {m.label}
                  </div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 12.5, color: '#CBD5E1', marginTop: 2 }}>
                    {m.desc}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Match-Cut Screen Transition: Logbook -> Completion Dashboard */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', zIndex: 6, marginTop: 4 }}>
            <FloatingScreen3D
              primaryContent={<MagkomLiveDashboardScreen variant="peserta-logbook" startFrame={6} />}
              secondaryContent={<MagkomLiveDashboardScreen variant="peserta-selesai" startFrame={swapFrame} />}
              alt="Progres & Penyelesaian Magang MAGKOM"
              url="magkom.slemankab.go.id/peserta/logbook"
              secondaryUrl="magkom.slemankab.go.id/peserta/dashboard"
              swapStartFrame={swapFrame}
              swapDurationFrames={22}
              chromeDotsVariant="blue"
              width={1300}
              height={575}
              delay={6}
              rotateXFrom={9}
              rotateXTo={1.5}
              rotateYFrom={-9}
              rotateYTo={1.5}
              driftRotateY={-2}
              translateXFrom={80}
              translateXTo={0}
              rimColor={isCompletedView ? 'cyan' : 'blue'}
              sweepFrameStart={22}
              headerBadge={
                <KineticTextSwap
                  items={[
                    { text: '● PROGRES MINGGUAN', startFrame: 0, color: '#7DD3FC' },
                    { text: '● SURAT SELESAI TERBIT', startFrame: swapFrame + 12, color: '#BAE6FD' },
                  ]}
                  style={{ fontFamily: theme.typography.mono, fontSize: 12, fontWeight: 700, minWidth: 186 }}
                />
              }
            >
              <SpotlightRegion
                x={248}
                y={270}
                width={1010}
                height={208}
                enterFrame={110}
                exitFrame={178}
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

/**
 * SCENE 11 — COMPLETION AND PDF (01:06–01:12, 192f)
 * Beat 1 (0..44f): Real 12-peserta-selesai-magang.png enters in crisp 3D perspective
 * Beat 2 (40..104f): Official PDF document detaches out with controlled 3D rotation & edge light tracer
 * Beat 3 (98..158f): Macro camera push-in + AnimatedCursor clicks Download PDF -> confirmation glow
 * Beat 4 (158..192f): Pulls back toward main Admin Dashboard transition
 */
export const Scene11CompletionPdf90s: React.FC = () => {
  const frame = useCurrentFrame();
  const clickFrame = 122;
  const isDownloaded = frame >= clickFrame;

  const macroZoom = clampInterpolate(frame, [0, 86, 146, 192], [0.98, 1.05, 1.05, 0.98], EASE_IN_OUT_QUART);
  const macroPanX = clampInterpolate(frame, [0, 86, 152, 192], [18, -32, -32, 0], EASE_IN_OUT_QUART);

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.05} />

      <CameraRig zoomFrom={macroZoom} zoomTo={macroZoom} panXFrom={macroPanX} panXTo={macroPanX} driftAmplitude={1.8}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '44px 72px' }}>
          {/* Left-shifted 3D Completion Dashboard (Live UI Animated!) */}
          <div style={{ position: 'absolute', left: 72, zIndex: 4 }}>
            <FloatingScreen3D
              primaryContent={<MagkomLiveDashboardScreen variant="peserta-selesai-magang" startFrame={6} />}
              alt="Status Kelulusan & Surat Selesai Magang"
              url="magkom.slemankab.go.id/peserta/selesai-magang"
              chromeDotsVariant="blue"
              width={1200}
              height={680}
              delay={4}
              rotateXFrom={10}
              rotateXTo={3}
              rotateYFrom={12}
              rotateYTo={6}
              driftRotateY={1.5}
              translateXFrom={-100}
              translateXTo={0}
              rimColor="cyan"
              sweepFrameStart={18}
              headerBadge={
                <span style={{ fontFamily: theme.typography.mono, fontSize: 12, color: '#BAE6FD', fontWeight: 700 }}>
                  ● {MAGKOM_COMPLETION_DATA.statusBadge}
                </span>
              }
            />
          </div>

          {/* Detached 3D Floating Official PDF Card on Right Foreground */}
          <div style={{ position: 'absolute', right: 112, zIndex: 16 }}>
            <FloatingPdfDocument3D
              startFrame={36}
              rotatePhaseFrame={56}
              clickFrame={clickFrame}
              participant={MAGKOM_COMPLETION_DATA.participant}
              institution={MAGKOM_COMPLETION_DATA.institution}
              unit={MAGKOM_COMPLETION_DATA.unit}
              mentor={MAGKOM_COMPLETION_DATA.mentor}
              issuedAt={MAGKOM_COMPLETION_DATA.issuedAt}
            />
          </div>

          {/* Animated Cursor Clicking Download PDF */}
          {frame >= 72 && frame <= 168 && (
            <AnimatedCursor
              waypoints={[
                { frame: 74, x: 1140, y: 420 },
                { frame: 114, x: 1572, y: 696 },
                { frame: 158, x: 1572, y: 696 },
              ]}
              clickFrame={clickFrame}
              accentColor={MAGKOM_PALETTE.electricCyan}
            />
          )}

          {/* Bottom-Left Narrative Callout */}
          <div style={{ position: 'absolute', left: 94, bottom: 52, zIndex: 20, maxWidth: 560 }}>
            <FloatingGlassBadge
              kicker="08 • OUTPUT RESMI TERVERIFIKASI"
              title={
                <KineticTextSwap
                  items={[
                    { text: 'Penerbitan Surat Keterangan Selesai (PDF)', startFrame: 0 },
                    { text: '✓ Surat Keterangan Selesai Diunduh', startFrame: clickFrame },
                  ]}
                  style={{ minWidth: 420 }}
                />
              }
              subtitle={`${MAGKOM_COMPLETION_DATA.participant} • Diterbitkan ${MAGKOM_COMPLETION_DATA.issuedAt}`}
              accent={isDownloaded ? 'ice' : 'cyan'}
              delay={12}
              fromX={-30}
              fromY={20}
              active
            />
          </div>

          <LightSweepOverlay startFrame={148} durationFrames={30} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
