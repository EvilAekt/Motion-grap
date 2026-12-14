import React from 'react';
import { Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASE_OUT_EXPO } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import { animateSpring, SPRING_SMOOTH, SPRING_SNAPPY } from '../../animations/spring';
import { MAGKOM_THEME } from '../../config/magkom-theme';

export type MagkomDashboardVariant =
  | 'admin-dashboard'
  | 'admin-verifikasi'
  | 'admin-penempatan'
  | 'pembimbing-dashboard'
  | 'pembimbing-tugas'
  | 'peserta-logbook'
  | 'peserta-selesai'
  | 'peserta-pendaftaran'
  | 'peserta-selesai-magang';

export interface MagkomLiveDashboardScreenProps {
  readonly variant: MagkomDashboardVariant;
  readonly startFrame?: number;
  readonly verticalOffsetPct?: number;
}

const VARIANT_SCREEN: Record<MagkomDashboardVariant, { readonly src: string; readonly alt: string }> = {
  'admin-dashboard': {
    src: 'magkom/screens/04-admin-dashboard.png',
    alt: 'Dashboard Operasional Administrasi MAGKOM',
  },
  'admin-verifikasi': {
    src: 'magkom/screens/05-admin-verifikasi.png',
    alt: 'Verifikasi Berkas Pendaftaran MAGKOM',
  },
  'admin-penempatan': {
    src: 'magkom/screens/06-admin-penempatan.png',
    alt: 'Penempatan Peserta & Pembimbing MAGKOM',
  },
  'pembimbing-dashboard': {
    src: 'magkom/screens/07-pembimbing-dashboard.png',
    alt: 'Dashboard Pembimbing MAGKOM',
  },
  'pembimbing-tugas': {
    src: 'magkom/screens/08-pembimbing-tugas.png',
    alt: 'Tugas & Progres Magang MAGKOM',
  },
  'peserta-logbook': {
    src: 'magkom/screens/09-peserta-logbook.png',
    alt: 'Logbook Mingguan Peserta MAGKOM',
  },
  'peserta-selesai': {
    src: 'magkom/screens/10-peserta-selesai.png',
    alt: 'Penyelesaian Program Magang MAGKOM',
  },
  'peserta-pendaftaran': {
    src: 'magkom/screens/11-peserta-pendaftaran.png',
    alt: 'Pendaftaran & Penempatan Aktif Peserta MAGKOM',
  },
  'peserta-selesai-magang': {
    src: 'magkom/screens/12-peserta-selesai-magang.png',
    alt: 'Status Kelulusan & Surat Selesai Magang MAGKOM',
  },
};

/**
 * Animated glowing active sidebar pill + cyan left rail indicator.
 */
const SidebarActiveGlow: React.FC<{
  readonly localFrame: number;
  readonly leftPct?: number;
  readonly topPct: number;
  readonly widthPct?: number;
  readonly heightPct?: number;
}> = ({ localFrame, leftPct = 0.7, topPct, widthPct = 14.5, heightPct = 4.3 }) => {
  const pulse = 0.55 + 0.45 * Math.sin(localFrame * 0.14);
  const sheenPos = clampInterpolate(localFrame % 75, [0, 38], [-30, 125], EASE_OUT_EXPO);
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: 8,
        border: `1.5px solid rgba(56, 189, 248, ${(0.35 + pulse * 0.4).toFixed(2)})`,
        boxShadow: `0 0 ${8 + Math.round(pulse * 8)}px rgba(56, 189, 248, 0.32)`,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: '18%',
          bottom: '18%',
          width: 3,
          borderRadius: 2,
          backgroundColor: '#38BDF8',
          boxShadow: '0 0 8px #38BDF8',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sheenPos}%`,
          width: '32%',
          background: 'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.24), transparent)',
          transform: 'skewX(-20deg)',
        }}
      />
    </div>
  );
};

/**
 * Periodic specular sheen sweeping smoothly across the dark-navy hero banner.
 */
const HeroBannerSheen: React.FC<{
  readonly localFrame: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
}> = ({ localFrame, leftPct, topPct, widthPct, heightPct }) => {
  const cycle = localFrame % 88;
  const sheenX = clampInterpolate(cycle, [6, 52], [-25, 125], EASE_OUT_EXPO);
  const visible = cycle >= 6 && cycle <= 54 ? 1 : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: 12,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    >
      {visible > 0 && (
        <div
          style={{
            position: 'absolute',
            top: '-10%',
            bottom: '-10%',
            left: `${sheenX}%`,
            width: '22%',
            background: 'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.14), transparent)',
            transform: 'skewX(-22deg)',
          }}
        />
      )}
    </div>
  );
};

/**
 * Staggered KPI / info card highlight ring + soft light sweep so every card feels interactive.
 */
const KpiCardSweep: React.FC<{
  readonly localFrame: number;
  readonly cardIndex: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
}> = ({ localFrame, cardIndex, leftPct, topPct, widthPct, heightPct }) => {
  const start = 6 + cardIndex * 10;
  const cycle = (localFrame - start + 120) % 72;
  const activeSweep = cycle >= 0 && cycle <= 26;
  const sheenX = clampInterpolate(cycle, [0, 24], [-30, 125], EASE_OUT_EXPO);
  const pulseGlow = activeSweep ? clampInterpolate(cycle, [0, 10, 26], [0, 1, 0]) : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: 10,
        border: `1.5px solid rgba(56, 189, 248, ${(0.12 + pulseGlow * 0.58).toFixed(2)})`,
        boxShadow: pulseGlow > 0.05 ? `0 4px 16px rgba(37, 99, 235, ${(pulseGlow * 0.22).toFixed(2)})` : undefined,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    >
      {activeSweep && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sheenX}%`,
            width: '30%',
            background: 'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.18), transparent)',
            transform: 'skewX(-18deg)',
          }}
        />
      )}
    </div>
  );
};

