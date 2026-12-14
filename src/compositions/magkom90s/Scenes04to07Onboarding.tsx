import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import { animateSpring, SPRING_SNAPPY } from '../../animations/spring';
import { CameraRig } from '../../components/camera/CameraRig';
import { AnimatedCursor } from '../../components/product/AnimatedCursor';
import {
  FloatingScreen3D,
  VolumetricBackdrop,
} from '../../components/product/CinematicStage3D';
import { MagkomAuthLiveScreen } from '../../components/product/MagkomAuthLiveScreen';
import { MagkomLandingScrollScreen } from '../../components/product/MagkomLandingScrollScreen';
import { MagkomLiveDashboardScreen } from '../../components/product/MagkomLiveDashboardScreen';
import {
  GlowingDataPathway,
  InteractiveStatCard,
  KineticTextSwap,
} from '../../components/product/MagkomMotionKit';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  GlassStepCard,
  KineticKicker,
  SpotlightRegion,
} from '../../components/product/SaasOverlays';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import {
  MAGKOM_ADMIN_VERIF_METRICS,
  MAGKOM_PLACEMENT_METRICS,
  MAGKOM_REGISTRATION_DOCS,
} from '../../data/magkom-90s-data';

const theme = MAGKOM_THEME;

/**
 * SCENE 04 — PUBLIC PORTAL (00:21.4–00:27.9, 207f bruto)
 * Beat 1 (0..40f): 3D perspective browser frame entry + camera push-in
 * Beat 2 (40..112f): Masked smooth scroll from Header/Hero -> Penempatan Bidang
 * Beat 3 (112..176f): Tahapan -> FAQ -> Footer + kinetic badge swaps & spotlight
 * Beat 4 (176..207f): Specular sweep & depth tilt into login/registration
 */
