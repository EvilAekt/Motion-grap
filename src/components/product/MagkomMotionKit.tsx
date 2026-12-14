import React from 'react';
import { Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import {
  animateSpring,
  SPRING_OVERSHOOT,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../../animations/spring';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { AnimatedCounter } from '../charts/AnimatedCounter';
import { ProgressRing } from '../charts/ProgressRing';

const theme = MAGKOM_THEME;

export interface ConvergingParticlesProps {
  readonly startFrame?: number;
  readonly durationFrames?: number;
  readonly count?: number;
  readonly centerX?: number;
  readonly centerY?: number;
  readonly mode?: 'converge' | 'burst';
  readonly radius?: number;
}

/**
 * Deterministic luminous particle vortex converging into or bursting from a focal center.
 */
export const ConvergingParticles: React.FC<ConvergingParticlesProps> = ({
  startFrame = 0,
  durationFrames = 48,
  count = 42,
  centerX = 960,
  centerY = 540,
  mode = 'converge',
  radius = 680,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > startFrame + durationFrames + 6) {
    return null;
  }

  const rawT = clampInterpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    EASE_IN_OUT_QUART
  );
  const progress = mode === 'converge' ? rawT : 1 - rawT;

  const particles = Array.from({ length: count }, (_, idx) => {
    const seedAngle = ((idx * 137.508) % 360) * (Math.PI / 180);
    const seedDist = 0.42 + ((idx * 0.6180339) % 0.58);
    const swirl = (1 - progress) * 0.9 * (idx % 2 === 0 ? 1 : -1);
    const curRadius = radius * seedDist * (1 - progress);
    const angle = seedAngle + swirl;
    const x = centerX + Math.cos(angle) * curRadius;
    const y = centerY + Math.sin(angle) * curRadius * 0.72;
    const size = 3 + (idx % 4) * 1.8;
    const isCyan = idx % 3 !== 0;
    const fadeEdge = clampInterpolate(rawT, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
    return { idx, x, y, size, isCyan, fadeEdge };
  });

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 18 }}
    >
      {particles.map((pt) => (
        <g key={pt.idx} opacity={pt.fadeEdge}>
          <circle
            cx={pt.x}
            cy={pt.y}
            r={pt.size * 2.2}
            fill={pt.isCyan ? 'rgba(56, 189, 248, 0.24)' : 'rgba(37, 99, 235, 0.28)'}
          />
          <circle
            cx={pt.x}
            cy={pt.y}
            r={pt.size}
            fill={pt.isCyan ? '#BAE6FD' : '#60A5FA'}
          />
        </g>
      ))}
    </svg>
  );
};

export interface GlowingDataPathwayProps {
  readonly x1: number;
  readonly y1: number;
  readonly cx1?: number;
  readonly cy1?: number;
  readonly cx2?: number;
  readonly cy2?: number;
  readonly x2: number;
  readonly y2: number;
  readonly startFrame?: number;
  readonly drawDuration?: number;
  readonly color?: string;
  readonly showPulses?: boolean;
  readonly strokeWidth?: number;
}

const cubicBezierAt = (
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
): number => {
  const mt = 1 - t;
  return (
    mt * mt * mt * p0 +
    3 * mt * mt * t * p1 +
    3 * mt * t * t * p2 +
    t * t * t * p3
  );
};

/**
 * SVG Bezier connector with animated stroke-dashoffset draw-on and traveling luminous packets.
 */
