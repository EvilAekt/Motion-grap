import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { clampInterpolate } from '../../animations/motion-utils';
import { CameraRig } from '../../components/camera/CameraRig';
import { KineticText } from '../../components/typography/KineticText';
import { AnimatedCursor } from '../../components/product/AnimatedCursor';
import { FloatingScreen3D, VolumetricBackdrop } from '../../components/product/CinematicStage3D';
import { MagkomAuthLiveScreen } from '../../components/product/MagkomAuthLiveScreen';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  GlassStepCard,
  SpotlightRegion,
} from '../../components/product/SaasOverlays';

const theme = MAGKOM_THEME;

// SCENE 04 — 00:15–00:21 (194f): Live Website Auth + Clean Frosted Glass Cards (Zero Yellow Borders)
export const Scene04RegistrationDocs: React.FC = () => {
  const frame = useCurrentFrame();

  const swapFrame = 102;
  const clickFrame = 66;
  const isPostSwap = frame >= swapFrame + 12;

  const activeStep = frame < clickFrame ? 0 : frame < 118 ? 1 : 2;

  const steps = [
    { badge: '01 • TIPE PESERTA', title: 'Individu atau Tim', desc: 'Mandiri (1 orang) maupun kelompok (2–4 peserta)' },
    { badge: '02 • DOKUMEN', title: 'Unggah Berkas Terpadu', desc: 'Surat pengantar, CV, transkrip nilai, & pas foto' },
    { badge: '03 • PELACAKAN', title: 'Status Pengajuan Live', desc: 'Nomor registrasi & status seleksi langsung terpantau' },
  ];

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={0.98} zoomTo={1.04} panXFrom={-16} panXTo={18} driftAmplitude={2.5}>
        <AbsoluteFill style={{ padding: '56px 94px', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
            {/* Left narrative column — clean frosted glass step cards, ZERO yellow borders */}
            <div style={{ flex: 0.82, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <KineticText
                text="02 • PENDAFTARAN DIGITAL"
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
                  { text: 'Pendaftaran dan berkas lebih' },
                  { text: 'terstruktur.', accent: 'ice' },
                ]}
                delay={10}
                staggerFrames={4}
                fontSize={52}
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10 }}>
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

            {/* Right 2.5D hero interface with live MAGKOM website animation -> cross-slide to status screen */}
            <div style={{ flex: 1.18, position: 'relative' }}>
              <FloatingScreen3D
                primaryContent={<MagkomAuthLiveScreen clickFrame={clickFrame} />}
                secondarySrc="magkom/screens/11-peserta-pendaftaran.png"
                alt="Registrasi & Status Pendaftaran MAGKOM"
                url="magkom.slemankab.go.id/register"
                secondaryUrl="magkom.slemankab.go.id/peserta/pendaftaran"
                swapStartFrame={swapFrame}
                swapDurationFrames={24}
                width={1000}
                height={670}
                delay={6}
                rotateXFrom={10}
                rotateXTo={2}
                rotateYFrom={-15}
                rotateYTo={-3.5}
                driftRotateY={2.5}
                driftRotateX={-1}
                translateXFrom={200}
                translateXTo={0}
                rimColor={isPostSwap ? 'cyan' : 'blue'}
                sweepFrameStart={32}
                headerBadge={
                  <span
                    style={{
                      fontFamily: theme.typography.mono,
                      fontSize: 12.5,
                      color: '#7DD3FC',
                      fontWeight: 700,
                    }}
                  >
                    {isPostSwap ? '● STATUS PENGAJUAN' : '● FORM TERPADU'}
                  </span>
                }
              >
                <SpotlightRegion
                  x={198}
                  y={254}
                  width={764}
                  height={232}
                  enterFrame={128}
                  exitFrame={172}
                  color="cyan"
                  label="PENGAJUAN AKTIF #REG-00005"
                />
              </FloatingScreen3D>

              {/* Smooth cursor interaction selecting Tim (2-4 Orang) */}
              {frame >= 24 && frame <= 94 && (
                <AnimatedCursor
                  waypoints={[
                    { frame: 26, x: 430, y: 360 },
                    { frame: 48, x: 640, y: 228 },
                    { frame: 64, x: 795, y: 218 },
                    { frame: 90, x: 795, y: 218 },
                  ]}
                  clickFrame={clickFrame}
                  accentColor={MAGKOM_PALETTE.electricCyan}
                />
              )}

              {/* Foreground floating frosted glass badge after transition (ZERO yellow border) */}
              {frame >= 116 && (
                <FloatingGlassBadge
                  kicker="BERKAS TERVERIFIKASI"
                  title="#REG-00005 • Aktif"
                  subtitle="Status pengajuan langsung terpantau"
                  accent="ice"
                  delay={116}
                  fromX={36}
                  fromY={24}
                  active
                  style={{
                    position: 'absolute',
                    right: -18,
                    bottom: -24,
                    zIndex: 25,
                  }}
                />
              )}
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

// SCENE 05 — 00:22–00:28 (184f): NeuraFlow Background Watermark Wall + Clean Unobstructed Approval Click
export const Scene05Verification: React.FC = () => {
  const frame = useCurrentFrame();

  const clickFrame = 92;
  const isApproved = frame >= clickFrame;

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={0.98} zoomTo={1.04} panXFrom={14} panXTo={-14} driftAmplitude={2.2}>
        <AbsoluteFill style={{ padding: '42px 84px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* NeuraFlow-style giant translucent background watermark behind hero UI */}
          <div
            style={{
              position: 'absolute',
              top: 66,
              fontFamily: theme.typography.display,
              fontSize: 212,
              fontWeight: 800,
              letterSpacing: '0.06em',
              color: 'rgba(148, 197, 255, 0.08)',
              pointerEvents: 'none',
              userSelect: 'none',
              zIndex: 1,
            }}
          >
            VERIFIKASI
          </div>

          {/* Dimmed background side UI planes for NeuraFlow wall depth */}
          <div
            style={{
              position: 'absolute',
              left: -260,
              top: 230,
              width: 540,
              height: 360,
              borderRadius: 18,
              overflow: 'hidden',
              border: '1px solid rgba(148, 197, 255, 0.14)',
              opacity: 0.22,
              filter: 'blur(2px)',
              transform: 'perspective(1200px) rotateY(14deg)',
              zIndex: 2,
            }}
          >
            <Img
              src={staticFile('magkom/screens/04-admin-dashboard.png')}
              alt="Background Plane Left"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              right: -260,
              top: 230,
              width: 540,
              height: 360,
              borderRadius: 18,
              overflow: 'hidden',
              border: '1px solid rgba(148, 197, 255, 0.14)',
              opacity: 0.22,
              filter: 'blur(2px)',
              transform: 'perspective(1200px) rotateY(-14deg)',
              zIndex: 2,
            }}
          >
            <Img
              src={staticFile('magkom/screens/06-admin-penempatan.png')}
              alt="Background Plane Right"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Centered minimal editorial header */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 6,
              zIndex: 10,
            }}
          >
            <KineticText
              text="03 • VERIFIKASI ADMIN"
              mode="chars"
              delay={4}
              staggerFrames={1}
              travelY={14}
              style={{
                fontFamily: theme.typography.mono,
                fontSize: 16.5,
                letterSpacing: '0.18em',
                color: '#7DD3FC',
                fontWeight: 700,
              }}
            />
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

          {/* Clean Unobstructed Verification Dashboard + Pop-Out Satellite Cards (NO modal popup) */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 6,
            }}
          >
            <FloatingGlassBadge
              kicker="RINGKASAN ANTREAN"
              title="10 Pengajuan • 9 Lolos"
              subtitle="Status real-time per periode"
              accent="ice"
              delay={20}
              fromX={-50}
              fromY={20}
              active
              style={{
                position: 'absolute',
                left: -120,
                top: 155,
                width: 265,
                zIndex: 20,
              }}
            />

            <FloatingGlassBadge
              kicker="SLA VERIFIKASI"
              title="Target ≤ 5 Hari Kerja"
              subtitle="Terpantau oleh admin dinas"
              accent="cyan"
              delay={26}
              fromX={50}
              fromY={20}
              active
              style={{
                position: 'absolute',
                right: -120,
                top: 155,
                width: 265,
                zIndex: 20,
              }}
            />

            <FloatingScreen3D
              screenshotSrc="magkom/screens/05-admin-verifikasi.png"
              alt="Antrean Verifikasi Berkas MAGKOM"
              url="magkom.slemankab.go.id/admin/pendaftaran"
              width={1300}
              height={680}
              delay={6}
              rotateXFrom={11}
              rotateXTo={2}
              rotateYFrom={-9}
              rotateYTo={1}
              driftRotateY={-2}
              driftRotateX={-1}
              translateXFrom={0}
              translateYFrom={85}
              innerScaleFrom={1.0}
              innerScaleTo={1.06}
              innerPanYFrom={0}
              innerPanYTo={-24}
              rimColor={isApproved ? 'cyan' : 'blue'}
              sweepFrameStart={22}
              headerBadge={
                <span
                  style={{
                    fontFamily: theme.typography.mono,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: isApproved ? '#6EE7B7' : '#7DD3FC',
                  }}
                >
                  {isApproved ? '● BERKAS DITERIMA' : '● ANTREAN VERIFIKASI'}
                </span>
              }
            >
              <div
                style={{
                  position: 'absolute',
                  right: 32,
                  bottom: 26,
                  display: 'flex',
                  gap: 10,
                  background:
                    'linear-gradient(180deg, rgba(14, 34, 72, 0.92) 0%, rgba(5, 14, 34, 0.96) 100%)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  padding: '12px 18px',
                  borderRadius: 16,
                  border: isApproved
                    ? '1px solid rgba(110, 231, 183, 0.55)'
                    : '1px solid rgba(125, 211, 252, 0.35)',
                  boxShadow: isApproved
                    ? '0 20px 44px rgba(0, 0, 0, 0.58), 0 0 28px rgba(16, 185, 129, 0.3)'
                    : '0 20px 44px rgba(0, 0, 0, 0.5)',
                  zIndex: 18,
                }}
              >
                {['Menunggu', 'Revisi', 'Diterima'].map((st) => {
                  const active =
                    (st === 'Diterima' && isApproved) || (st === 'Menunggu' && !isApproved);
                  return (
                    <span
                      key={st}
                      style={{
                        padding: '8px 17px',
                        borderRadius: 999,
                        fontFamily: theme.typography.mono,
                        fontSize: 14.5,
                        fontWeight: 700,
                        backgroundColor: active
                          ? st === 'Diterima'
                            ? '#10B981'
                            : MAGKOM_PALETTE.electricBlue
                          : 'rgba(255, 255, 255, 0.08)',
                        color: MAGKOM_PALETTE.white,
                      }}
                    >
                      {st}
                    </span>
                  );
                })}
              </div>
            </FloatingScreen3D>

            <AnimatedCursor
              waypoints={[
                { frame: 44, x: 760, y: 340 },
                { frame: 82, x: 1188, y: 616 },
                { frame: 130, x: 1188, y: 616 },
              ]}
              clickFrame={clickFrame}
              accentColor="#34D399"
            />
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

