import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { animateSpring, SPRING_SNAPPY } from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';
import { CameraRig } from '../../components/camera/CameraRig';
import { KineticText } from '../../components/typography/KineticText';
import {
  FloatingScreen3D,
  LightSweepOverlay,
  VolumetricBackdrop,
} from '../../components/product/CinematicStage3D';
import { MagkomLandingScrollScreen } from '../../components/product/MagkomLandingScrollScreen';
import { NeuraFlowIntroStage } from '../../components/product/NeuraFlowIntroStage';
import {
  EditorialHeadline,
  FloatingGlassBadge,
  OrbitalRingStage,
} from '../../components/product/SaasOverlays';

const theme = MAGKOM_THEME;

// SCENE 01 — 00:00–00:06 (194f): Exact 3-Act NeuraFlow Opening (Logos + Spotlight -> Rising Dashboard -> Bento Wall)
export const Scene01BrandIntro: React.FC = () => {
  return <NeuraFlowIntroStage />;
};

// SCENE 02 — 00:06–00:12 (184f): iBanPay Kinetic Hook -> NeuraFlow Concentric Orbital Ring Stage
export const Scene02ProductHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const caretOn = Math.floor(frame / 12) % 2 === 0;
  const beatSwap = clampInterpolate(frame, [78, 106], [0, 1], theme.animation.ease.inOut);
  const beatAOpacity = 1 - beatSwap;
  const beatAScale = clampInterpolate(beatSwap, [0, 1], [1, 0.82]);

  const painCards = [
    { label: 'Surat Permohonan Fisik', tag: 'MANUAL', x: -560, y: -260, rot: -5, blur: 0 },
    { label: 'Absensi Kertas Harian', tag: 'TERPISAH', x: 560, y: -245, rot: 4, blur: 1 },
    { label: 'Spreadsheet Berulang', tag: 'SILO DATA', x: -545, y: 245, rot: 3.5, blur: 1 },
    { label: 'Pembimbing Belum Terdata', tag: 'LAMBAT', x: 545, y: 255, rot: -4, blur: 0 },
  ];

  const orbitalSatellites = [
    { label: 'Portal Kuota', angleOffsetDeg: -135 },
    { label: 'Seleksi Live', angleOffsetDeg: -20 },
    { label: 'Logbook Digital', angleOffsetDeg: 110 },
  ];

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="sapphire" showSpotlight gridOpacity={0.07} />

      <CameraRig zoomFrom={0.98} zoomTo={1.06} driftAmplitude={3}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          {/* BEAT A (0..104f): Kinetic typography + floating frosted pain cards */}
          {frame < 108 && (
            <AbsoluteFill
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                opacity: beatAOpacity,
                transform: `scale(${beatAScale})`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  width: 960,
                  height: 360,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(37, 99, 235, 0.36) 0%, rgba(56, 189, 248, 0.14) 52%, transparent 74%)',
                  filter: 'blur(28px)',
                  pointerEvents: 'none',
                }}
              />

              {painCards.map((c, idx) => {
                const p = animateSpring({ frame, fps, delay: idx * 4, config: SPRING_SNAPPY });
                const driftX = Math.sin((frame + idx * 14) * 0.03) * 8;
                const driftY = Math.cos((frame + idx * 18) * 0.025) * 6;
                const pushOut = 1 + beatSwap * 0.4;

                return (
                  <div
                    key={c.label}
                    style={{
                      position: 'absolute',
                      width: 345,
                      padding: '16px 22px',
                      borderRadius: 16,
                      background:
                        'linear-gradient(180deg, rgba(16, 36, 76, 0.78) 0%, rgba(6, 16, 38, 0.88) 100%)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      border: '1px solid rgba(148, 197, 255, 0.2)',
                      boxShadow: '0 20px 44px rgba(0, 0, 0, 0.52)',
                      transform: `translate3d(${c.x * pushOut + driftX}px, ${c.y * pushOut + driftY}px, 0) rotate(${c.rot}deg) scale(${0.86 + p * 0.14})`,
                      filter: c.blur > 0 ? `blur(${c.blur}px)` : undefined,
                      opacity: clampInterpolate(p, [0, 0.4], [0, 0.9]),
                      zIndex: 5,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: theme.typography.mono,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        color: '#7DD3FC',
                      }}
                    >
                      {c.tag}
                    </div>
                    <div
                      style={{
                        fontFamily: theme.typography.display,
                        fontSize: 21,
                        fontWeight: 700,
                        color: MAGKOM_PALETTE.white,
                        marginTop: 2,
                      }}
                    >
                      {c.label}
                    </div>
                  </div>
                );
              })}

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                  zIndex: 12,
                }}
              >
                <div
                  style={{
                    fontFamily: theme.typography.mono,
                    fontSize: 16.5,
                    fontWeight: 700,
                    letterSpacing: '0.22em',
                    color: '#7DD3FC',
                    opacity: clampInterpolate(frame, [4, 22], [0, 0.95]),
                    transform: `translate3d(0, ${clampInterpolate(frame, [4, 22], [14, 0], theme.animation.ease.out)}px, 0)`,
                  }}
                >
                  TRANSFORMASI TATA KELOLA MAGANG
                </div>

                <EditorialHeadline
                  segments={[{ text: 'Mengelola magang' }]}
                  delay={10}
                  staggerFrames={4}
                  fontSize={80}
                  align="center"
                />

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                  <EditorialHeadline
                    segments={[
                      { text: 'tidak harus' },
                      { text: 'rumit!', accent: 'ice', underline: true },
                    ]}
                    delay={22}
                    staggerFrames={4}
                    fontSize={88}
                    align="center"
                  />
                  <span
                    style={{
                      width: 4.5,
                      height: 66,
                      borderRadius: 2,
                      backgroundColor: '#BAE6FD',
                      boxShadow: '0 0 18px rgba(125, 211, 252, 0.75)',
                      opacity: frame >= 28 && frame < 86 && caretOn ? 1 : 0,
                    }}
                  />
                </div>
              </div>
            </AbsoluteFill>
          )}

          {/* BEAT B (82..184f): NeuraFlow-style concentric glowing orbital ring showcase */}
          {frame >= 82 && (
            <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', zIndex: 14 }}>
              <OrbitalRingStage
                startFrame={82}
                title="MAGKOM"
                subtitle="Satu Sistem Terpadu"
                satellites={orbitalSatellites}
              />
            </AbsoluteFill>
          )}

          <LightSweepOverlay startFrame={94} durationFrames={28} />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};