export const Scene04PublicPortal90s: React.FC = () => {
  const frame = useCurrentFrame();
  const parallaxShift = clampInterpolate(frame, [20, 192], [18, -18], EASE_IN_OUT_QUART);

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={0.97} zoomTo={1.04} panYFrom={10} panYTo={-10} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '36px 78px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Top Editorial Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 6, zIndex: 12 }}>
            <KineticKicker text="01 • PORTAL PUBLIK MAGKOM" delay={2} align="center" />
            <EditorialHeadline
              segments={[
                { text: 'Informasi kuota dan alur dalam' },
                { text: 'satu portal.', accent: 'ice' },
              ]}
              delay={6}
              staggerFrames={3}
              fontSize={50}
              align="center"
            />
          </div>

          {/* 3D Scrollable Browser + Parallax Satellite Cards with Smooth Kinetic Swaps */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 6, zIndex: 6 }}>
            <FloatingGlassBadge
              kicker={
                <KineticTextSwap
                  items={[
                    { text: 'JENJANG & TIPE', startFrame: 0 },
                    { text: 'TAHAPAN & FAQ', startFrame: 104 },
                  ]}
                  style={{ minWidth: 160 }}
                />
              }
              title={
                <KineticTextSwap
                  items={[
                    { text: 'SMK & Mahasiswa', startFrame: 0 },
                    { text: 'Alur Transparan', startFrame: 104 },
                  ]}
                  style={{ minWidth: 210 }}
                />
              }
              subtitle={
                <KineticTextSwap
                  items={[
                    { text: 'Individu maupun Tim (2–4 Orang)', startFrame: 0 },
                    { text: 'Dari registrasi hingga surat resmi', startFrame: 104 },
                  ]}
                  style={{ minWidth: 226 }}
                />
              }
              accent="ice"
              delay={18}
              fromX={-54}
              fromY={20}
              active
              style={{
                position: 'absolute',
                left: -176,
                top: 158 + parallaxShift,
                width: 266,
                zIndex: 20,
              }}
            />

            <FloatingGlassBadge
              kicker={
                <KineticTextSwap
                  items={[
                    { text: 'KETERSEDIAAN', startFrame: 0 },
                    { text: 'RESMI DISKOMINFO', startFrame: 104 },
                  ]}
                  style={{ minWidth: 160 }}
                />
              }
              title={
                <KineticTextSwap
                  items={[
                    { text: 'Kuota Real-Time', startFrame: 0 },
                    { text: 'Kabupaten Sleman', startFrame: 104 },
                  ]}
                  style={{ minWidth: 210 }}
                />
              }
              subtitle={
                <KineticTextSwap
                  items={[
                    { text: 'EGOV • ITI • Sekretariat', startFrame: 0 },
                    { text: 'Portal terpadu publik hingga footer', startFrame: 104 },
                  ]}
                  style={{ minWidth: 226 }}
                />
              }
              accent="cyan"
              delay={24}
              fromX={54}
              fromY={20}
              active
              style={{
                position: 'absolute',
                right: -176,
                bottom: 126 - parallaxShift,
                width: 266,
                zIndex: 20,
              }}
            />

            <FloatingScreen3D
              primaryContent={
                <MagkomLandingScrollScreen
                  viewportWidth={1260}
                  viewportHeight={614}
                  durationFrames={207}
                />
              }
              alt="Portal Publik MAGKOM Full-Page Scroll"
              url="magkom.slemankab.go.id"
              chromeDotsVariant="blue"
              width={1260}
              height={660}
              delay={4}
              rotateXFrom={12}
              rotateXTo={2}
              rotateYFrom={9}
              rotateYTo={-1.5}
              driftRotateY={2}
              driftRotateX={-1}
              translateXFrom={0}
              translateYFrom={110}
              translateYTo={0}
              rimColor="cyan"
              sweepFrameStart={24}
              headerBadge={
                <KineticTextSwap
                  items={[
                    { text: '● HEADER & HERO', startFrame: 0, color: '#7DD3FC' },
                    { text: '● KUOTA & PENEMPATAN', startFrame: 42, color: '#7DD3FC' },
                    { text: '● TAHAPAN S-CURVE', startFrame: 96, color: '#BAE6FD' },
                    { text: '● FAQ & FOOTER RESMI', startFrame: 146, color: '#BAE6FD' },
                  ]}
                  style={{ fontFamily: theme.typography.mono, fontSize: 12.5, fontWeight: 700, minWidth: 186 }}
                />
              }
            >
              <SpotlightRegion
                x={92}
                y={192}
                width={1076}
                height={396}
                enterFrame={42}
                exitFrame={80}
                color="cyan"
                label="BIDANG PENEMPATAN & KUOTA"
              />
              <SpotlightRegion
                x={564}
                y={24}
                width={618}
                height={562}
                enterFrame={108}
                exitFrame={146}
                color="ice"
                label="ALUR S-CURVE & MILESTONE"
              />
            </FloatingScreen3D>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 05 — AUTHENTIC LOGIN & REGISTRATION FLOW (00:27.9–00:35.1, 228f bruto)
 * Beat 1 (0..62f): Real MAGKOM Login page ("Selamat datang", typing Email/Kata Sandi/Captcha, rotating radar, 3-slide carousel)
 * Beat 2 (62..152f): Smooth transition to Register Akun -> cursor clicks Tim (2–4 Orang) -> sequential typing & upload 0->100%
 * Beat 3 (152..204f): Cross-slide to live-animated 11-peserta-pendaftaran status screen + confirmation badge
 * Beat 4 (204..228f): Macro pullback into verification
 */