// SCENE 06 — 00:27–00:33 (194f): Focused Spotlight Workflow -> Rising 3D Placement Dashboard
export const Scene06Placement: React.FC = () => {
  const frame = useCurrentFrame();

        const stages = [
        {badge: 'TAHAP 01', title: 'Lolos Verifikasi', desc: 'Antrean belum ditempatkan' },
        {badge: 'TAHAP 02', title: 'Penetapan Bidang Teknis', desc: 'Bidang Aptika / IKP / Statistik' },
        {badge: 'TAHAP 03', title: 'Penugasan Pembimbing', desc: 'Rasio pembimbing terjaga (maks. 20)' },
        ];

        // Beat A (0..54f): 3 stage cards center-stage under spotlight; Beat B (48..194f): elevate to top ribbon + rising dashboard
        const elevatePhase = clampInterpolate(frame, [46, 78], [0, 1], theme.animation.ease.inOut);
        const pipelineY = clampInterpolate(elevatePhase, [0, 1], [235, 0]);
        const pipelineScale = clampInterpolate(elevatePhase, [0, 1], [1.04, 0.96]);
        const pipelineProgress = clampInterpolate(frame, [16, 120], [0, 1], theme.animation.ease.out);
        const activeStage = frame < 44 ? 0 : frame < 102 ? 1 : 2;

        return (
        <AbsoluteFill>
          <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

                <CameraRig zoomFrom={1.0} zoomTo={1.05} panXFrom={-18} panXTo={18} driftAmplitude={2.2}>
                  <AbsoluteFill style={{ padding: '40px 88px', justifyContent: 'space-between' }}>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: 6,
                        zIndex: 10,
                      }}
                    >
                      <KineticText
                        text="04 • PENEMPATAN DUA TAHAP"
                        mode="chars"
                        delay={4}
                        staggerFrames={1}
                        travelY={14}
                        style={{
                          fontFamily: theme.typography.mono,
                          fontSize: 16.5,
                          letterSpacing: '0.18em',
                          color: '#7DD3FC',
                          fontWeight: 700,
                        }}
                      />
                      <EditorialHeadline
                        segments={[
                          { text: 'Penempatan peserta lebih' },
                          { text: 'terarah.', accent: 'ice' },
                        ]}
                        delay={10}
                        staggerFrames={4}
                        fontSize={52}
                        align="center"
                      />
                    </div>

                      {/* 3-Stage Frosted Glass Workflow Pipeline (ZERO yellow borders) */}
                      <div
                        style={{
                          position: 'relative',
                          display: 'flex',
                          gap: 24,
                          alignItems: 'center',
                          transform: `translate3d(0, ${pipelineY}px, 0) scale(${pipelineScale})`,
                          zIndex: 12,
                        }}
                      >
                        <div
                          style={{
                            position: 'absolute',
                            left: '12%',
                            right: `${(1 - pipelineProgress) * 76 + 12}%`,
                            top: '50%',
                            height: 3,
                            borderRadius: 2,
                            background: 'linear-gradient(90deg, #38BDF8, #BAE6FD, #38BDF8)',
                            boxShadow: '0 0 18px rgba(56, 189, 248, 0.55)',
                            zIndex: 0,
                          }}
                        />
                        {stages.map((st, idx) => (
                          <GlassStepCard
                            key={st.badge}
                            badge={st.badge}
                            title={st.title}
                            desc={st.desc}
                            active={idx === activeStage}
                            delay={10 + idx * 7}
                            fromY={28}
                            compact
                            style={{ flex: 1, zIndex: 2 }}
                          />
                        ))}
                      </div>

                        {/* Rising 3D Placement Screen + Pop-Out Satellite Card */}
                        <div
                          style={{
                            position: 'relative',
                            display: 'flex',
                            justifyContent: 'center',
                            opacity: clampInterpolate(frame, [46, 68], [0, 1]),
                            zIndex: 6,
                          }}
                        >
                          <FloatingGlassBadge
                            kicker="BIDANG & RASIO"
                            title="Aptika • IKP • Statistik"
                            subtitle="Maks. 20 peserta per pembimbing"
                            accent="ice"
                            delay={72}
                            fromX={44}
                            fromY={20}
                            active
                            style={{
                              position: 'absolute',
                              right: 12,
                              bottom: 24,
                              width: 280,
                              zIndex: 20,
                            }}
                          />

                          <FloatingScreen3D
                            screenshotSrc="magkom/screens/06-admin-penempatan.png"
                            alt="Penempatan Peserta & Pembimbing MAGKOM"
                            url="magkom.slemankab.go.id/admin/penempatan"
                            width={1360}
                            height={595}
                            delay={48}
                            rotateXFrom={12}
                            rotateXTo={2}
                            rotateYFrom={10}
                            rotateYTo={-2}
                            driftRotateY={3}
                            driftRotateX={-1}
                            translateXFrom={0}
                            translateYFrom={130}
                            translateYTo={0}
                            innerScaleFrom={1.02}
                            innerScaleTo={1.08}
                            innerPanYFrom={-8}
                            innerPanYTo={-36}
                            objectPosition="center 52%"
                            rimColor="cyan"
                            sweepFrameStart={74}
                            headerBadge={
                              <span
                                style={{
                                  fontFamily: theme.typography.mono,
                                  fontSize: 12.5,
                                  color: '#7DD3FC',
                                  fontWeight: 700,
                                }}
                              >
                                ● PENEMPATAN AKTIF
                              </span>
                            }
                          />
                        </div>
                      </AbsoluteFill>
                    </CameraRig>
                  </AbsoluteFill>
                  );
};