/**
 * Tight white numeric mask rendering deterministic tabular count-up using SVG viewBox
 * so numbers scale identically at any dashboard size (520px Bento tiles through 1280px Hero).
 */
const KpiCountOverlay: React.FC<{
  readonly localFrame: number;
  readonly delay: number;
  readonly target: number;
  readonly decimals?: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly color?: string;
}> = ({
  localFrame,
  delay,
  target,
  decimals = 0,
  leftPct,
  topPct,
  widthPct,
  heightPct,
  color = '#0F2D5E',
}) => {
  const prog = clampInterpolate(localFrame, [delay, delay + 28], [0, 1], EASE_OUT_EXPO);
  const val = target * prog;
  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  const vbW = Math.max(28, formatted.length * 16 + 6);
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        backgroundColor: '#FFFFFF',
        zIndex: 3,
      }}
    >
      <svg viewBox={`0 0 ${vbW} 28`} preserveAspectRatio="xMinYMid meet" style={{ width: '100%', height: '100%', display: 'block' }}>
        <text
          x={1}
          y={22}
          fill={color}
          fontFamily={MAGKOM_THEME.typography.display}
          fontSize="24"
          fontWeight="800"
        >
          {formatted}
        </text>
      </svg>
    </div>
  );
};

/**
 * Sequential animated progress dot strip matching MAGKOM dashboard KPI cards.
 */
const DottedStripOverlay: React.FC<{
  readonly localFrame: number;
  readonly delay: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly totalDots?: number;
  readonly activeDots: number;
  readonly activeColor: string;
}> = ({
  localFrame,
  delay,
  leftPct,
  topPct,
  widthPct,
  heightPct,
  totalDots = 16,
  activeDots,
  activeColor,
}) => {
  const prog = clampInterpolate(localFrame, [delay, delay + 32], [0, 1], EASE_OUT_EXPO);
  const litCount = Math.round(activeDots * prog);
  const pulseIdx = litCount + (Math.floor(localFrame / 10) % Math.max(1, totalDots - litCount));
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 3,
      }}
    >
      {Array.from({ length: totalDots }, (_, idx) => {
        const isLit = idx < litCount;
        const isPulse = idx === pulseIdx && prog > 0.8;
        return (
          <div
            key={idx}
            style={{
              width: 3.5,
              height: 3.5,
              borderRadius: '50%',
              backgroundColor: isLit ? activeColor : isPulse ? '#7DD3FC' : '#E2E8F0',
              transform: isPulse ? 'scale(1.35)' : undefined,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Deterministic live typing cursor inside dashboard search inputs scaled cleanly via SVG viewBox.
 */
const SearchTypingOverlay: React.FC<{
  readonly localFrame: number;
  readonly query: string;
  readonly placeholder: string;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly startAt?: number;
}> = ({
  localFrame,
  query,
  placeholder,
  leftPct,
  topPct,
  widthPct,
  heightPct,
  startAt = 16,
}) => {
  const count = Math.round(clampInterpolate(localFrame, [startAt, startAt + 34], [0, query.length]));
  const isTyping = localFrame >= startAt && localFrame <= startAt + 56;
  const caretOn = Math.floor(localFrame / 7) % 2 === 0;
  const label = `${count > 0 ? query.slice(0, count) : placeholder}${isTyping && caretOn ? '|' : ''}`;
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        backgroundColor: '#FFFFFF',
        zIndex: 3,
      }}
    >
      <svg viewBox="0 0 210 24" preserveAspectRatio="xMinYMid meet" style={{ width: '100%', height: '100%', display: 'block' }}>
        <text
          x={0}
          y={17}
          fill={count > 0 ? '#0F2D5E' : '#94A3B8'}
          fontFamily={MAGKOM_THEME.typography.body}
          fontSize="15"
          fontWeight={count > 0 ? '600' : '400'}
        >
          {label}
        </text>
      </svg>
    </div>
  );
};

/**
 * Animated focus pill / ring highlighting active filter tab switch or interactive table row.
 */
const HighlightBoxOverlay: React.FC<{
  readonly localFrame: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly radius?: number;
  readonly delay?: number;
  readonly leftRail?: boolean;
  readonly fillTint?: string;
}> = ({
  localFrame,
  leftPct,
  topPct,
  widthPct,
  heightPct,
  radius = 8,
  delay = 22,
  leftRail = false,
  fillTint = 'rgba(37, 99, 235, 0.06)',
}) => {
  const reveal = clampInterpolate(localFrame, [delay, delay + 14], [0, 1], EASE_OUT_EXPO);
  const pulse = 0.6 + 0.4 * Math.sin(localFrame * 0.14);
  if (reveal <= 0.02) {
    return null;
  }
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: radius,
        backgroundColor: fillTint,
        border: `1.5px solid rgba(56, 189, 248, ${(reveal * (0.35 + pulse * 0.4)).toFixed(2)})`,
        boxShadow: `0 0 ${6 + Math.round(pulse * 8)}px rgba(37, 99, 235, ${(reveal * 0.22).toFixed(2)})`,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 4,
      }}
    >
      {leftRail && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: '12%',
            bottom: '12%',
            width: 3,
            borderRadius: 2,
            backgroundColor: '#2563EB',
            boxShadow: '0 0 8px #38BDF8',
          }}
        />
      )}
    </div>
  );
};

/**
 * Specular light sweep + subtle pulse across primary CTA buttons inside dashboards.
 */
