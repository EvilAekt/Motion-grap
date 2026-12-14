import React from 'react';
import { Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import { animateSpring, SPRING_SNAPPY } from '../../animations/spring';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { MAGKOM_LOGIN_DEMO } from '../../data/magkom-90s-data';

export interface MagkomAuthLiveScreenProps {
  readonly mode?: 'login' | 'register' | 'login-to-register';
  readonly startFrame?: number;
  readonly registerSwitchFrame?: number;
  readonly loginSubmitFrame?: number;
  readonly clickFrame?: number;
  readonly animateFields?: boolean;
  readonly uploadProgress?: number;
  readonly scaleToWidth?: number;
}

interface PlexusNodeSeed {
  readonly bx: number;
  readonly by: number;
  readonly vx: number;
  readonly vy: number;
  readonly phase: number;
  readonly r: number;
  readonly isGold: boolean;
}

const PLEXUS_SEEDS: readonly PlexusNodeSeed[] = Array.from({ length: 26 }, (_, i) => {
  const bx = (((Math.sin(i * 12.9898 + 1.3) * 43758.5453) % 1) + 1) % 1;
  const by = (((Math.sin(i * 78.233 + 2.7) * 29431.123) % 1) + 1) % 1;
  return {
    bx: 24 + bx * 952,
    by: 20 + by * 584,
    vx: Math.cos(i * 1.9) * 18,
    vy: Math.sin(i * 2.3) * 14,
    phase: i * 0.75,
    r: i % 5 === 0 ? 3.2 : 2.1,
    isGold: i % 6 === 1,
  };
});

interface ConstellationNode {
  readonly label: string;
  readonly angleDeg: number;
  readonly labelDx: number;
  readonly labelDy: number;
  readonly anchor: 'start' | 'end' | 'middle';
}

const HEX_NODES: readonly ConstellationNode[] = [
  { label: 'Pembimbing', angleDeg: -120, labelDx: -10, labelDy: -8, anchor: 'end' },
  { label: 'Admin', angleDeg: -60, labelDx: 10, labelDy: -8, anchor: 'start' },
  { label: 'Tugas', angleDeg: 0, labelDx: 12, labelDy: 4, anchor: 'start' },
  { label: 'Logbook', angleDeg: 60, labelDx: 10, labelDy: 14, anchor: 'start' },
  { label: 'Kuota', angleDeg: 120, labelDx: -10, labelDy: 14, anchor: 'end' },
  { label: 'Peserta', angleDeg: 180, labelDx: -12, labelDy: 4, anchor: 'end' },
];

interface CarouselSlide {
  readonly title: string;
  readonly subtitle: string;
}

const CAROUSEL_SLIDES: readonly CarouselSlide[] = [
  {
    title: 'Daftar magang lebih mudah',
    subtitle:
      'Cek kuota, ajukan pendaftaran, dan ikuti prosesnya dari satu platform.',
  },
  {
    title: 'Kelola magang lebih terarah',
    subtitle:
      'Daftar, kerjakan tugas, dan kirim logbook dalam satu platform terpadu Dinas Kominfo Sleman.',
  },
  {
    title: 'Logbook mingguan lebih rapi',
    subtitle:
      'Catat kegiatan setiap minggu, kirim ke pembimbing, dan lihat statusnya langsung dari satu tempat.',
  },
];

const shortestAngularDiff = (a: number, b: number): number => {
  const diff = ((((a - b) % 360) + 540) % 360) - 180;
  return Math.abs(diff);
};

/**
 * Deterministic Remotion recreation of MAGKOM's live animated Login & Register pages:
 * - Outer dark-navy plexus constellation network
 * - Left panel: untouched Sleman crest, rotating radar sweep cone, 6-node pulsing ecosystem, & continuous 3-slide carousel
 * - Right panel: faithful Login ("Selamat datang" + typing + Captcha + Masuk) and/or Register Akun form
 */
export const MagkomAuthLiveScreen: React.FC<MagkomAuthLiveScreenProps> = ({
  mode = 'register',
  startFrame = 0,
  registerSwitchFrame = 56,
  loginSubmitFrame = 64,
  clickFrame = 66,
  animateFields = false,
  uploadProgress,
  scaleToWidth,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);

  // 1. Outer plexus nodes & edges
  const plexusPoints = PLEXUS_SEEDS.map((s) => ({
    x: s.bx + Math.sin(frame * 0.025 + s.phase) * s.vx,
    y: s.by + Math.cos(frame * 0.022 + s.phase) * s.vy,
    r: s.r,
    isGold: s.isGold,
  }));

  const plexusEdges: Array<{ x1: number; y1: number; x2: number; y2: number; opacity: number }> = [];
  for (let i = 0; i < plexusPoints.length; i++) {
    for (let j = i + 1; j < plexusPoints.length; j++) {
      const dx = plexusPoints[i].x - plexusPoints[j].x;
      const dy = plexusPoints[i].y - plexusPoints[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 175) {
        plexusEdges.push({
          x1: plexusPoints[i].x,
          y1: plexusPoints[i].y,
          x2: plexusPoints[j].x,
          y2: plexusPoints[j].y,
          opacity: (1 - dist / 175) * 0.28,
        });
      }
    }
  }

  // 2. Radar constellation geometry (center 170, 140 inside 340x280 SVG)
  const cx = 170;
  const cy = 140;
  const innerRadius = 78;
  const sweepDeg = (frame * 2.8 - 42 + 360) % 360;
  const coneSpanDeg = 38;
  const coneR = 128;

  const sweepRad = (sweepDeg * Math.PI) / 180;
  const trailRad = ((sweepDeg - coneSpanDeg) * Math.PI) / 180;
  const leadX = cx + Math.cos(sweepRad) * coneR;
  const leadY = cy + Math.sin(sweepRad) * coneR;
  const trailX = cx + Math.cos(trailRad) * coneR;
  const trailY = cy + Math.sin(trailRad) * coneR;
  const conePath = `M ${cx} ${cy} L ${trailX.toFixed(1)} ${trailY.toFixed(1)} A ${coneR} ${coneR} 0 0 1 ${leadX.toFixed(1)} ${leadY.toFixed(1)} Z`;

  const hexPoints = HEX_NODES.map((n) => {
    const rad = (n.angleDeg * Math.PI) / 180;
    const x = cx + Math.cos(rad) * innerRadius;
    const y = cy + Math.sin(rad) * innerRadius;
    const angularDist = shortestAngularDiff(sweepDeg, (n.angleDeg + 360) % 360);
    const glow = clampInterpolate(angularDist, [0, 44], [1, 0]);
    return { ...n, x, y, rad, glow };
  });

  const outerVertices = Array.from({ length: 7 }, (_, i) => {
    const baseAngle = (i * 360) / 7 - 95;
    const rad = (baseAngle * Math.PI) / 180;
    const r = 122 + Math.sin(frame * 0.03 + i * 1.4) * 6;
    return {
      x: cx + Math.cos(rad) * r,
      y: cy + Math.sin(rad) * r,
    };
  });

  const hubPulse = 1 + Math.sin(frame * 0.14) * 0.1;

  // 3. Continuous 3-slide seamless bottom text carousel
  const slideWidth = 352;
  const cyclePeriod = 60; // hold 44f, ease transition 16f per slide
  const slideIdxRaw = Math.floor(localFrame / cyclePeriod);
  const slideInCycle = localFrame % cyclePeriod;
  const transT = clampInterpolate(slideInCycle, [44, cyclePeriod], [0, 1], EASE_IN_OUT_QUART);
  const continuousSlidePos = (slideIdxRaw % CAROUSEL_SLIDES.length) + transT;
  const activeSlideMod = Math.round(continuousSlidePos) % CAROUSEL_SLIDES.length;
  const loopedSlides = [...CAROUSEL_SLIDES, CAROUSEL_SLIDES[0]];

  // 4. Dual-mode Login -> Register switch state
  const switchT =
    mode === 'login-to-register'
      ? clampInterpolate(localFrame, [registerSwitchFrame, registerSwitchFrame + 16], [0, 1], EASE_IN_OUT_QUART)
      : mode === 'register'
        ? 1
        : 0;
  const showLoginLayer = switchT < 0.99;
  const showRegisterLayer = switchT > 0.01;

  // 5. Login form interactive typing & controls (runs on localFrame)
  const caretBlink = Math.floor(localFrame / 8) % 2 === 0;
  const emailFocus = localFrame >= 4 && localFrame < 26;
  const emailCharCount = Math.round(clampInterpolate(localFrame, [6, 24], [0, MAGKOM_LOGIN_DEMO.email.length]));
  const emailText = MAGKOM_LOGIN_DEMO.email.slice(0, emailCharCount);

  const passFocus = localFrame >= 26 && localFrame < 42;
  const passCharCount = Math.round(clampInterpolate(localFrame, [27, 39], [0, MAGKOM_LOGIN_DEMO.passwordDots.length]));
  const passText = MAGKOM_LOGIN_DEMO.passwordDots.slice(0, passCharCount);

  const rememberChecked = localFrame >= 35;
  const rememberPop = animateSpring({ frame: localFrame, fps, delay: 35, config: SPRING_SNAPPY });

  const captchaSpinDeg = clampInterpolate(localFrame, [38, 50], [0, 360], EASE_OUT_EXPO);
  const captchaFocus = localFrame >= 42 && localFrame < 58;
  const captchaCharCount = Math.round(clampInterpolate(localFrame, [43, 55], [0, MAGKOM_LOGIN_DEMO.captchaCode.length]));
  const captchaTyped = MAGKOM_LOGIN_DEMO.captchaCode.slice(0, captchaCharCount);

  const loginSubmitted = mode === 'login' && localFrame >= loginSubmitFrame;
  const masukPressScale =
    mode === 'login' && localFrame >= loginSubmitFrame && localFrame <= loginSubmitFrame + 8
      ? localFrame <= loginSubmitFrame + 4
        ? clampInterpolate(localFrame, [loginSubmitFrame, loginSubmitFrame + 4], [1, 0.96])
        : clampInterpolate(localFrame, [loginSubmitFrame + 4, loginSubmitFrame + 8], [0.96, 1])
      : 1;
  const masukSheenX = clampInterpolate(localFrame % 96, [18, 56], [-120, 420], EASE_OUT_EXPO);
  const daftarHighlight =
    mode === 'login-to-register' && localFrame >= registerSwitchFrame - 14 && localFrame <= registerSwitchFrame + 4;

  // 6. Register panel Individu -> Tim toggle microinteraction
  const regBaseFrame = mode === 'login-to-register' ? frame : localFrame;
  const regLocalFrame =
    mode === 'login-to-register'
      ? Math.max(0, localFrame - (registerSwitchFrame + 6))
      : localFrame;
  const toggleSpring = animateSpring({
    frame: regBaseFrame,
    fps,
    delay: clickFrame,
    config: SPRING_SNAPPY,
  });
  const isTeamActive = regBaseFrame >= clickFrame;
  const toggleGlow =
    regBaseFrame >= clickFrame && regBaseFrame <= clickFrame + 22
      ? clampInterpolate(regBaseFrame, [clickFrame, clickFrame + 6, clickFrame + 22], [0, 1, 0])
      : 0;
  const teamPressScale =
    regBaseFrame >= clickFrame && regBaseFrame <= clickFrame + 8
      ? regBaseFrame <= clickFrame + 4
        ? clampInterpolate(regBaseFrame, [clickFrame, clickFrame + 4], [1, 0.96])
        : clampInterpolate(regBaseFrame, [clickFrame + 4, clickFrame + 8], [0.96, 1])
      : 1;

  const scaleFactor = scaleToWidth ? scaleToWidth / 1000 : 1;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 30% 20%, #0A2558 0%, #031331 55%, #020C22 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 1000,
          height: 624,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: scaleFactor !== 1 ? `scale(${scaleFactor})` : undefined,
          transformOrigin: 'center center',
          flexShrink: 0,
        }}
      >
        {/* Outer Animated Plexus Background */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1000 624"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {plexusEdges.map((edge, idx) => (
            <line
              key={`pe-${idx}`}
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke={`rgba(148, 197, 255, ${edge.opacity.toFixed(3)})`}
              strokeWidth={1}
            />
          ))}
          {plexusPoints.map((pt, idx) => (
            <circle
              key={`pn-${idx}`}
              cx={pt.x}
              cy={pt.y}
              r={pt.r}
              fill={pt.isGold ? MAGKOM_PALETTE.gold : 'rgba(226, 238, 255, 0.78)'}
            />
          ))}
        </svg>

        {/* Centered Split Auth Card */}
        <div
          style={{
            width: 816,
            height: 556,
            borderRadius: 18,
            overflow: 'hidden',
            display: 'flex',
            boxShadow:
              '0 28px 64px rgba(0, 0, 0, 0.58), 0 0 42px rgba(37, 99, 235, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            zIndex: 2,
          }}
        >
          {/* LEFT PANEL — Animated Blue Gradient + Radar Ecosystem + Continuous 3-Slide Carousel */}
          <div
            style={{
              flex: 1,
              background:
                'linear-gradient(155deg, #2744A5 0%, #16327C 48%, #0E2666 100%)',
              padding: '22px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top-left untouched Sleman crest + MAGKOM title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, zIndex: 3 }}>
              <div
                style={{
                  borderRadius: 5,
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.45)',
                  flexShrink: 0,
                }}
              >
                <Img
                  src={staticFile('magkom/branding/sleman-crest.jpg')}
                  alt="Lambang Kabupaten Sleman"
                  style={{ height: 34, width: 'auto', display: 'block' }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: MAGKOM_THEME.typography.display,
                    fontSize: 16,
                    fontWeight: 800,
                    color: MAGKOM_PALETTE.white,
                    lineHeight: 1.05,
                    letterSpacing: '0.02em',
                  }}
                >
                  MAGKOM
                </div>
                <div
                  style={{
                    fontFamily: MAGKOM_THEME.typography.mono,
                    fontSize: 9,
                    fontWeight: 700,
                    color: MAGKOM_PALETTE.gold,
                    letterSpacing: '0.07em',
                    marginTop: 2,
                  }}
                >
                  DINAS KOMINFO KAB. SLEMAN
                </div>
              </div>
            </div>

            {/* Center Animated Radar & 6-Node Constellation */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: -6,
                marginBottom: -6,
              }}
            >
              <svg width="340" height="280" viewBox="0 0 340 280">
                <defs>
                  <radialGradient id="magkomRadarCone" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={MAGKOM_PALETTE.gold} stopOpacity="0.34" />
                    <stop offset="65%" stopColor="#E2E8F0" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.03" />
                  </radialGradient>
                  <radialGradient id="magkomHubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={MAGKOM_PALETTE.gold} stopOpacity="0.6" />
                    <stop offset="100%" stopColor={MAGKOM_PALETTE.gold} stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Concentric rings */}
                <circle cx={cx} cy={cy} r={44} fill="none" stroke="rgba(255, 195, 0, 0.42)" strokeWidth={1.1} />
                <circle cx={cx} cy={cy} r={innerRadius} fill="none" stroke="rgba(255, 255, 255, 0.16)" strokeWidth={1} />
                <circle cx={cx} cy={cy} r={114} fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth={0.9} />

                {/* Outer mesh polygon + subtle spokes */}
                {outerVertices.map((ov, idx) => {
                  const next = outerVertices[(idx + 1) % outerVertices.length];
                  const hexTarget = hexPoints[idx % hexPoints.length];
                  return (
                    <g key={`ov-${idx}`}>
                      <line x1={ov.x} y1={ov.y} x2={next.x} y2={next.y} stroke="rgba(255, 255, 255, 0.16)" strokeWidth={0.9} />
                      <line x1={ov.x} y1={ov.y} x2={hexTarget.x} y2={hexTarget.y} stroke="rgba(255, 255, 255, 0.12)" strokeWidth={0.8} />
                      <circle cx={ov.x} cy={ov.y} r={2} fill="rgba(255, 255, 255, 0.42)" />
                    </g>
                  );
                })}

                {/* Animated white pulses gliding along outer polygon edges */}
                {[0, 2, 4].map((edgeIdx) => {
                  const a = outerVertices[edgeIdx];
                  const b = outerVertices[(edgeIdx + 1) % outerVertices.length];
                  const t = (frame * 0.018 + edgeIdx * 0.31) % 1;
                  const tEnd = Math.min(1, t + 0.11);
                  return (
                    <line
                      key={`op-${edgeIdx}`}
                      x1={a.x + (b.x - a.x) * t}
                      y1={a.y + (b.y - a.y) * t}
                      x2={a.x + (b.x - a.x) * tEnd}
                      y2={a.y + (b.y - a.y) * tEnd}
                      stroke="rgba(255, 255, 255, 0.72)"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Hexagon edges & radial spokes */}
                {hexPoints.map((pt, idx) => {
                  const next = hexPoints[(idx + 1) % hexPoints.length];
                  const pulseT = (frame * 0.028 + idx * 0.17) % 1;
                  const rStart = 15 + pulseT * 52;
                  const rEnd = rStart + 10;
                  return (
                    <g key={`spoke-${pt.label}`}>
                      <line x1={pt.x} y1={pt.y} x2={next.x} y2={next.y} stroke="rgba(255, 255, 255, 0.24)" strokeWidth={1} />
                      <line x1={cx} y1={cy} x2={pt.x} y2={pt.y} stroke="rgba(255, 255, 255, 0.16)" strokeWidth={0.9} />
                      <line
                        x1={cx + Math.cos(pt.rad) * rStart}
                        y1={cy + Math.sin(pt.rad) * rStart}
                        x2={cx + Math.cos(pt.rad) * rEnd}
                        y2={cy + Math.sin(pt.rad) * rEnd}
                        stroke={MAGKOM_PALETTE.gold}
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        opacity={0.9}
                      />
                    </g>
                  );
                })}

                {/* Rotating Radar Sweep Cone */}
                <path d={conePath} fill="url(#magkomRadarCone)" />
                <line x1={cx} y1={cy} x2={leadX} y2={leadY} stroke="rgba(255, 224, 120, 0.7)" strokeWidth={1.2} />

                {/* 6 Ecosystem Nodes with Radar Sweep Glow */}
                {hexPoints.map((pt) => (
                  <g key={`node-${pt.label}`}>
                    {pt.glow > 0.05 && (
                      <circle cx={pt.x} cy={pt.y} r={8 + pt.glow * 5} fill={MAGKOM_PALETTE.gold} opacity={pt.glow * 0.32} />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={4.2 + pt.glow * 1.6}
                      fill={pt.glow > 0.45 ? MAGKOM_PALETTE.goldBright : MAGKOM_PALETTE.white}
                    />
                    <text
                      x={pt.x + pt.labelDx}
                      y={pt.y + pt.labelDy}
                      textAnchor={pt.anchor}
                      fill={MAGKOM_PALETTE.white}
                      opacity={0.78 + pt.glow * 0.22}
                      fontFamily={MAGKOM_THEME.typography.body}
                      fontSize={10}
                      fontWeight={pt.glow > 0.35 ? 700 : 500}
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}

                {/* Central Pulsing Hub */}
                <circle cx={cx} cy={cy} r={20 * hubPulse} fill="url(#magkomHubGlow)" />
                <circle cx={cx} cy={cy} r={9.5 * hubPulse} fill={MAGKOM_PALETTE.gold} />
                <circle cx={cx} cy={cy} r={4} fill="#0E2666" />
              </svg>
            </div>

            {/* Bottom Continuous 3-Slide Text Carousel + 3 Indicator Pills */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: slideWidth,
                  overflow: 'hidden',
                  maskImage: 'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    width: slideWidth * loopedSlides.length,
                    transform: `translate3d(${-continuousSlidePos * slideWidth}px, 0, 0)`,
                  }}
                >
                  {loopedSlides.map((slide, sIdx) => (
                    <div
                      key={`${slide.title}-${sIdx}`}
                      style={{
                        width: slideWidth,
                        flexShrink: 0,
                        textAlign: 'center',
                        padding: '0 6px',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: MAGKOM_THEME.typography.display,
                          fontSize: 19,
                          fontWeight: 700,
                          color: MAGKOM_PALETTE.white,
                          lineHeight: 1.2,
                        }}
                      >
                        {slide.title}
                      </div>
                      <div
                        style={{
                          fontFamily: MAGKOM_THEME.typography.body,
                          fontSize: 10.5,
                          color: 'rgba(226, 232, 240, 0.85)',
                          lineHeight: 1.45,
                          marginTop: 5,
                        }}
                      >
                        {slide.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Carousel Indicator Bars */}
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                {CAROUSEL_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlideMod;
                  return (
                    <div
                      key={`ind-${slide.title}`}
                      style={{
                        width: isActive ? 32 : 22,
                        height: 3.5,
                        borderRadius: 999,
                        backgroundColor: isActive ? MAGKOM_PALETTE.gold : 'rgba(255, 255, 255, 0.28)',
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL — Authentic Login and/or Register Form */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* LOGIN LAYER ("Selamat datang" — matching 2026-12-11 14-38-27.mp4) */}
            {showLoginLayer && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  padding: '26px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: 1 - switchT,
                  transform: `translate3d(${-switchT * 28}px, 0, 0)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MAGKOM_THEME.typography.display,
                      fontSize: 24,
                      fontWeight: 800,
                      color: '#0F2D5E',
                      lineHeight: 1.15,
                    }}
                  >
                    {MAGKOM_LOGIN_DEMO.heading}
                  </div>
                  <div
                    style={{
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 11,
                      color: '#475569',
                      marginTop: 4,
                      lineHeight: 1.4,
                    }}
                  >
                    {MAGKOM_LOGIN_DEMO.subtitle}
                  </div>
                </div>

                {/* Email & Password Fields */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  <div>
                    <div
                      style={{
                        fontFamily: MAGKOM_THEME.typography.body,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: '#0F2D5E',
                        marginBottom: 4,
                      }}
                    >
                      Email
                    </div>
                    <div
                      style={{
                        height: 35,
                        borderRadius: 9,
                        border: emailFocus
                          ? '1.5px solid #2563EB'
                          : emailCharCount === MAGKOM_LOGIN_DEMO.email.length
                            ? '1px solid #38BDF8'
                            : '1px solid #CBD5E1',
                        backgroundColor: emailFocus ? '#F8FAFF' : '#FFFFFF',
                        boxShadow: emailFocus ? '0 0 0 3px rgba(37, 99, 235, 0.14)' : undefined,
                        padding: '0 12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontFamily: MAGKOM_THEME.typography.body,
                        fontSize: 11,
                        fontWeight: emailCharCount > 0 ? 600 : 400,
                        color: emailCharCount > 0 ? '#0F2D5E' : '#94A3B8',
                      }}
                    >
                      <span>
                        {emailCharCount > 0 ? emailText : 'nama@email.com'}
                        {emailFocus && caretBlink && (
                          <span style={{ color: '#2563EB', fontWeight: 700 }}>|</span>
                        )}
                      </span>
                      {emailCharCount === MAGKOM_LOGIN_DEMO.email.length && (
                        <span style={{ fontSize: 11, fontWeight: 700, color: '#2563EB' }}>✓</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: MAGKOM_THEME.typography.body,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: '#0F2D5E',
                        marginBottom: 4,
                      }}
                    >
                      Kata sandi
                    </div>
                    <div
                      style={{
                        height: 35,
                        borderRadius: 9,
                        border: passFocus
                          ? '1.5px solid #2563EB'
                          : passCharCount === MAGKOM_LOGIN_DEMO.passwordDots.length
                            ? '1px solid #38BDF8'
                            : '1px solid #CBD5E1',
                        backgroundColor: passFocus ? '#F8FAFF' : '#FFFFFF',
                        boxShadow: passFocus ? '0 0 0 3px rgba(37, 99, 235, 0.14)' : undefined,
                        padding: '0 12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontFamily: MAGKOM_THEME.typography.body,
                        fontSize: 11.5,
                        color: passCharCount > 0 ? '#0F2D5E' : '#94A3B8',
                      }}
                    >
                      <span>
                        {passCharCount > 0 ? passText : 'Masukkan kata sandi'}
                        {passFocus && caretBlink && (
                          <span style={{ color: '#2563EB', fontWeight: 700 }}>|</span>
                        )}
                      </span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2">
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </div>
                  </div>

                  {/* Remember Me + Forgot Password */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: 4,
                          border: rememberChecked ? '1.5px solid #02275D' : '1.5px solid #94A3B8',
                          backgroundColor: rememberChecked ? '#02275D' : '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transform: rememberChecked ? `scale(${0.86 + rememberPop * 0.14})` : 'scale(1)',
                        }}
                      >
                        {rememberChecked && (
                          <span style={{ color: '#FFFFFF', fontSize: 9, fontWeight: 800, lineHeight: 1 }}>✓</span>
                        )}
                      </div>
                      <span style={{ fontFamily: MAGKOM_THEME.typography.body, fontSize: 10.5, color: '#334155', fontWeight: 500 }}>
                        Ingat saya
                      </span>
                    </div>
                    <span style={{ fontFamily: MAGKOM_THEME.typography.body, fontSize: 10.5, color: '#2563EB', fontWeight: 600 }}>
                      Lupa kata sandi?
                    </span>
                  </div>

                  {/* Security Verification Code (CAPTCHA) */}
                  <div>
                    <div
                      style={{
                        fontFamily: MAGKOM_THEME.typography.body,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: '#0F2D5E',
                        marginBottom: 4,
                      }}
                    >
                      Kode verifikasi keamanan <span style={{ color: '#2563EB' }}>*</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      {/* CAPTCHA Display Box */}
                      <div
                        style={{
                          width: 118,
                          height: 36,
                          borderRadius: 8,
                          backgroundColor: '#F1F5F9',
                          border: '1px solid #CBD5E1',
                          position: 'relative',
                          overflow: 'hidden',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: MAGKOM_THEME.typography.mono,
                          fontSize: 14,
                          fontWeight: 800,
                          letterSpacing: '0.16em',
                          color: '#0F2D5E',
                          flexShrink: 0,
                        }}
                      >
                        <svg width="118" height="36" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                          <line x1="8" y1="28" x2="110" y2="8" stroke="rgba(37, 99, 235, 0.25)" strokeWidth="1.2" />
                          <line x1="12" y1="10" x2="104" y2="30" stroke="rgba(14, 165, 233, 0.28)" strokeWidth="1" />
                        </svg>
                        <span>{MAGKOM_LOGIN_DEMO.captchaSpaced}</span>
                      </div>

                      {/* Refresh Captcha Blue Button */}
                      <div
                        style={{
                          width: 34,
                          height: 36,
                          borderRadius: 8,
                          backgroundColor: '#02275D',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ transform: `rotate(${captchaSpinDeg}deg)` }}
                        >
                          <polyline points="23 4 23 10 17 10" />
                          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                        </svg>
                      </div>

                      {/* Security Code Input */}
                      <div
                        style={{
                          flex: 1,
                          height: 36,
                          borderRadius: 8,
                          border: captchaFocus
                            ? '1.5px solid #2563EB'
                            : captchaCharCount === MAGKOM_LOGIN_DEMO.captchaCode.length
                              ? '1px solid #38BDF8'
                              : '1px solid #CBD5E1',
                          backgroundColor: captchaFocus ? '#F8FAFF' : '#FFFFFF',
                          boxShadow: captchaFocus ? '0 0 0 3px rgba(37, 99, 235, 0.14)' : undefined,
                          padding: '0 10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontFamily: MAGKOM_THEME.typography.mono,
                          fontSize: 11.5,
                          fontWeight: captchaCharCount > 0 ? 700 : 400,
                          color: captchaCharCount > 0 ? '#0F2D5E' : '#94A3B8',
                        }}
                      >
                        <span>
                          {captchaCharCount > 0 ? captchaTyped : 'Security code'}
                          {captchaFocus && caretBlink && (
                            <span style={{ color: '#2563EB', fontWeight: 700 }}>|</span>
                          )}
                        </span>
                        {captchaCharCount === MAGKOM_LOGIN_DEMO.captchaCode.length && (
                          <span style={{ fontSize: 10.5, fontWeight: 700, color: '#2563EB' }}>✓</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Masuk CTA + Google Button + Footer Link */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div
                    style={{
                      position: 'relative',
                      height: 38,
                      borderRadius: 9,
                      background: loginSubmitted
                        ? 'linear-gradient(135deg, #0284C7 0%, #2563EB 100%)'
                        : 'linear-gradient(135deg, #02275D 0%, #0D3A82 100%)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 12.5,
                      fontWeight: 700,
                      overflow: 'hidden',
                      transform: `scale(${masukPressScale})`,
                      boxShadow: loginSubmitted
                        ? '0 8px 22px rgba(56, 189, 248, 0.45)'
                        : '0 6px 16px rgba(2, 39, 93, 0.28)',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        width: 68,
                        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.24), transparent)',
                        transform: `translate3d(${masukSheenX}px, 0, 0) skewX(-22deg)`,
                        pointerEvents: 'none',
                      }}
                    />
                    <span>{loginSubmitted ? '✓ Terautentikasi • Portal Aktif' : 'Masuk'}</span>
                  </div>

                  <div
                    style={{
                      height: 36,
                      borderRadius: 9,
                      border: '1px solid #CBD5E1',
                      backgroundColor: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: '#1E293B',
                    }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        background: '#EFF6FF',
                        border: '1px solid #93C5FD',
                        color: '#2563EB',
                        fontWeight: 800,
                        fontSize: 10.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      G
                    </span>
                    <span>Masuk dengan Google</span>
                  </div>

                  <div
                    style={{
                      textAlign: 'center',
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 10.5,
                      color: '#64748B',
                      marginTop: 2,
                    }}
                  >
                    Belum punya akun magang?{' '}
                    <span
                      style={{
                        color: daftarHighlight ? '#2563EB' : '#02275D',
                        fontWeight: 800,
                        padding: '2px 6px',
                        borderRadius: 6,
                        backgroundColor: daftarHighlight ? '#EFF6FF' : 'transparent',
                        boxShadow: daftarHighlight ? '0 0 0 1.5px rgba(37, 99, 235, 0.45)' : undefined,
                      }}
                    >
                      Daftar
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* REGISTER AKUN LAYER */}
            {showRegisterLayer && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  padding: '22px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: switchT,
                  transform: `translate3d(${(1 - switchT) * 28}px, 0, 0)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MAGKOM_THEME.typography.display,
                      fontSize: 22,
                      fontWeight: 800,
                      color: MAGKOM_PALETTE.deepNavy,
                      lineHeight: 1.15,
                    }}
                  >
                    Register Akun
                  </div>
                  <div
                    style={{
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 10.5,
                      color: '#475569',
                      marginTop: 4,
                      lineHeight: 1.35,
                    }}
                  >
                    Daftarkan akun Anda untuk memulai proses seleksi magang di Dinas Kominfo.
                  </div>
                </div>

                {/* Tipe Pendaftaran Magang Segmented Control */}
                <div>
                  <div
                    style={{
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 10,
                      fontWeight: 700,
                      color: MAGKOM_PALETTE.deepNavy,
                      marginBottom: 5,
                    }}
                  >
                    Tipe Pendaftaran Magang
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      backgroundColor: '#F1F5F9',
                      borderRadius: 10,
                      padding: 3,
                      gap: 4,
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        padding: '7px 8px',
                        borderRadius: 8,
                        textAlign: 'center',
                        fontFamily: MAGKOM_THEME.typography.body,
                        fontSize: 10.5,
                        fontWeight: 700,
                        backgroundColor: !isTeamActive ? '#FFFFFF' : 'transparent',
                        color: !isTeamActive ? MAGKOM_PALETTE.deepNavy : '#475569',
                        border: !isTeamActive
                          ? `1.5px solid ${MAGKOM_PALETTE.deepNavy}`
                          : '1.5px solid transparent',
                        boxShadow: !isTeamActive ? '0 2px 6px rgba(2, 39, 93, 0.12)' : 'none',
                      }}
                    >
                      Individu (1 Orang)
                    </div>

                    <div
                      style={{
                        flex: 1,
                        padding: '7px 8px',
                        borderRadius: 8,
                        textAlign: 'center',
                        fontFamily: MAGKOM_THEME.typography.body,
                        fontSize: 10.5,
                        fontWeight: 700,
                        backgroundColor: isTeamActive ? '#FFFFFF' : 'transparent',
                        color: isTeamActive ? MAGKOM_PALETTE.deepNavy : '#475569',
                        border: isTeamActive
                          ? `1.5px solid ${MAGKOM_PALETTE.deepNavy}`
                          : '1.5px solid transparent',
                        boxShadow: isTeamActive
                          ? `0 2px 8px rgba(2, 39, 93, 0.16), 0 0 ${Math.round(toggleGlow * 14)}px rgba(255, 195, 0, ${toggleGlow * 0.65})`
                          : 'none',
                        transform: `scale(${teamPressScale * (isTeamActive ? 0.99 + toggleSpring * 0.01 : 1)})`,
                      }}
                    >
                      Tim (2–4 Orang)
                    </div>
                  </div>
                </div>

                {/* Identitas Akun Calon Peserta Inputs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <div
                    style={{
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 10,
                      fontWeight: 700,
                      color: MAGKOM_PALETTE.deepNavy,
                    }}
                  >
                    Identitas Akun Calon Peserta
                  </div>

                  {[
                    { label: 'Full name', filled: 'Tim Inovasi Smart Sleman', hint: null },
                    { label: 'Email', filled: 'tim.smart@ugm.ac.id', hint: 'Gunakan email aktif untuk verifikasi berkas dan notifikasi seleksi.' },
                    { label: 'No', filled: '0812-3456-7890', hint: 'Nomor WhatsApp aktif untuk koordinasi dan informasi seleksi.' },
                    { label: 'Password', filled: '••••••••••••', hint: 'Minimal 8 karakter kombinasi huruf dan angka.' },
                    { label: 'Confirm password', filled: '••••••••••••', hint: 'Masukkan ulang kata sandi yang sama untuk konfirmasi.' },
                  ].map((field, fIdx) => {
                    const fieldReveal = animateFields
                      ? animateSpring({ frame: regLocalFrame, fps, delay: 4 + fIdx * 4, config: SPRING_SNAPPY })
                      : 1;
                    const fillStart = clickFrame + 6 + fIdx * 5;
                    const typeChars = Math.round(
                      clampInterpolate(regBaseFrame, [fillStart, fillStart + 10], [0, field.filled.length])
                    );
                    const isFilled = animateFields && regBaseFrame >= fillStart + 10;
                    const isTyping = animateFields && regBaseFrame >= fillStart && regBaseFrame < fillStart + 10;
                    return (
                      <div
                        key={field.label}
                        style={{
                          opacity: clampInterpolate(fieldReveal, [0, 0.4], [0, 1]),
                          transform: `translate3d(${clampInterpolate(fieldReveal, [0, 1], [16, 0])}px, 0, 0)`,
                        }}
                      >
                        <div
                          style={{
                            height: 30,
                            borderRadius: 8,
                            border: isTyping
                              ? '1.5px solid #2563EB'
                              : isFilled
                                ? '1px solid #38BDF8'
                                : '1px solid #CBD5E1',
                            backgroundColor: isFilled || isTyping ? '#F8FAFF' : '#FFFFFF',
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontFamily: MAGKOM_THEME.typography.body,
                            fontSize: 10.5,
                            fontWeight: isFilled || isTyping ? 600 : 400,
                            color: isFilled || isTyping ? '#0F2D5E' : '#64748B',
                          }}
                        >
                          <span>
                            {typeChars > 0 ? field.filled.slice(0, typeChars) : field.label}
                            {isTyping && caretBlink && <span style={{ color: '#2563EB' }}>|</span>}
                          </span>
                          {isFilled && (
                            <span style={{ fontSize: 10, fontWeight: 700, color: '#2563EB' }}>✓</span>
                          )}
                        </div>
                        {field.hint && (
                          <div
                            style={{
                              fontFamily: MAGKOM_THEME.typography.body,
                              fontSize: 8.5,
                              color: '#64748B',
                              marginTop: 2,
                            }}
                          >
                            {field.hint}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {uploadProgress !== undefined && (
                    <div
                      style={{
                        marginTop: 2,
                        height: 4,
                        borderRadius: 999,
                        backgroundColor: '#E2E8F0',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.max(0, Math.min(100, uploadProgress))}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #2563EB, #38BDF8)',
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Informasi Pendidikan & Pilihan Jurusan */}
                <div>
                  <div
                    style={{
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 10,
                      fontWeight: 700,
                      color: MAGKOM_PALETTE.deepNavy,
                      marginBottom: 4,
                    }}
                  >
                    Informasi Pendidikan &amp; Pilihan Jurusan
                  </div>
                  <div
                    style={{
                      height: 30,
                      borderRadius: 8,
                      border: regBaseFrame >= clickFrame + 32 ? '1px solid #2563EB' : '1px solid #CBD5E1',
                      backgroundColor: regBaseFrame >= clickFrame + 32 ? '#F8FAFF' : '#FFFFFF',
                      padding: '0 10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: MAGKOM_THEME.typography.body,
                      fontSize: 10.5,
                      fontWeight: regBaseFrame >= clickFrame + 32 ? 600 : 400,
                      color: regBaseFrame >= clickFrame + 32 ? '#0F2D5E' : '#334155',
                    }}
                  >
                    <span>
                      {regBaseFrame >= clickFrame + 32
                        ? 'November 2026 • Teknik Komputer & Jaringan'
                        : '-- Pilih Periode Bulan Magang --'}
                    </span>
                    <span style={{ fontSize: 10, color: '#64748B' }}>▾</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