export const Scene05Registration90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const registerSwitchFrame = 62;
  const clickFrame = 102;
  const swapFrame = 152;
  const isPostSwap = frame >= swapFrame + 12;
  const activeStep = frame < registerSwitchFrame ? 0 : frame < swapFrame ? 1 : 2;
  const uploadPct = clampInterpolate(frame, [106, 150], [0, 100], EASE_OUT_EXPO);

  const uploadPanelEnter = animateSpring({ frame, fps, delay: 106, config: SPRING_SNAPPY });
  const uploadPanelExit = clampInterpolate(frame, [150, 160], [1, 0]);

  const steps = [
    { badge: '01 • LOGIN & AKSES', title: 'Autentikasi Portal Aman', desc: 'Verifikasi akun, captcha keamanan, & opsi Google SSO' },
    { badge: '02 • REGISTRASI & BERKAS', title: 'Individu, Tim, & Dokumen', desc: 'Surat pengantar, CV, transkrip nilai, & pas foto terunggah' },
    { badge: '03 • PELACAKAN', title: 'Status Pengajuan Live', desc: 'Nomor registrasi & status seleksi langsung terpantau' },
  ];

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={0.98} zoomTo={1.05} panXFrom={-16} panXTo={16} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '52px 88px', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 46 }}>
            {/* Left narrative column */}
            <div style={{ flex: 0.82, display: 'flex', flexDirection: 'column', gap: 15 }}>
              <KineticKicker text="02 • AKSES & PENDAFTARAN DIGITAL" delay={4} />
              <EditorialHeadline
                segments={[
                  { text: 'Masuk portal dan daftar lebih' },
                  { text: 'terstruktur.', accent: 'ice' },
                ]}
                delay={10}
                staggerFrames={4}
                fontSize={48}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginTop: 8 }}>
                {steps.map((s, idx) => (
                  <GlassStepCard
                    key={s.badge}
                    badge={s.badge}
                    title={s.title}
                    desc={s.desc}
                    active={idx === activeStep}
                    delay={20 + idx * 6}
                    fromX={-44}
                    fromY={0}
                  />
                ))}
              </div>
            </div>

            {/* Right 2.5D Login -> Registration browser + upload progress + live status dashboard */}
            <div style={{ flex: 1.18, position: 'relative' }}>
              <FloatingScreen3D
                primaryContent={
                  <MagkomAuthLiveScreen
                    mode="login-to-register"
                    startFrame={4}
                    registerSwitchFrame={registerSwitchFrame}
                    clickFrame={clickFrame}
                    animateFields
                    uploadProgress={frame >= 80 ? uploadPct : undefined}
                  />
                }
                secondaryContent={<MagkomLiveDashboardScreen variant="peserta-pendaftaran" startFrame={swapFrame} />}
                alt="Login, Registrasi & Status Pendaftaran MAGKOM"
                url={frame < registerSwitchFrame + 6 ? 'magkom.slemankab.go.id/login' : 'magkom.slemankab.go.id/register'}
                secondaryUrl="magkom.slemankab.go.id/peserta/pendaftaran"
                swapStartFrame={swapFrame}
                swapDurationFrames={22}
                chromeDotsVariant="blue"
                width={1000}
                height={668}
                delay={6}
                rotateXFrom={11}
                rotateXTo={2}
                rotateYFrom={-15}
                rotateYTo={-3}
                driftRotateY={2.2}
                driftRotateX={-1}
                translateXFrom={180}
                translateXTo={0}
                rimColor={isPostSwap ? 'cyan' : 'blue'}
                sweepFrameStart={24}
                headerBadge={
                  <KineticTextSwap
                    items={[
                      { text: '● LOGIN PORTAL RESMI', startFrame: 0, color: '#7DD3FC' },
                      { text: '● FORM REGISTRASI TIM', startFrame: registerSwitchFrame, color: '#7DD3FC' },
                      { text: '● STATUS PENGAJUAN', startFrame: swapFrame, color: '#BAE6FD' },
                    ]}
                    style={{ fontFamily: theme.typography.mono, fontSize: 12.5, fontWeight: 700, minWidth: 186 }}
                  />
                }
              >
                <SpotlightRegion
                  x={198}
                  y={254}
                  width={764}
                  height={232}
                  enterFrame={172}
                  exitFrame={220}
                  color="cyan"
                  label="PENGAJUAN AKTIF #REG-00005 • DITERIMA"
                />
              </FloatingScreen3D>

              {/* Animated Upload Document Progress Panel (f=104..160) */}
              {frame >= 104 && frame < 162 && (
                <div
                  style={{
                    position: 'absolute',
                    left: -34,
                    bottom: -22,
                    width: 344,
                    padding: '14px 18px',
                    borderRadius: 16,
                    background: 'linear-gradient(180deg, rgba(16, 36, 76, 0.92) 0%, rgba(5, 14, 34, 0.96) 100%)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    border: '1px solid rgba(125, 211, 252, 0.48)',
                    boxShadow: '0 22px 48px rgba(0, 0, 0, 0.65), 0 0 28px rgba(56, 189, 248, 0.25)',
                    transform: `translate3d(0, ${clampInterpolate(uploadPanelEnter, [0, 1], [28, 0])}px, 0)`,
                    opacity: clampInterpolate(uploadPanelEnter, [0, 0.35], [0, 1]) * uploadPanelExit,
                    zIndex: 26,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, color: '#7DD3FC' }}>
                    <span>UNGGAH BERKAS PERSYARATAN</span>
                    <span>{Math.round(uploadPct)}%</span>
                  </div>
                  {MAGKOM_REGISTRATION_DOCS.map((doc, dIdx) => {
                    const docProg = clampInterpolate(frame, [106 + dIdx * 8, 124 + dIdx * 8], [0, 100], EASE_OUT_EXPO);
                    return (
                      <div key={doc.name} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#E2E8F0', fontFamily: theme.typography.body }}>
                          <span>{doc.name}</span>
                          <span style={{ color: docProg >= 98 ? '#BAE6FD' : '#7DD3FC', fontFamily: theme.typography.mono, fontSize: 10.5, fontWeight: 700 }}>
                            {docProg >= 98 ? '✓ Siap' : `${Math.round(docProg)}%`}
                          </span>
                        </div>
                        <div style={{ height: 4, borderRadius: 999, backgroundColor: 'rgba(148, 197, 255, 0.16)', overflow: 'hidden' }}>
                          <div style={{ width: `${docProg}%`, height: '100%', background: docProg >= 98 ? 'linear-gradient(90deg, #2563EB, #38BDF8)' : '#38BDF8' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Animated Cursor hovering Daftar (f=58) -> gliding & clicking Tim (2–4 Orang) at f=102 */}
              {frame >= 36 && frame <= 146 && (
                <AnimatedCursor
                  waypoints={[
                    { frame: 36, x: 560, y: 420 },
                    { frame: 56, x: 758, y: 588 },
                    { frame: 74, x: 758, y: 588 },
                    { frame: 98, x: 795, y: 218 },
                    { frame: 142, x: 795, y: 218 },
                  ]}
                  clickFrame={clickFrame}
                  accentColor={MAGKOM_PALETTE.electricCyan}
                />
              )}

              {/* Floating Status Notification after cross-slide */}
              {frame >= 164 && (
                <FloatingGlassBadge
                  kicker="BERKAS TERVERIFIKASI"
                  title="#REG-00005 • Diterima"
                  subtitle="Tim Inovasi • Aptika (EGOV)"
                  accent="ice"
                  delay={164}
                  fromX={36}
                  fromY={24}
                  active
                  style={{ position: 'absolute', right: -16, bottom: -22, zIndex: 25 }}
                />
              )}
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 06 — ADMIN VERIFICATION (00:35.1–00:41.6, 207f bruto)
 * Beat 1 (0..42f): Giant animated VERIFIKASI watermark + live depth planes + 3D perspective verification dashboard
 * Beat 2 (26..104f): Staggered count-up stat cards + animated SLA progress bar + table row spotlight & live search
 * Beat 3 (100..172f): Cursor moves to Menunggu -> clicks -> smooth UI transition to Diterima + rack focus
 * Beat 4 (172..207f): Rack focus settles cleanly for whip-pan
 */
export const Scene06AdminVerification90s: React.FC = () => {
  const frame = useCurrentFrame();
  const clickFrame = 114;
  const isApproved = frame >= clickFrame;

  const slaBarPct = clampInterpolate(frame, [24, 80], [0, 90], EASE_OUT_EXPO);
  const rackZoom = clampInterpolate(frame, [90, 126, 166, 198], [0.98, 1.04, 1.04, 0.99], EASE_IN_OUT_QUART);
  const wmTracking = clampInterpolate(frame, [0, 38], [0.12, 0.06], EASE_OUT_EXPO);
  const wmParallaxY = clampInterpolate(frame, [0, 207], [8, -14]);

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={rackZoom} zoomTo={rackZoom} panXFrom={14} panXTo={-12} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '40px 84px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Giant translucent watermark with tracking settle & drift */}
          <div
            style={{
              position: 'absolute',
              top: 64 + wmParallaxY,
              fontFamily: theme.typography.display,
              fontSize: 212,
              fontWeight: 800,
              letterSpacing: `${wmTracking.toFixed(3)}em`,
              color: 'rgba(148, 197, 255, 0.08)',
              pointerEvents: 'none',
              userSelect: 'none',
              zIndex: 1,
            }}
          >
            VERIFIKASI
          </div>

          {/* Background angled live UI depth planes (never flat screenshots!) */}
          <div
            style={{
              position: 'absolute',
              left: -260,
              top: 230,
              width: 544,
              height: 340,
              borderRadius: 18,
              overflow: 'hidden',
              border: '1px solid rgba(148, 197, 255, 0.16)',
              opacity: 0.24,
              filter: 'blur(2px)',
              transform: 'perspective(1200px) rotateY(14deg)',
              zIndex: 2,
            }}
          >
            <MagkomLiveDashboardScreen variant="admin-dashboard" startFrame={0} />
          </div>
          <div
            style={{
              position: 'absolute',
              right: -260,
              top: 230,
              width: 544,
              height: 340,
              borderRadius: 18,
              overflow: 'hidden',
              border: '1px solid rgba(148, 197, 255, 0.16)',
              opacity: 0.24,
              filter: 'blur(2px)',
              transform: 'perspective(1200px) rotateY(-14deg)',
              zIndex: 2,
            }}
          >
            <MagkomLiveDashboardScreen variant="admin-penempatan" startFrame={0} />
          </div>

          {/* Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 6, zIndex: 10 }}>
            <KineticKicker text="03 • VERIFIKASI ADMINISTRATIF" delay={4} align="center" />
            <EditorialHeadline
              segments={[
                { text: 'Verifikasi lebih terstruktur dan' },
                { text: 'terpantau.', accent: 'ice' },
              ]}
              delay={10}
              staggerFrames={4}
              fontSize={50}
              align="center"
            />
          </div>

          {/* Main Dashboard + Interactive Stat Cards + SLA Indicator + Status Switch */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 6 }}>
            <InteractiveStatCard
              label="RINGKASAN ANTREAN"
              value={isApproved ? 10 : MAGKOM_ADMIN_VERIF_METRICS.diterima}
              suffix=" / 10"
              subtext={`${MAGKOM_ADMIN_VERIF_METRICS.individu} Individu • ${MAGKOM_ADMIN_VERIF_METRICS.tim} Tim`}
              delay={20}
              startFrame={24}
              sparkValues={[12, 18, 22, 26, 32]}
              accent={isApproved ? 'ice' : 'cyan'}
              style={{ position: 'absolute', left: -130, top: 144, width: 280, zIndex: 22 }}
            />

            <div
              style={{
                position: 'absolute',
                right: -130,
                top: 144,
                width: 280,
                padding: '14px 18px',
                borderRadius: 16,
                background: 'linear-gradient(180deg, rgba(16, 36, 76, 0.88) 0%, rgba(5, 15, 36, 0.94) 100%)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(125, 211, 252, 0.42)',
                boxShadow: '0 20px 44px rgba(0, 0, 0, 0.56)',
                opacity: clampInterpolate(frame, [24, 38], [0, 1]),
                transform: `translate3d(${clampInterpolate(frame, [24, 38], [40, 0], EASE_OUT_EXPO)}px, 0, 0)`,
                zIndex: 22,
              }}
            >
              <div style={{ fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.1em' }}>
                INDIKATOR SLA VERIFIKASI
              </div>
              <div style={{ fontFamily: theme.typography.display, fontSize: 20, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
                {MAGKOM_ADMIN_VERIF_METRICS.slaTargetText}
              </div>
              <div style={{ height: 6, borderRadius: 999, backgroundColor: 'rgba(148, 197, 255, 0.16)', marginTop: 10, overflow: 'hidden' }}>
                <div style={{ width: `${slaBarPct}%`, height: '100%', background: 'linear-gradient(90deg, #2563EB, #38BDF8)' }} />
              </div>
              <div style={{ fontFamily: theme.typography.body, fontSize: 12, color: '#CBD5E1', marginTop: 6 }}>
                Tertahan &gt; 3 hari: {MAGKOM_ADMIN_VERIF_METRICS.tertahan} berkas
              </div>
            </div>

            <FloatingScreen3D
              primaryContent={<MagkomLiveDashboardScreen variant="admin-verifikasi" startFrame={8} />}
              alt="Antrean Verifikasi Berkas MAGKOM"
              url="magkom.slemankab.go.id/admin/pendaftaran"
              chromeDotsVariant="blue"
              width={1280}
              height={672}
              delay={6}
              rotateXFrom={12}
              rotateXTo={2}
              rotateYFrom={-10}
              rotateYTo={1}
              driftRotateY={-1.8}
              driftRotateX={-1}
              translateXFrom={0}
              translateYFrom={82}
              innerScaleFrom={1}
              innerScaleTo={1.06}
              innerPanYFrom={0}
              innerPanYTo={-26}
              rimColor={isApproved ? 'cyan' : 'blue'}
              sweepFrameStart={22}
              headerBadge={
                <KineticTextSwap
                  items={[
                    { text: '● ANTREAN VERIFIKASI', startFrame: 0, color: '#7DD3FC' },
                    { text: '● BERKAS DITERIMA', startFrame: clickFrame, color: '#BAE6FD' },
                  ]}
                  style={{ fontFamily: theme.typography.mono, fontSize: 12.5, fontWeight: 700, minWidth: 176 }}
                />
              }
            >
              <SpotlightRegion
                x={248}
                y={586}
                width={980}
                height={76}
                enterFrame={44}
                exitFrame={98}
                color="cyan"
                label="PENGAJUAN #REG-00010 • TIM INOVASI SMART SLEMAN"
              />

              {/* Interactive Status Action Pill Bar */}
              <div
                style={{
                  position: 'absolute',
                  right: 32,
                  bottom: 26,
                  display: 'flex',
                  gap: 10,
                  background: 'linear-gradient(180deg, rgba(14, 34, 72, 0.92) 0%, rgba(5, 14, 34, 0.96) 100%)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  padding: '12px 18px',
                  borderRadius: 16,
                  border: isApproved ? '1px solid rgba(125, 211, 252, 0.65)' : '1px solid rgba(125, 211, 252, 0.38)',
                  boxShadow: isApproved
                    ? '0 20px 44px rgba(0, 0, 0, 0.6), 0 0 32px rgba(56, 189, 248, 0.38)'
                    : '0 20px 44px rgba(0, 0, 0, 0.5)',
                  zIndex: 18,
                }}
              >
                {['Menunggu', 'Revisi', 'Diterima'].map((st) => {
                  const active = (st === 'Diterima' && isApproved) || (st === 'Menunggu' && !isApproved);
                  return (
                    <span
                      key={st}
                      style={{
                        padding: '8px 17px',
                        borderRadius: 999,
                        fontFamily: theme.typography.mono,
                        fontSize: 14.5,
                        fontWeight: 700,
                        background: active
                          ? st === 'Diterima'
                            ? 'linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)'
                            : MAGKOM_PALETTE.electricBlue
                          : 'rgba(255, 255, 255, 0.08)',
                        boxShadow: active && st === 'Diterima' ? '0 0 18px rgba(56, 189, 248, 0.55)' : undefined,
                        color: MAGKOM_PALETTE.white,
                      }}
                    >
                      {st}
                    </span>
                  );
                })}
              </div>
            </FloatingScreen3D>

            {frame >= 50 && frame <= 170 && (
              <AnimatedCursor
                waypoints={[
                  { frame: 52, x: 740, y: 360 },
                  { frame: 78, x: 938, y: 608 },
                  { frame: 106, x: 1176, y: 608 },
                  { frame: 158, x: 1176, y: 608 },
                ]}
                clickFrame={clickFrame}
                accentColor="#38BDF8"
              />
            )}
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

/**
 * SCENE 07 — PLACEMENT SYSTEM (00:41.6–00:47.6, 192f bruto)
 * Dedicated non-overlapping bands with animated pipeline + live placement dashboard + relation bridge.
 */
export const Scene07PlacementSystem90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stages = [
    { badge: 'TAHAP 01', title: 'Lolos Verifikasi', desc: `${MAGKOM_PLACEMENT_METRICS.menungguTahap1} antrean belum ditempatkan` },
    { badge: 'TAHAP 02', title: 'Bidang Teknis', desc: 'Penetapan Aptika / IKP / Statistik' },
    { badge: 'TAHAP 03', title: 'Penugasan Pembimbing', desc: MAGKOM_PLACEMENT_METRICS.ratioCap },
  ];

  const activeStage = frame < 52 ? 0 : frame < 104 ? 1 : 2;
  const relCardEnter = animateSpring({ frame, fps, delay: 94, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={0.99} zoomTo={1.04} panXFrom={-14} panXTo={14} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '34px 86px', justifyContent: 'space-between' }}>
          {/* Band 1: Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 4, zIndex: 12 }}>
            <KineticKicker text="04 • SISTEM PENEMPATAN DUA TAHAP" delay={4} align="center" />
            <EditorialHeadline
              segments={[
                { text: 'Penempatan peserta dan pembimbing lebih' },
                { text: 'terarah.', accent: 'ice' },
              ]}
              delay={8}
              staggerFrames={4}
              fontSize={48}
              align="center"
            />
          </div>

          {/* Band 2: 3 Floating Glass Pipeline Cards + Animated SVG Progress Line & Nodes */}
          <div style={{ position: 'relative', display: 'flex', gap: 26, alignItems: 'center', zIndex: 12, marginTop: 6 }}>
            <svg
              width={1748}
              height={40}
              viewBox="0 0 1748 40"
              style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', zIndex: 0 }}
            >
              <GlowingDataPathway x1={280} y1={20} x2={874} y2={20} startFrame={16} drawDuration={34} color="#38BDF8" />
              <GlowingDataPathway x1={874} y1={20} x2={1468} y2={20} startFrame={54} drawDuration={34} color="#7DD3FC" />
            </svg>

            {stages.map((st, idx) => (
              <GlassStepCard
                key={st.badge}
                badge={st.badge}
                title={st.title}
                desc={st.desc}
                active={idx === activeStage}
                delay={10 + idx * 8}
                fromY={24}
                compact
                style={{ flex: 1, zIndex: 2 }}
              />
            ))}
          </div>

          {/* Band 3: Lower 3D Placement Dashboard + Foreground Relasi Penempatan Card */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 6, marginTop: 8 }}>
            <FloatingScreen3D
              primaryContent={
                <MagkomLiveDashboardScreen
                  variant="admin-penempatan"
                  startFrame={40}
                  verticalOffsetPct={-18}
                />
              }
              alt="Penempatan Peserta & Pembimbing MAGKOM"
              url="magkom.slemankab.go.id/admin/penempatan"
              chromeDotsVariant="blue"
              width={1260}
              height={555}
              delay={38}
              rotateXFrom={14}
              rotateXTo={3}
              rotateYFrom={10}
              rotateYTo={-2}
              driftRotateY={2.4}
              driftRotateX={-1}
              translateXFrom={0}
              translateYFrom={110}
              translateYTo={0}
              innerScaleFrom={1.01}
              innerScaleTo={1.06}
              innerPanYFrom={0}
              innerPanYTo={-24}
              rimColor="cyan"
              sweepFrameStart={64}
              headerBadge={
                <KineticTextSwap
                  items={[
                    { text: '● TAHAP 01 • VERIFIKASI', startFrame: 0, color: '#7DD3FC' },
                    { text: '● TAHAP 02 • BIDANG APTIKA', startFrame: 52, color: '#7DD3FC' },
                    { text: '● TAHAP 03 • PENUGASAN PEMBIMBING', startFrame: 104, color: '#BAE6FD' },
                  ]}
                  style={{ fontFamily: theme.typography.mono, fontSize: 12.5, fontWeight: 700, minWidth: 260 }}
                />
              }
            />

            {/* Foreground Connecting Relation Card (Peserta <-> Bidang <-> Pembimbing) */}
            <div
              style={{
                position: 'absolute',
                right: 16,
                bottom: 24,
                width: 470,
                padding: '16px 20px',
                borderRadius: 18,
                background: 'linear-gradient(180deg, rgba(16, 36, 76, 0.92) 0%, rgba(5, 14, 34, 0.96) 100%)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1px solid rgba(125, 211, 252, 0.5)',
                boxShadow: '0 24px 52px rgba(0, 0, 0, 0.68), 0 0 30px rgba(56, 189, 248, 0.25)',
                transform: `translate3d(${clampInterpolate(relCardEnter, [0, 1], [50, 0])}px, 0, 0)`,
                opacity: clampInterpolate(relCardEnter, [0, 0.35], [0, 1]),
                zIndex: 22,
              }}
            >
              <div style={{ fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.1em' }}>
                RELASI PENEMPATAN TERHUBUNG
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 10 }}>
                <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, backgroundColor: 'rgba(37, 99, 235, 0.22)', border: '1px solid rgba(148, 197, 255, 0.28)' }}>
                  <div style={{ fontFamily: theme.typography.mono, fontSize: 9.5, color: '#BAE6FD' }}>PESERTA</div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 12.5, fontWeight: 700, color: '#FFFFFF', marginTop: 2 }}>
                    {MAGKOM_PLACEMENT_METRICS.sampleTeam}
                  </div>
                </div>
                <span style={{ fontFamily: theme.typography.mono, fontSize: 16, color: '#38BDF8', fontWeight: 800 }}>⟶</span>
                <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, backgroundColor: 'rgba(14, 165, 233, 0.2)', border: '1px solid rgba(125, 211, 252, 0.48)' }}>
                  <div style={{ fontFamily: theme.typography.mono, fontSize: 9.5, color: '#7DD3FC' }}>PEMBIMBING</div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 12.5, fontWeight: 700, color: '#FFFFFF', marginTop: 2 }}>
                    {MAGKOM_PLACEMENT_METRICS.sampleMentor}
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: theme.typography.body, fontSize: 12, color: '#CBD5E1', marginTop: 8 }}>
                {MAGKOM_PLACEMENT_METRICS.sampleDivision} • {MAGKOM_PLACEMENT_METRICS.aktif} Aktif / {MAGKOM_PLACEMENT_METRICS.selesai} Selesai
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