// SCENE 03 — 00:12–00:17 (164f): Full-Page Landing Scroll (Header -> Kuota -> Tahapan -> FAQ -> Footer)
export const Scene03CentralizedInfo: React.FC = () => {
  const frame = useCurrentFrame();
  const isLowerSection = frame >= 74;

  return (
    <AbsoluteFill>
      <VolumetricBackdrop variant="deep" showSpotlight gridOpacity={0.06} />

      <CameraRig zoomFrom={1.02} zoomTo={0.99} driftAmplitude={2}>
        <AbsoluteFill style={{ padding: '38px 80px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Centered minimal NeuraFlow-style editorial header */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 6,
              zIndex: 10,
              marginTop: 4,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#7DD3FC',
                  boxShadow: '0 0 16px rgba(125, 211, 252, 0.9)',
                }}
              />
              <KineticText
                text="PORTAL PUBLIK MAGKOM"
                mode="chars"
                delay={2}
                staggerFrames={1}
                travelY={14}
                style={{
                  fontFamily: theme.typography.mono,
                  fontSize: 16.5,
                  letterSpacing: '0.2em',
                  color: '#BAE6FD',
                  fontWeight: 700,
                }}
              />
            </div>

            <EditorialHeadline
              segments={[
                { text: 'Informasi kuota dalam' },
                { text: 'satu sistem.', accent: 'ice' },
              ]}
              delay={6}
              staggerFrames={3}
              fontSize={52}
              align="center"
            />
          </div>

          {/* Rising 3D Scrollable Landing Browser + Synced Pop-Out Satellite Cards */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
              zIndex: 6,
            }}
          >
            {/* Left pop-out satellite card */}
            <FloatingGlassBadge
              kicker={isLowerSection ? 'TAHAPAN & FAQ' : 'JENJANG & TIPE'}
              title={isLowerSection ? 'Alur Transparan' : 'SMK & Mahasiswa'}
              subtitle={isLowerSection ? 'Dari pendaftaran hingga surat selesai' : 'Individu maupun Tim (2–4)'}
              accent="ice"
              delay={18}
              fromX={-54}
              fromY={24}
              active
              style={{
                position: 'absolute',
                left: -178,
                top: 165,
                width: 266,
                zIndex: 20,
              }}
            />

            {/* Right pop-out satellite card */}
            <FloatingGlassBadge
              kicker={isLowerSection ? 'RESMI DISKOMINFO' : 'KETERSEDIAAN'}
              title={isLowerSection ? 'Kabupaten Sleman' : 'Kuota Real-Time'}
              subtitle={isLowerSection ? 'Portal terpadu publik hingga footer' : 'Per bidang & jurusan aktif'}
              accent="cyan"
              delay={24}
              fromX={54}
              fromY={24}
              active
              style={{
                position: 'absolute',
                right: -178,
                bottom: 136,
                width: 266,
                zIndex: 20,
              }}
            />

            <FloatingScreen3D
              primaryContent={
                <MagkomLandingScrollScreen
                  viewportWidth={1260}
                  viewportHeight={619}
                  durationFrames={164}
                />
              }
              alt="Portal Publik MAGKOM Full-Page Scroll"
              url="magkom.slemankab.go.id"
              width={1260}
              height={665}
              delay={4}
              rotateXFrom={10}
              rotateXTo={2}
              rotateYFrom={8}
              rotateYTo={-1.5}
              driftRotateY={2}
              driftRotateX={-1}
              translateXFrom={0}
              translateYFrom={120}
              translateYTo={0}
              innerScaleFrom={1}
              innerScaleTo={1}
              innerPanYFrom={0}
              innerPanYTo={0}
              rimColor="cyan"
              sweepFrameStart={22}
              headerBadge={
                <span
                  style={{
                    fontFamily: theme.typography.mono,
                    fontSize: 12.5,
                    color: '#7DD3FC',
                    fontWeight: 700,
                  }}
                >
                  {isLowerSection ? '● TAHAPAN & FOOTER' : '● KUOTA LIVE'}
                </span>
              }
            />
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