const CtaButtonSheen: React.FC<{
  readonly localFrame: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly radius?: number;
  readonly glowColor?: string;
}> = ({
  localFrame,
  leftPct,
  topPct,
  widthPct,
  heightPct,
  radius = 8,
  glowColor = 'rgba(56, 189, 248, 0.45)',
}) => {
  const cycle = localFrame % 64;
  const sheenX = clampInterpolate(cycle, [8, 42], [-40, 140], EASE_OUT_EXPO);
  const pulse = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(localFrame * 0.14));
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: radius,
        boxShadow: `0 0 ${Math.round(8 + pulse * 10)}px ${glowColor}`,
        border: '1px solid rgba(125, 211, 252, 0.55)',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    >
      {cycle >= 8 && cycle <= 44 && (
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            bottom: '-20%',
            left: `${sheenX}%`,
            width: '36%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.36), transparent)',
            transform: 'skewX(-22deg)',
          }}
        />
      )}
    </div>
  );
};

/**
 * Expanding sonar pulse ring around active date (11) inside calendar widgets.
 */
const CalendarActivePulse: React.FC<{
  readonly localFrame: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct?: number;
  readonly heightPct?: number;
}> = ({ localFrame, leftPct, topPct, widthPct = 2.4, heightPct = 4.2 }) => {
  const wave = (localFrame % 36) / 36;
  const scale = 1 + wave * 0.65;
  const op = (1 - wave) * 0.85;
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: '50%',
        border: '2px solid #38BDF8',
        boxShadow: '0 0 10px rgba(56, 189, 248, 0.55)',
        transform: `scale(${scale})`,
        opacity: op,
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  );
};

/**
 * Animated 4-bar equalizer rendered with explicit SVG coordinates for crisp rendering at any scale.
 */
const BannerEqualizerOverlay: React.FC<{
  readonly localFrame: number;
  readonly fps: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
}> = ({ localFrame, fps, leftPct, topPct, widthPct, heightPct }) => {
  const bars = [
    { base: 0.42, color: '#6366F1', phase: 0.0 },
    { base: 0.68, color: '#38BDF8', phase: 1.2 },
    { base: 0.92, color: '#FFC300', phase: 2.3 },
    { base: 0.56, color: '#E2E8F0', phase: 3.4 },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        background: 'linear-gradient(135deg, #02377E 0%, #012E6D 100%)',
        borderRadius: 6,
        zIndex: 3,
      }}
    >
      <svg viewBox="0 0 100 64" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
        {bars.map((b, idx) => {
          const enter = animateSpring({ frame: localFrame, fps, delay: 4 + idx * 4, config: SPRING_SNAPPY });
          const wave = Math.sin(localFrame * 0.14 + b.phase) * 0.18;
          const h = Math.max(10, Math.min(58, (b.base + wave) * 58 * enter));
          const x = 6 + idx * 24;
          return <rect key={idx} x={x} y={61 - h} width={16} height={h} rx={8} fill={b.color} />;
        })}
      </svg>
    </div>
  );
};

/**
 * Animated 7-bar mini-sparkline rendered with SVG <rect> so bars always fill cleanly inside KPI cards.
 */