export const GlowingDataPathway: React.FC<GlowingDataPathwayProps> = ({
  x1,
  y1,
  cx1,
  cy1,
  cx2,
  cy2,
  x2,
  y2,
  startFrame = 0,
  drawDuration = 28,
  color = '#38BDF8',
  showPulses = true,
  strokeWidth = 2.6,
}) => {
  const frame = useCurrentFrame();
  const c1x = cx1 ?? x1 + (x2 - x1) * 0.45;
  const c1y = cy1 ?? y1;
  const c2x = cx2 ?? x1 + (x2 - x1) * 0.55;
  const c2y = cy2 ?? y2;

  const drawProgress = clampInterpolate(
    frame,
    [startFrame, startFrame + drawDuration],
    [0, 1],
    EASE_OUT_EXPO
  );
  if (drawProgress <= 0.01) {
    return null;
  }

  const approxLen = Math.hypot(x2 - x1, y2 - y1) * 1.35 + 60;
  const dashOffset = approxLen * (1 - drawProgress);
  const d = `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`;

  const pulse1T = ((Math.max(0, frame - startFrame) * 0.025) % 1);
  const pulse2T = ((Math.max(0, frame - startFrame) * 0.025 + 0.5) % 1);
  const p1x = cubicBezierAt(pulse1T, x1, c1x, c2x, x2);
  const p1y = cubicBezierAt(pulse1T, y1, c1y, c2y, y2);
  const p2x = cubicBezierAt(pulse2T, x1, c1x, c2x, x2);
  const p2y = cubicBezierAt(pulse2T, y1, c1y, c2y, y2);

  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeOpacity={0.26}
        strokeWidth={strokeWidth * 3}
        strokeDasharray={approxLen}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={approxLen}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
      <circle cx={x1} cy={y1} r={5} fill="#BAE6FD" opacity={drawProgress} />
      <circle cx={x2} cy={y2} r={5} fill="#BAE6FD" opacity={clampInterpolate(drawProgress, [0.8, 1], [0, 1])} />
      {showPulses && drawProgress > 0.7 && (
        <>
          <circle cx={p1x} cy={p1y} r={7} fill={color} opacity={0.35} />
          <circle cx={p1x} cy={p1y} r={3.6} fill="#FFFFFF" />
          <circle cx={p2x} cy={p2y} r={6} fill={color} opacity={0.3} />
          <circle cx={p2x} cy={p2y} r={3} fill="#BAE6FD" />
        </>
      )}
    </g>
  );
};

export interface AnimatedKineticWordmarkProps {
  readonly text: string;
  readonly delay?: number;
  readonly fontSize?: number;
  readonly trackingStartEm?: number;
  readonly trackingEndEm?: number;
  readonly staggerFrames?: number;
  readonly sheenFrame?: number;
}

/**
 * Per-character 3D scale-depth kinetic wordmark with tracking expansion and specular sweep.
 */