const MiniSparklineBars: React.FC<{
  readonly localFrame: number;
  readonly fps: number;
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly color: string;
  readonly cardIndex: number;
}> = ({ localFrame, fps, leftPct, topPct, widthPct, heightPct, color, cardIndex }) => {
  const baseHeights = [0.36, 0.48, 0.62, 0.54, 0.76, 0.86, 0.94];
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        backgroundColor: '#FFFFFF',
        zIndex: 3,
      }}
    >
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
        {baseHeights.map((bh, idx) => {
          const enter = animateSpring({
            frame: localFrame,
            fps,
            delay: 4 + cardIndex * 4 + idx * 2,
            config: SPRING_SNAPPY,
          });
          const pulse = Math.sin(localFrame * 0.14 + cardIndex * 1.1 + idx * 0.65) * 0.16;
          const h = Math.max(8, Math.min(56, (bh + pulse) * 56 * enter));
          const x = 2 + idx * 14;
          return (
            <rect
              key={idx}
              x={x}
              y={58 - h}
              width={9}
              height={h}
              rx={4.5}
              fill={color}
              opacity={0.7 + (idx / baseHeights.length) * 0.3}
            />
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Clean MAGKOM blue/cyan badge replacement scaled proportionally via SVG viewBox.
 */
const BluePillPatch: React.FC<{
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly text: string;
  readonly variant?: 'light' | 'dark';
}> = ({ leftPct, topPct, widthPct, heightPct, text, variant = 'light' }) => {
  const vbW = Math.max(72, text.length * 9 + 20);
  return (
    <div
      style={{
        position: 'absolute',
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: `${widthPct}%`,
        height: `${heightPct}%`,
        borderRadius: 999,
        backgroundColor: variant === 'dark' ? '#043C85' : '#EFF6FF',
        border: variant === 'dark' ? '1px solid rgba(125, 211, 252, 0.55)' : '1px solid rgba(37, 99, 235, 0.25)',
        overflow: 'hidden',
        zIndex: 3,
      }}
    >
      <svg viewBox={`0 0 ${vbW} 28`} preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%', display: 'block' }}>
        <text
          x={vbW / 2}
          y={18.5}
          textAnchor="middle"
          fill={variant === 'dark' ? '#BAE6FD' : '#0284C7'}
          fontFamily={MAGKOM_THEME.typography.body}
          fontSize="13.5"
          fontWeight="700"
        >
          {text}
        </text>
      </svg>
    </div>
  );
};

/**
 * Clean MAGKOM blue icon replacement scaled proportionally via SVG viewBox.
 */
const BlueIconPatch: React.FC<{
  readonly leftPct: number;
  readonly topPct: number;
  readonly widthPct: number;
  readonly heightPct: number;
  readonly glyph?: string;
}> = ({ leftPct, topPct, widthPct, heightPct, glyph = '✓' }) => (
  <div
    style={{
      position: 'absolute',
      left: `${leftPct}%`,
      top: `${topPct}%`,
      width: `${widthPct}%`,
      height: `${heightPct}%`,
      borderRadius: 8,
      backgroundColor: '#EFF6FF',
      border: '1px solid rgba(56, 189, 248, 0.4)',
      overflow: 'hidden',
      zIndex: 3,
    }}
  >
    <svg viewBox="0 0 28 28" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%', display: 'block' }}>
      <text
        x={14}
        y={19.5}
        textAnchor="middle"
        fill="#0284C7"
        fontFamily={MAGKOM_THEME.typography.mono}
        fontSize="16"
        fontWeight="800"
      >
        {glyph}
      </text>
    </svg>
  </div>
);

/**
 * Renders an authentic 2880x1800 MAGKOM screenshot (variants 04–12) inside a strict 16:10 padding-box
 * with pixel-locked animated SVG/React charts, KPI count-ups, search typing, sidebar/tab/row highlights,
 * CTA light sweeps, calendar pulses, and strictly zero green pixels.
 */
export const MagkomLiveDashboardScreen: React.FC<MagkomLiveDashboardScreenProps> = ({
  variant,
  startFrame = 0,
  verticalOffsetPct = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const meta = VARIANT_SCREEN[variant];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#F8FAFC',
      }}
    >
      {/* Strict 16:10 intrinsic ratio wrapper using paddingBottom so absolute % heights ALWAYS resolve reliably */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 0,
          paddingBottom: '62.5%',
          transform: verticalOffsetPct !== 0 ? `translate3d(0, ${verticalOffsetPct}%, 0)` : undefined,
        }}
      >
        <Img
          src={staticFile(meta.src)}
          alt={meta.alt}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
        />

        {/* 1. ADMIN DASHBOARD (04) */}
        {variant === 'admin-dashboard' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={11.7} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={78.6} heightPct={30.4} />
            <BannerEqualizerOverlay
              localFrame={localFrame}
              fps={fps}
              leftPct={86.2}
              topPct={20.4}
              widthPct={7.5}
              heightPct={10.8}
            />

            {/* Zero-green pill overrides */}
            <BluePillPatch leftPct={20.6} topPct={33.8} widthPct={15.6} heightPct={3.8} text="● Bulan: Desember 2026 (Aktif)" variant="dark" />
            <BluePillPatch leftPct={25.5} topPct={45.7} widthPct={5.2} heightPct={3.0} text="1 berkas" />

            {/* Staggered KPI card sweeps + count-ups + animated dotted progress strips */}
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={18.2} topPct={43.2} widthPct={12.6} heightPct={18.0} />
            <KpiCardSweep localFrame={localFrame} cardIndex={1} leftPct={31.8} topPct={43.2} widthPct={12.6} heightPct={18.0} />
            <KpiCardSweep localFrame={localFrame} cardIndex={2} leftPct={45.4} topPct={43.2} widthPct={12.6} heightPct={18.0} />
            <KpiCardSweep localFrame={localFrame} cardIndex={3} leftPct={59.1} topPct={43.2} widthPct={13.7} heightPct={18.0} />

            <KpiCountOverlay localFrame={localFrame} delay={4} target={1} leftPct={19.2} topPct={53.1} widthPct={2.2} heightPct={4.8} />
            <KpiCountOverlay localFrame={localFrame} delay={8} target={6} leftPct={46.6} topPct={53.1} widthPct={2.5} heightPct={4.8} />
            <KpiCountOverlay localFrame={localFrame} delay={12} target={5.3} decimals={1} leftPct={60.3} topPct={53.1} widthPct={5.1} heightPct={4.8} />

            <DottedStripOverlay localFrame={localFrame} delay={6} leftPct={19.3} topPct={58.9} widthPct={10.2} heightPct={1.6} activeDots={4} activeColor="#02275D" />
            <DottedStripOverlay localFrame={localFrame} delay={12} leftPct={46.6} topPct={58.9} widthPct={10.2} heightPct={1.6} activeDots={10} activeColor="#F59E0B" />
            <DottedStripOverlay localFrame={localFrame} delay={18} leftPct={60.4} topPct={58.9} widthPct={11.2} heightPct={1.6} activeDots={12} activeColor="#2563EB" />

            {/* Calendar December 11 pulse + Perlu Perhatian subtle pulse */}
            <CalendarActivePulse localFrame={localFrame} leftPct={87.2} topPct={55.3} />
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={74.6}
              topPct={77.7}
              widthPct={22.1}
              heightPct={16.5}
              radius={12}
              delay={18}
              fillTint="rgba(248, 113, 113, 0.05)"
            />

            {/* 10 Animated Quota Bars (Alokasi & Keterisian Kuota Magang) */}
            <div
              style={{
                position: 'absolute',
                left: '23.1%',
                top: '73.2%',
                width: '27.7%',
                height: '19.5%',
                backgroundColor: '#FFFFFF',
                zIndex: 3,
              }}
            >
              <svg viewBox="0 0 300 120" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
                {Array.from({ length: 10 }, (_, idx) => {
                  const enter = animateSpring({
                    frame: localFrame,
                    fps,
                    delay: 8 + idx * 3,
                    config: SPRING_SNAPPY,
                  });
                  const breathe = Math.sin(localFrame * 0.1 + idx * 0.55) * 4;
                  const h = Math.max(14, Math.min(112, 96 * enter + breathe * enter));
                  const isBluePulse = Math.floor((localFrame / 10) % 10) === idx;
                  const x = 4 + idx * 29.6;
                  return (
                    <g key={idx}>
                      <rect x={x} y={118 - h} width={23} height={h} rx={6} fill={isBluePulse ? '#2563EB' : '#FACC15'} />
                      <text
                        x={x + 11.5}
                        y={118 - h / 2 + 4}
                        textAnchor="middle"
                        fill={isBluePulse ? '#FFFFFF' : '#0F2D5E'}
                        fontFamily={MAGKOM_THEME.typography.mono}
                        fontSize="11"
                        fontWeight="800"
                      >
                        4
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Animated Semi-Circle Gauge (Kuota Magang 0/68) */}
            <div
              style={{
                position: 'absolute',
                left: '55.4%',
                top: '75.2%',
                width: '15.2%',
                height: '15.6%',
                backgroundColor: '#FFFFFF',
                zIndex: 3,
              }}
            >
              <svg viewBox="0 0 160 95" style={{ width: '100%', height: '100%', display: 'block' }}>
                <path d="M 18 80 A 62 62 0 0 1 142 80" fill="none" stroke="#E2E8F0" strokeWidth="14" strokeLinecap="round" />
                <path
                  d="M 18 80 A 62 62 0 0 1 142 80"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray="195"
                  strokeDashoffset={
                    195 *
                    (1 -
                      (0.06 + 0.05 * (0.5 + 0.5 * Math.sin(localFrame * 0.08))) *
                        clampInterpolate(localFrame, [0, 24], [0, 1]))
                  }
                />
                <text x="80" y="76" textAnchor="middle" fill="#0F2D5E" fontFamily={MAGKOM_THEME.typography.display} fontSize="26" fontWeight="800">
                  0%
                </text>
              </svg>
            </div>
          </>
        )}

        {/* 2. ADMIN VERIFIKASI (05) */}
        {variant === 'admin-verifikasi' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={15.8} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={78.6} heightPct={11.4} />

            {/* 4 KPI Cards Sweep + Count-Up + Sparklines */}
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={18.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={1} leftPct={38.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={2} leftPct={58.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={3} leftPct={78.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />

            <KpiCountOverlay localFrame={localFrame} delay={4} target={10} leftPct={23.2} topPct={30.5} widthPct={3.1} heightPct={3.6} />
            <KpiCountOverlay localFrame={localFrame} delay={8} target={1} leftPct={43.2} topPct={30.5} widthPct={2.1} heightPct={3.6} />
            <KpiCountOverlay localFrame={localFrame} delay={12} target={9} leftPct={63.2} topPct={30.5} widthPct={2.1} heightPct={3.6} />

            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={31.8} topPct={30.8} widthPct={3.8} heightPct={4.5} color="#2563EB" cardIndex={0} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={51.8} topPct={30.8} widthPct={3.8} heightPct={4.5} color="#F59E0B" cardIndex={1} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={71.8} topPct={30.8} widthPct={3.8} heightPct={4.5} color="#0EA5E9" cardIndex={2} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={91.8} topPct={30.8} widthPct={3.8} heightPct={4.5} color="#60A5FA" cardIndex={3} />

            {/* Replace green card 3 icon/pill & table status pill with MAGKOM cyan-blue */}
            <BlueIconPatch leftPct={59.8} topPct={30.4} widthPct={2.5} heightPct={4.2} glyph="✓" />
            <BluePillPatch leftPct={65.2} topPct={31.4} widthPct={4.8} heightPct={2.8} text="↑ Diterima" />
            <BluePillPatch leftPct={80.2} topPct={89.4} widthPct={5.8} heightPct={3.2} text="● Diterima" />

            {/* Interactive filter tab switch, live search typing, CTA Terapkan sweep, & active row highlight */}
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={localFrame < 48 ? 18.2 : 41.6}
              topPct={44.3}
              widthPct={localFrame < 48 ? 13.6 : 7.4}
              heightPct={5.0}
              delay={12}
            />
            <SearchTypingOverlay
              localFrame={localFrame}
              query="Tim Inovasi..."
              placeholder="Cari nama..."
              leftPct={22.3}
              topPct={60.2}
              widthPct={17.5}
              heightPct={2.8}
              startAt={18}
            />
            <CtaButtonSheen localFrame={localFrame} leftPct={86.3} topPct={59.3} widthPct={8.4} heightPct={4.6} />
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={20.0}
              topPct={87.2}
              widthPct={74.8}
              heightPct={7.8}
              delay={32}
              leftRail
            />
          </>
        )}

        {/* 3. ADMIN PENEMPATAN (06) */}
        {variant === 'admin-penempatan' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={24.3} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={78.6} heightPct={11.4} />

            {/* 5 KPI Cards Sweep + Count-Up + Sparklines */}
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={18.2} topPct={26.4} widthPct={14.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={1} leftPct={33.8} topPct={26.4} widthPct={14.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={2} leftPct={49.4} topPct={26.4} widthPct={14.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={3} leftPct={65.1} topPct={26.4} widthPct={14.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={4} leftPct={80.8} topPct={26.4} widthPct={14.4} heightPct={10.8} />

            <KpiCountOverlay localFrame={localFrame} delay={4} target={10} leftPct={23.0} topPct={30.2} widthPct={2.8} heightPct={3.5} />
            <KpiCountOverlay localFrame={localFrame} delay={8} target={6} leftPct={38.6} topPct={30.2} widthPct={2.0} heightPct={3.5} />
            <KpiCountOverlay localFrame={localFrame} delay={12} target={4} leftPct={54.2} topPct={30.2} widthPct={2.0} heightPct={3.5} />

            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={27.2} topPct={30.4} widthPct={3.8} heightPct={4.6} color="#2563EB" cardIndex={0} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={42.6} topPct={30.4} widthPct={3.8} heightPct={4.6} color="#0EA5E9" cardIndex={1} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={58.2} topPct={30.4} widthPct={3.8} heightPct={4.6} color="#3B82F6" cardIndex={2} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={74.6} topPct={30.4} widthPct={3.8} heightPct={4.6} color="#F59E0B" cardIndex={3} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={90.2} topPct={30.4} widthPct={3.8} heightPct={4.6} color="#F59E0B" cardIndex={4} />

            <BlueIconPatch leftPct={35.6} topPct={30.4} widthPct={2.3} heightPct={3.9} glyph="●" />
            <BluePillPatch leftPct={40.4} topPct={31.2} widthPct={2.9} heightPct={2.7} text="Aktif" />
            <BluePillPatch leftPct={83.8} topPct={95.6} widthPct={4.6} heightPct={3.2} text="Aktif" />

            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={localFrame < 44 ? 18.2 : 44.2}
              topPct={44.3}
              widthPct={localFrame < 44 ? 15.2 : 7.0}
              heightPct={5.0}
              delay={12}
            />
            <SearchTypingOverlay
              localFrame={localFrame}
              query="Tim Inovasi..."
              placeholder="Cari nama..."
              leftPct={22.3}
              topPct={60.4}
              widthPct={15.0}
              heightPct={2.8}
              startAt={16}
            />
            <CtaButtonSheen localFrame={localFrame} leftPct={19.9} topPct={66.2} widthPct={7.2} heightPct={4.6} />
            <HighlightBoxOverlay localFrame={localFrame} leftPct={20.0} topPct={92.5} widthPct={75.0} heightPct={7.5} delay={28} leftRail />
          </>
        )}

        {/* 4. PEMBIMBING DASHBOARD (07) */}
        {variant === 'pembimbing-dashboard' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={11.7} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={78.6} heightPct={21.0} />
            <CtaButtonSheen
              localFrame={localFrame}
              leftPct={20.4}
              topPct={24.5}
              widthPct={9.8}
              heightPct={4.7}
              radius={999}
              glowColor="rgba(255, 195, 0, 0.55)"
            />
            <BannerEqualizerOverlay
              localFrame={localFrame}
              fps={fps}
              leftPct={87.2}
              topPct={16.2}
              widthPct={7.4}
              heightPct={10.2}
            />

            <BluePillPatch leftPct={27.5} topPct={35.9} widthPct={6.2} heightPct={3.2} text="30% kuota" />

            {/* 3 KPI Cards Sweep + Count-Up + Dotted Strips */}
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={18.2} topPct={33.9} widthPct={17.3} heightPct={17.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={1} leftPct={36.7} topPct={33.9} widthPct={17.3} heightPct={17.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={2} leftPct={55.3} topPct={33.9} widthPct={17.3} heightPct={17.8} />

            <KpiCountOverlay localFrame={localFrame} delay={4} target={6} leftPct={19.5} topPct={44.6} widthPct={2.0} heightPct={4.2} />
            <KpiCountOverlay localFrame={localFrame} delay={8} target={16} leftPct={38.0} topPct={44.6} widthPct={3.7} heightPct={4.2} />
            <KpiCountOverlay localFrame={localFrame} delay={12} target={3} leftPct={56.5} topPct={44.6} widthPct={2.1} heightPct={4.2} />

            <DottedStripOverlay localFrame={localFrame} delay={6} leftPct={19.6} topPct={48.8} widthPct={13.5} heightPct={2.0} activeDots={7} activeColor="#02275D" />
            <DottedStripOverlay localFrame={localFrame} delay={12} leftPct={38.2} topPct={48.8} widthPct={13.5} heightPct={2.0} activeDots={6} activeColor="#2563EB" />
            <DottedStripOverlay localFrame={localFrame} delay={18} leftPct={56.7} topPct={48.8} widthPct={13.5} heightPct={2.0} activeDots={3} activeColor="#F59E0B" />

            {/* Calendar December 11 pulse + Perlu Perhatian highlight */}
            <CalendarActivePulse localFrame={localFrame} leftPct={87.2} topPct={46.2} />
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={74.6}
              topPct={67.2}
              widthPct={22.1}
              heightPct={19.4}
              radius={12}
              delay={18}
              fillTint="rgba(248, 113, 113, 0.05)"
            />

            {/* Distribusi Tugas 4 Animated Bars */}
            <div
              style={{
                position: 'absolute',
                left: '21.0%',
                top: '64.6%',
                width: '25.8%',
                height: '20.6%',
                backgroundColor: '#FFFFFF',
                zIndex: 3,
              }}
            >
              <svg viewBox="0 0 260 120" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
                {[
                  { val: 4, max: 6, color: '#94A3B8', text: '#0F2D5E' },
                  { val: 6, max: 6, color: '#02275D', text: '#FFFFFF' },
                  { val: 3, max: 6, color: '#FACC15', text: '#0F2D5E' },
                  { val: 3, max: 6, color: '#38BDF8', text: '#0F2D5E' },
                ].map((bar, idx) => {
                  const enter = animateSpring({
                    frame: localFrame,
                    fps,
                    delay: 8 + idx * 5,
                    config: SPRING_SNAPPY,
                  });
                  const wave = Math.sin(localFrame * 0.1 + idx * 1.1) * 4;
                  const targetH = (bar.val / bar.max) * 104;
                  const h = Math.max(16, Math.min(114, targetH * enter + wave * enter));
                  const x = 8 + idx * 63;
                  return (
                    <g key={idx}>
                      <rect x={x} y={4} width={50} height={112} rx={10} fill="#F1F5F9" />
                      <rect x={x} y={116 - h} width={50} height={h} rx={10} fill={bar.color} />
                      <text
                        x={x + 25}
                        y={116 - h / 2 + 5}
                        textAnchor="middle"
                        fill={bar.text}
                        fontFamily={MAGKOM_THEME.typography.mono}
                        fontSize="14"
                        fontWeight="800"
                      >
                        {Math.round(bar.val * enter)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Kuota Bimbingan Animated 30% Semi-Circle Gauge */}
            <div
              style={{
                position: 'absolute',
                left: '53.0%',
                top: '67.8%',
                width: '17.6%',
                height: '16.2%',
                backgroundColor: '#FFFFFF',
                zIndex: 3,
              }}
            >
              {(() => {
                const sweep = animateSpring({ frame: localFrame, fps, delay: 10, config: SPRING_SMOOTH });
                const pct = Math.round(30 * sweep);
                const arcLen = 195;
                const offset = arcLen * (1 - 0.3 * sweep);
                return (
                  <svg viewBox="0 0 160 95" style={{ width: '100%', height: '100%', display: 'block' }}>
                    <path d="M 18 80 A 62 62 0 0 1 142 80" fill="none" stroke="#E2E8F0" strokeWidth="15" strokeLinecap="round" />
                    <path
                      d="M 18 80 A 62 62 0 0 1 142 80"
                      fill="none"
                      stroke="#02275D"
                      strokeWidth="15"
                      strokeLinecap="round"
                      strokeDasharray={arcLen}
                      strokeDashoffset={offset}
                    />
                    <text x="80" y="76" textAnchor="middle" fill="#02275D" fontFamily={MAGKOM_THEME.typography.display} fontSize="26" fontWeight="800">
                      {pct}%
                    </text>
                  </svg>
                );
              })()}
            </div>
          </>
        )}

        {/* 5. PEMBIMBING TUGAS (08) */}
        {variant === 'pembimbing-tugas' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={19.9} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={78.6} heightPct={11.4} />
            <CtaButtonSheen localFrame={localFrame} leftPct={81.9} topPct={13.6} widthPct={12.6} heightPct={4.4} />

            {/* 4 KPI Cards Sweep + Count-Up + Sparklines */}
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={18.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={1} leftPct={38.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={2} leftPct={58.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />
            <KpiCardSweep localFrame={localFrame} cardIndex={3} leftPct={78.2} topPct={26.5} widthPct={18.4} heightPct={10.8} />

            <KpiCountOverlay localFrame={localFrame} delay={4} target={20} leftPct={23.2} topPct={30.5} widthPct={3.1} heightPct={3.6} />
            <KpiCountOverlay localFrame={localFrame} delay={8} target={7} leftPct={43.2} topPct={30.5} widthPct={2.1} heightPct={3.6} />
            <KpiCountOverlay localFrame={localFrame} delay={12} target={8} leftPct={63.2} topPct={30.5} widthPct={2.1} heightPct={3.6} />

            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={31.2} topPct={30.8} widthPct={4.2} heightPct={4.5} color="#0EA5E9" cardIndex={0} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={51.0} topPct={30.8} widthPct={4.2} heightPct={4.5} color="#2563EB" cardIndex={1} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={71.0} topPct={30.8} widthPct={4.2} heightPct={4.5} color="#38BDF8" cardIndex={2} />
            <MiniSparklineBars localFrame={localFrame} fps={fps} leftPct={90.8} topPct={30.8} widthPct={4.2} heightPct={4.5} color="#F59E0B" cardIndex={3} />

            <BlueIconPatch leftPct={20.0} topPct={31.2} widthPct={2.4} heightPct={4.0} glyph="≡" />
            <BluePillPatch leftPct={26.2} topPct={31.5} widthPct={3.7} heightPct={3.2} text="20 Total" />
            <BlueIconPatch leftPct={59.8} topPct={31.2} widthPct={2.4} heightPct={4.0} glyph="✓" />
            <BluePillPatch leftPct={65.0} topPct={32.4} widthPct={3.6} heightPct={2.8} text="↑ 40%" />

            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={localFrame < 42 ? 18.2 : 35.0}
              topPct={44.3}
              widthPct={localFrame < 42 ? 7.4 : 7.8}
              heightPct={5.0}
              radius={999}
              delay={10}
            />
            <SearchTypingOverlay
              localFrame={localFrame}
              query="SPBE Sleman..."
              placeholder="Cari nama, kampus, NIM..."
              leftPct={22.3}
              topPct={60.2}
              widthPct={18.5}
              heightPct={2.8}
              startAt={14}
            />
            <CtaButtonSheen localFrame={localFrame} leftPct={88.5} topPct={59.3} widthPct={6.4} heightPct={4.5} />
            <HighlightBoxOverlay localFrame={localFrame} leftPct={19.9} topPct={82.0} widthPct={75.0} heightPct={9.2} delay={24} leftRail />
          </>
        )}

        {/* 6. PESERTA LOGBOOK (09) */}
        {variant === 'peserta-logbook' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={26.8} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={78.6} heightPct={18.6} />

            {/* Banner Minggu ke-3 card highlight */}
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={78.2}
              topPct={13.1}
              widthPct={15.8}
              heightPct={12.9}
              radius={12}
              delay={6}
              fillTint="rgba(56, 189, 248, 0.08)"
            />

            {/* Animated 15% Progress Bar */}
            <div
              style={{
                position: 'absolute',
                left: '20.0%',
                top: '39.8%',
                width: '75.0%',
                height: '1.5%',
                borderRadius: 999,
                backgroundColor: '#E2E8F0',
                overflow: 'hidden',
                zIndex: 3,
              }}
            >
              <div
                style={{
                  width: `${clampInterpolate(localFrame, [6, 48], [0, 15.4], EASE_OUT_EXPO)}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #02275D 0%, #2563EB 65%, #38BDF8 100%)',
                  boxShadow: '0 0 10px rgba(56, 189, 248, 0.55)',
                }}
              />
            </div>

            {/* Week pills sequential scan settling & pulsing on Minggu 3 */}
            {(() => {
              const stepIdx = localFrame < 14 ? 0 : localFrame < 26 ? 1 : 2;
              const pillLefts = [20.1, 28.7, 37.3];
              return (
                <div
                  style={{
                    position: 'absolute',
                    left: `${pillLefts[stepIdx]}%`,
                    top: '43.4%',
                    width: '8.5%',
                    height: '4.5%',
                    borderRadius: 999,
                    border: '2px solid rgba(56, 189, 248, 0.85)',
                    boxShadow: `0 0 ${12 + Math.sin(localFrame * 0.16) * 6}px rgba(56, 189, 248, 0.55)`,
                    opacity: 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(localFrame * 0.16)),
                    pointerEvents: 'none',
                    zIndex: 4,
                  }}
                />
              );
            })()}

            {/* + Isi Logbook Mingguan CTA sheen + Logbook Minggu ke-1 row highlight */}
            <CtaButtonSheen
              localFrame={localFrame}
              leftPct={79.4}
              topPct={67.3}
              widthPct={15.2}
              heightPct={4.6}
              radius={999}
              glowColor="rgba(255, 195, 0, 0.55)"
            />
            <HighlightBoxOverlay localFrame={localFrame} leftPct={20.0} topPct={82.0} widthPct={74.6} heightPct={9.7} delay={20} leftRail />
          </>
        )}

        {/* 7. PESERTA SELESAI (10) — NEW LIVE VARIANT */}
        {variant === 'peserta-selesai' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={11.7} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={79.6} heightPct={19.6} />
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={18.2} topPct={33.4} widthPct={79.6} heightPct={34.4} />
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={88.2}
              topPct={38.0}
              widthPct={6.3}
              heightPct={3.8}
              radius={999}
              delay={10}
              fillTint="rgba(56, 189, 248, 0.1)"
            />
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={21.5}
              topPct={55.6}
              widthPct={72.9}
              heightPct={8.3}
              radius={10}
              delay={16}
              leftRail
            />
            <CtaButtonSheen localFrame={localFrame} leftPct={76.9} topPct={57.5} widthPct={16.3} heightPct={4.6} radius={8} />
          </>
        )}

        {/* 8. PESERTA PENDAFTARAN (11) — NEW LIVE VARIANT */}
        {variant === 'peserta-pendaftaran' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={17.6} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={78.6} heightPct={26.5} />

            {/* ✓ Selamat! Diterima Magang badge pulse */}
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={78.2}
              topPct={44.3}
              widthPct={16.5}
              heightPct={4.2}
              radius={999}
              delay={8}
              fillTint="rgba(56, 189, 248, 0.12)"
            />

            {/* 4 Info Cards staggered highlight */}
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={20.1} topPct={56.1} widthPct={17.8} heightPct={12.1} />
            <KpiCardSweep localFrame={localFrame} cardIndex={1} leftPct={39.0} topPct={56.1} widthPct={17.8} heightPct={12.1} />
            <KpiCardSweep localFrame={localFrame} cardIndex={2} leftPct={57.9} topPct={56.1} widthPct={17.8} heightPct={12.1} />
            <KpiCardSweep localFrame={localFrame} cardIndex={3} leftPct={76.8} topPct={56.1} widthPct={17.8} heightPct={12.1} />

            <CtaButtonSheen
              localFrame={localFrame}
              leftPct={47.0}
              topPct={73.1}
              widthPct={20.9}
              heightPct={4.7}
              radius={10}
              glowColor="rgba(255, 195, 0, 0.55)"
            />
            <HighlightBoxOverlay localFrame={localFrame} leftPct={20.1} topPct={92.6} widthPct={74.6} heightPct={7.0} delay={24} leftRail />
          </>
        )}

        {/* 9. PESERTA SELESAI MAGANG (12) — NEW LIVE VARIANT */}
        {variant === 'peserta-selesai-magang' && (
          <>
            <SidebarActiveGlow localFrame={localFrame} topPct={35.6} />
            <HeroBannerSheen localFrame={localFrame} leftPct={18.2} topPct={10.2} widthPct={79.6} heightPct={18.5} />

            {/* 2 main summary cards staggered */}
            <KpiCardSweep localFrame={localFrame} cardIndex={0} leftPct={18.2} topPct={31.8} widthPct={38.8} heightPct={42.6} />
            <KpiCardSweep localFrame={localFrame} cardIndex={1} leftPct={59.0} topPct={31.8} widthPct={38.8} heightPct={42.6} />

            {/* Program Magang Tuntas pill + Dokumen Resmi Telah Terbit highlight + CTA Unduh PDF sheen */}
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={19.8}
              topPct={68.2}
              widthPct={20.7}
              heightPct={3.8}
              radius={999}
              delay={12}
              fillTint="rgba(56, 189, 248, 0.1)"
            />
            <HighlightBoxOverlay
              localFrame={localFrame}
              leftPct={60.6}
              topPct={42.1}
              widthPct={35.6}
              heightPct={14.0}
              radius={10}
              delay={18}
              leftRail
            />
            <CtaButtonSheen localFrame={localFrame} leftPct={60.6} topPct={66.0} widthPct={35.6} heightPct={5.8} radius={10} />
          </>
        )}
      </div>
    </div>
  );
};