export const AnimatedKineticWordmark: React.FC<AnimatedKineticWordmarkProps> = ({
  text,
  delay = 0,
  fontSize = 132,
  trackingStartEm = 0.24,
  trackingEndEm = 0.06,
  staggerFrames = 3,
  sheenFrame = 28,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chars = React.useMemo(() => Array.from(text), [text]);
  const trackSpring = animateSpring({ frame, fps, delay, config: SPRING_SMOOTH });
  const letterSpacing = clampInterpolate(trackSpring, [0, 1], [trackingStartEm, trackingEndEm]);
  const sheenX = clampInterpolate(frame, [delay + sheenFrame, delay + sheenFrame + 28], [-180, 900], EASE_OUT_EXPO);

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '8px 18px',
        perspective: 1100,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          letterSpacing: `${letterSpacing}em`,
          fontFamily: theme.typography.display,
          fontSize,
          fontWeight: 800,
          lineHeight: 0.96,
          color: MAGKOM_PALETTE.white,
          textShadow: '0 0 46px rgba(125, 211, 252, 0.5)',
        }}
      >
        {chars.map((ch, idx) => {
          const p = animateSpring({
            frame,
            fps,
            delay: delay + idx * staggerFrames,
            config: SPRING_OVERSHOOT,
          });
          const ty = clampInterpolate(p, [0, 1], [54, 0]);
          const rx = clampInterpolate(p, [0, 1], [42, 0]);
          const sc = clampInterpolate(p, [0, 0.72, 1], [0.76, 1.08, 1]);
          const op = clampInterpolate(p, [0, 0.35], [0, 1]);
          return (
            <span
              key={`${idx}-${ch}`}
              style={{
                display: 'inline-block',
                transform: `translate3d(0, ${ty}px, 0) rotateX(${rx}deg) scale(${sc})`,
                opacity: op,
                transformOrigin: 'center bottom',
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          );
        })}
      </div>

      {frame >= delay + sheenFrame && frame <= delay + sheenFrame + 32 && (
        <div
          style={{
            position: 'absolute',
            top: -10,
            bottom: -10,
            width: 140,
            background:
              'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.55), transparent)',
            transform: `translate3d(${sheenX}px, 0, 0) skewX(-22deg)`,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};

export interface FloatingPdfDocument3DProps {
  readonly startFrame?: number;
  readonly rotatePhaseFrame?: number;
  readonly clickFrame?: number;
  readonly participant?: string;
  readonly institution?: string;
  readonly unit?: string;
  readonly mentor?: string;
  readonly issuedAt?: string;
}

/**
 * 3D floating official MAGKOM PDF Certificate ("Surat Keterangan Selesai Magang")
 * with controlled 3D rotation, glowing edge light sweep, and download interaction.
 */
export const FloatingPdfDocument3D: React.FC<FloatingPdfDocument3DProps> = ({
  startFrame = 36,
  rotatePhaseFrame = 60,
  clickFrame = 120,
  participant = 'Farel Ramadhan',
  institution = 'Universitas Islam Indonesia',
  unit = 'Aplikasi Informatika & E-Government (EGOV)',
  mentor = 'Budi Santoso, S.Kom',
  issuedAt = '08 Desember 2026, 12:23 WIB',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = animateSpring({ frame, fps, delay: startFrame, config: SPRING_SMOOTH });
  const rotPhase = clampInterpolate(frame, [rotatePhaseFrame, rotatePhaseFrame + 48], [0, 1], EASE_IN_OUT_QUART);
  const rotY = clampInterpolate(rotPhase, [0, 0.5, 1], [-18, 8, -2]);
  const rotX = clampInterpolate(rotPhase, [0, 0.5, 1], [10, 3, 2]);
  const floatY = Math.sin((frame - startFrame) * 0.05) * 4 * enter;

  const isClicked = frame >= clickFrame;
  const btnScale =
    frame >= clickFrame && frame <= clickFrame + 8
      ? frame <= clickFrame + 4
        ? clampInterpolate(frame, [clickFrame, clickFrame + 4], [1, 0.94])
        : clampInterpolate(frame, [clickFrame + 4, clickFrame + 8], [0.94, 1])
      : 1;

  const edgeSweepPos = clampInterpolate(frame, [startFrame + 24, startFrame + 84], [0, 1], EASE_IN_OUT_QUART);

  return (
    <div
      style={{
        perspective: 1400,
        transform: `translate3d(0, ${clampInterpolate(enter, [0, 1], [90, 0]) + floatY}px, 0) scale(${clampInterpolate(enter, [0, 1], [0.84, 1])})`,
        opacity: clampInterpolate(enter, [0, 0.3], [0, 1]),
      }}
    >
      <div
        style={{
          width: 470,
          borderRadius: 20,
          backgroundColor: '#FFFFFF',
          border: '1.5px solid rgba(125, 211, 252, 0.65)',
          boxShadow: isClicked
            ? '0 36px 84px rgba(0, 0, 0, 0.85), 0 0 64px rgba(56, 189, 248, 0.48)'
            : '0 32px 72px rgba(0, 0, 0, 0.78), 0 0 42px rgba(37, 99, 235, 0.35)',
          transform: `rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          overflow: 'hidden',
          position: 'relative',
          padding: '24px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Glowing edge tracer */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: `${edgeSweepPos * 100 - 30}%`,
            width: '45%',
            height: 3,
            background: 'linear-gradient(90deg, transparent, #38BDF8, #BAE6FD, transparent)',
            boxShadow: '0 0 18px rgba(56, 189, 248, 0.85)',
          }}
        />

        {/* Official letterhead with untouched Sleman crest */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            borderBottom: '1.5px solid #E2E8F0',
            paddingBottom: 12,
          }}
        >
          <Img
            src={staticFile('magkom/branding/sleman-crest.jpg')}
            alt="Lambang Kabupaten Sleman"
            style={{ height: 42, width: 'auto', borderRadius: 4, display: 'block' }}
          />
          <div>
            <div style={{ fontFamily: theme.typography.mono, fontSize: 10, fontWeight: 700, color: '#2563EB', letterSpacing: '0.08em' }}>
              PEMERINTAH KABUPATEN SLEMAN
            </div>
            <div style={{ fontFamily: theme.typography.display, fontSize: 15, fontWeight: 800, color: '#02275D' }}>
              DINAS KOMUNIKASI DAN INFORMATIKA
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: theme.typography.mono, fontSize: 10.5, fontWeight: 700, color: '#0284C7' }}>
              DOKUMEN RESMI PDF
            </div>
            <div style={{ fontFamily: theme.typography.display, fontSize: 19, fontWeight: 800, color: '#0F2D5E', marginTop: 2 }}>
              Surat Keterangan Selesai Magang
            </div>
          </div>
          <div
            style={{
              padding: '5px 11px',
              borderRadius: 999,
              backgroundColor: '#EFF6FF',
              border: '1px solid #2563EB',
              fontFamily: theme.typography.mono,
              fontSize: 10.5,
              fontWeight: 700,
              color: '#01347C',
            }}
          >
            ✓ SAH
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#F8FAFC',
            borderRadius: 12,
            padding: '12px 14px',
            border: '1px solid #E2E8F0',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {[
            { k: 'PESERTA', v: participant },
            { k: 'INSTITUSI', v: institution },
            { k: 'UNIT KERJA', v: unit },
            { k: 'PEMBIMBING', v: mentor },
            { k: 'DITERBITKAN', v: issuedAt },
          ].map((row) => (
            <div key={row.k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 11.5 }}>
              <span style={{ fontFamily: theme.typography.mono, fontWeight: 700, color: '#64748B' }}>{row.k}</span>
              <span style={{ fontFamily: theme.typography.body, fontWeight: 700, color: '#0F2D5E', textAlign: 'right' }}>{row.v}</span>
            </div>
          ))}
        </div>

        {/* Download PDF interactive CTA button */}
        <div
          style={{
            padding: '12px 16px',
            borderRadius: 12,
            background: isClicked
              ? 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)'
              : 'linear-gradient(135deg, #01347C 0%, #2563EB 100%)',
            color: '#FFFFFF',
            fontFamily: theme.typography.body,
            fontSize: 13.5,
            fontWeight: 700,
            textAlign: 'center',
            boxShadow: isClicked
              ? '0 10px 28px rgba(56, 189, 248, 0.48)'
              : '0 10px 28px rgba(37, 99, 235, 0.42)',
            transform: `scale(${btnScale})`,
          }}
        >
          {isClicked ? '✓ Dokumen PDF Berhasil Diunduh' : '⬇ Unduh Surat Keterangan Selesai (PDF)'}
        </div>
      </div>
    </div>
  );
};

export interface InteractiveStatCardProps {
  readonly label: string;
  readonly value: number;
  readonly suffix?: string;
  readonly decimals?: number;
  readonly subtext?: string;
  readonly delay?: number;
  readonly startFrame?: number;
  readonly ringPercent?: number;
  readonly accent?: 'cyan' | 'ice' | 'blue';
  readonly sparkValues?: readonly number[];
  readonly style?: React.CSSProperties;
}

/**
 * Frosted dark-navy telemetry card with animated count-up, optional ring, and sparkline.
 */
export const InteractiveStatCard: React.FC<InteractiveStatCardProps> = ({
  label,
  value,
  suffix = '',
  decimals = 0,
  subtext,
  delay = 0,
  startFrame,
  ringPercent,
  accent = 'cyan',
  sparkValues,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = animateSpring({ frame, fps, delay, config: SPRING_SNAPPY });
  const opacity = clampInterpolate(enter, [0, 0.35], [0, 1]);
  const ty = clampInterpolate(enter, [0, 1], [24, 0]);
  const accentColor =
    accent === 'ice' ? '#7DD3FC' : accent === 'blue' ? '#60A5FA' : '#38BDF8';

  return (
    <div
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, rgba(16, 36, 76, 0.86) 0%, rgba(5, 15, 36, 0.94) 100%)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(148, 197, 255, 0.28)',
        borderRadius: 16,
        padding: '14px 18px',
        boxShadow: '0 20px 44px rgba(0, 0, 0, 0.55), 0 0 24px rgba(37, 99, 235, 0.22)',
        transform: `translate3d(0, ${ty}px, 0) scale(${0.94 + enter * 0.06})`,
        opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
        ...style,
      }}
    >
      <div>
        <div style={{ fontFamily: theme.typography.mono, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: accentColor }}>
          {label}
        </div>
        <div style={{ fontFamily: theme.typography.display, fontSize: 30, fontWeight: 800, color: MAGKOM_PALETTE.white, lineHeight: 1.1, marginTop: 4 }}>
          <AnimatedCounter
            value={value}
            decimals={decimals}
            suffix={suffix}
            startFrame={startFrame ?? delay + 4}
            durationFrames={34}
          />
        </div>
        {subtext && (
          <div style={{ fontFamily: theme.typography.body, fontSize: 12.5, color: '#CBD5E1', marginTop: 3 }}>
            {subtext}
          </div>
        )}
      </div>

      {ringPercent !== undefined && (
        <ProgressRing
          percentage={ringPercent}
          size={58}
          strokeWidth={5}
          color={accentColor}
          textColor="#FFFFFF"
          delay={delay + 4}
          monoFontFamily={theme.typography.mono}
        />
      )}

      {sparkValues && sparkValues.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 36 }}>
          {sparkValues.map((v, i) => {
            const barH = clampInterpolate(enter, [0, 1], [4, Math.max(6, Math.min(34, v))]);
            return (
              <div
                key={i}
                style={{
                  width: 5,
                  height: barH,
                  borderRadius: 3,
                  backgroundColor: i === sparkValues.length - 1 ? accentColor : 'rgba(148, 197, 255, 0.35)',
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export interface AnimatedLineChartProps {
  readonly points: readonly { readonly label: string; readonly value: number }[];
  readonly startFrame?: number;
  readonly width?: number;
  readonly height?: number;
}

/**
 * Deterministic SVG activity progression line/area chart drawn cleanly via strokeDashoffset.
 */
export const AnimatedLineChart: React.FC<AnimatedLineChartProps> = ({
  points,
  startFrame = 24,
  width = 248,
  height = 96,
}) => {
  const frame = useCurrentFrame();
  const drawT = clampInterpolate(frame, [startFrame, startFrame + 42], [0, 1], EASE_OUT_EXPO);
  if (points.length < 2) {
    return null;
  }

  const padX = 16;
  const padY = 14;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2 - 14;

  const coords = points.map((p, idx) => {
    const x = padX + (idx / (points.length - 1)) * innerW;
    const y = padY + (1 - Math.max(0, Math.min(100, p.value)) / 100) * innerH;
    return { ...p, x, y };
  });

  const linePath = coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padY + innerH} L ${coords[0].x} ${padY + innerH} Z`;
  const pathLen = 360;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="magkomLineFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#magkomLineFill)" opacity={drawT} />
      <path
        d={linePath}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - drawT)}
      />
      {coords.map((c, idx) => {
        const ptAlpha = clampInterpolate(drawT, [idx / coords.length, (idx + 0.5) / coords.length], [0, 1]);
        return (
          <g key={c.label} opacity={ptAlpha}>
            <circle cx={c.x} cy={c.y} r={4.5} fill="#05122C" stroke="#7DD3FC" strokeWidth={2} />
            <text
              x={c.x}
              y={height - 2}
              textAnchor="middle"
              fill="#94A3B8"
              fontFamily={theme.typography.mono}
              fontSize={10}
              fontWeight={700}
            >
              {c.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export interface KineticTextSwapItem {
  readonly text: string;
  readonly startFrame: number;
  readonly color?: string;
}

export interface KineticTextSwapProps {
  readonly items: readonly KineticTextSwapItem[];
  readonly style?: React.CSSProperties;
  readonly transitionFrames?: number;
}

/**
 * Masked slot-slide vertical transition for status badges, titles, and callouts
 * so text changes smoothly in motion instead of snapping across a frame boundary.
 */
export const KineticTextSwap: React.FC<KineticTextSwapProps> = ({
  items,
  style,
  transitionFrames = 12,
}) => {
  const frame = useCurrentFrame();
  if (items.length === 0) {
    return null;
  }

  let currentIdx = 0;
  for (let i = 0; i < items.length; i++) {
    if (frame >= items[i].startFrame) {
      currentIdx = i;
    }
  }

  const current = items[currentIdx];
  const prev = currentIdx > 0 ? items[currentIdx - 1] : null;
  const elapsed = frame - current.startFrame;
  const isTransitioning = prev !== null && currentIdx > 0 && elapsed < transitionFrames;
  const t = isTransitioning
    ? clampInterpolate(elapsed, [0, transitionFrames], [0, 1], EASE_OUT_EXPO)
    : 1;

  return (
    <span
      style={{
        display: 'inline-block',
        position: 'relative',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        ...style,
      }}
    >
      {isTransitioning && prev && (
        <span
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            whiteSpace: 'nowrap',
            transform: `translate3d(0, ${-t * 100}%, 0)`,
            opacity: 1 - t,
            color: prev.color ?? style?.color,
          }}
        >
          {prev.text}
        </span>
      )}
      <span
        style={{
          display: 'inline-block',
          whiteSpace: 'nowrap',
          transform: isTransitioning ? `translate3d(0, ${(1 - t) * 100}%, 0)` : undefined,
          opacity: isTransitioning ? t : 1,
          color: current.color ?? style?.color,
        }}
      >
        {current.text}
      </span>
    </span>
  );
};
