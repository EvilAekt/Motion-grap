import React from 'react';
import { Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  animateSpring,
  SPRING_OVERSHOOT,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../../animations/spring';
import { clampInterpolate } from '../../animations/motion-utils';
import { EASE_OUT_EXPO } from '../../animations/easing';
import { MAGKOM_PALETTE, MAGKOM_THEME } from '../../config/magkom-theme';
import { KineticText } from '../typography/KineticText';

export interface ThreeLogoLockupProps {
  readonly mode?: 'intro' | 'closing';
  readonly baseDelay?: number;
  readonly gap?: number;
}

/**
 * Renders the 3 official untouched MAGKOM partner/institution logos:
 * 1. Lambang Kabupaten Sleman (`sleman-crest.jpg`)
 * 2. Logo MI (`logo-mi.png`)
 * 3. Logo Gram (`logo-gram.png`)
 * Zero recoloring, cropping, stretching, or redrawing, and zero yellow border lines.
 */
export const ThreeLogoLockup: React.FC<ThreeLogoLockupProps> = ({
  mode = 'intro',
  baseDelay = 12,
  gap,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slemanEnter = animateSpring({
    frame,
    fps,
    delay: baseDelay,
    config: mode === 'intro' ? SPRING_SMOOTH : SPRING_SNAPPY,
  });
  const div1Grow = clampInterpolate(
    frame,
    [baseDelay + 8, baseDelay + 26],
    [0, mode === 'intro' ? 106 : 62],
    EASE_OUT_EXPO
  );
  const miEnter = animateSpring({
    frame,
    fps,
    delay: baseDelay + 12,
    config: mode === 'intro' ? SPRING_SMOOTH : SPRING_SNAPPY,
  });
  const div2Grow = clampInterpolate(
    frame,
    [baseDelay + 18, baseDelay + 36],
    [0, mode === 'intro' ? 106 : 62],
    EASE_OUT_EXPO
  );
  const gramEnter = animateSpring({
    frame,
    fps,
    delay: baseDelay + 24,
    config: mode === 'intro' ? SPRING_SMOOTH : SPRING_SNAPPY,
  });

  const slemanHeight = mode === 'intro' ? 152 : 86;
  const miHeight = mode === 'intro' ? 118 : 70;
  const gramHeight = mode === 'intro' ? 126 : 76;
  const rowGap = gap ?? (mode === 'intro' ? 46 : 34);

  const slemanTiltY = mode === 'intro' ? clampInterpolate(slemanEnter, [0, 1], [-22, 0]) : 0;
  const slemanTy = mode === 'closing' ? clampInterpolate(slemanEnter, [0, 1], [28, 0]) : 0;
  const miMaskPct = mode === 'intro' ? clampInterpolate(miEnter, [0, 1], [100, 0]) : 0;
  const miTy = mode === 'closing' ? clampInterpolate(miEnter, [0, 1], [28, 0]) : 0;
  const gramRotate = mode === 'intro' ? clampInterpolate(gramEnter, [0, 1], [-24, 0]) : 0;
  const gramClipPct = mode === 'intro' ? clampInterpolate(gramEnter, [0, 1], [0, 75]) : 75;
  const gramTy = mode === 'closing' ? clampInterpolate(gramEnter, [0, 1], [28, 0]) : 0;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: rowGap,
      }}
    >
      {/* Logo 1: Sleman Crest (original asset, untouched proportions & colors, clean icy-blue rim) */}
      <div
        style={{
          perspective: 900,
          transform: `translate3d(0, ${slemanTy}px, 0) scale(${0.84 + slemanEnter * 0.16})`,
          opacity: clampInterpolate(slemanEnter, [0, 0.35], [0, 1]),
        }}
      >
        <div
          style={{
            transform: `rotateY(${slemanTiltY}deg)`,
            borderRadius: mode === 'intro' ? 14 : 10,
            overflow: 'hidden',
            boxShadow:
              '0 18px 46px rgba(0, 0, 0, 0.72), 0 0 32px rgba(56, 189, 248, 0.22)',
            border: '1px solid rgba(186, 230, 255, 0.28)',
          }}
        >
          <Img
            src={staticFile('magkom/branding/sleman-crest.jpg')}
            alt="Lambang Kabupaten Sleman"
            style={{ height: slemanHeight, width: 'auto', display: 'block' }}
          />
        </div>
      </div>

      {/* Cool Ice-Blue/White Divider 1 */}
      <div
        style={{
          width: 1.5,
          height: div1Grow,
          background:
            'linear-gradient(180deg, transparent, rgba(186, 230, 255, 0.55), rgba(56, 189, 248, 0.35), transparent)',
          opacity: 0.9,
        }}
      />

      {/* Logo 2: MI (original transparent PNG, white + orange dot untouched) */}
      <div
        style={{
          position: 'relative',
          transform: `translate3d(0, ${miTy}px, 0) scale(${0.86 + miEnter * 0.14})`,
          opacity: clampInterpolate(miEnter, [0, 0.3], [0, 1]),
          clipPath: `inset(0 ${miMaskPct}% 0 0)`,
        }}
      >
        <Img
          src={staticFile('magkom/branding/logo-mi.png')}
          alt="Logo MI"
          style={{
            height: miHeight,
            width: 'auto',
            display: 'block',
            filter: 'drop-shadow(0 12px 28px rgba(0, 0, 0, 0.65))',
          }}
        />
      </div>

      {/* Cool Ice-Blue/White Divider 2 */}
      <div
        style={{
          width: 1.5,
          height: div2Grow,
          background:
            'linear-gradient(180deg, transparent, rgba(186, 230, 255, 0.55), rgba(56, 189, 248, 0.35), transparent)',
          opacity: 0.9,
        }}
      />

      {/* Logo 3: Gram (original transparent PNG, purple & orange untouched) */}
      <div
        style={{
          position: 'relative',
          transform: `translate3d(0, ${gramTy}px, 0) scale(${0.8 + gramEnter * 0.2}) rotate(${gramRotate}deg)`,
          opacity: clampInterpolate(gramEnter, [0, 0.3], [0, 1]),
          clipPath: `circle(${gramClipPct}% at 50% 50%)`,
        }}
      >
        <Img
          src={staticFile('magkom/branding/logo-gram.png')}
          alt="Logo Gram"
          style={{
            height: gramHeight,
            width: 'auto',
            display: 'block',
            filter: 'drop-shadow(0 14px 32px rgba(0, 0, 0, 0.7))',
          }}
        />
      </div>
    </div>
  );
};

export interface HeadlineSegment {
  readonly text: string;
  readonly accent?: 'ice' | 'cyan' | 'gold';
  readonly underline?: boolean;
}

export interface EditorialHeadlineProps {
  readonly segments: readonly HeadlineSegment[];
  readonly delay?: number;
  readonly staggerFrames?: number;
  readonly fontSize?: number;
  readonly lineHeight?: number;
  readonly align?: 'left' | 'center';
  readonly travelY?: number;
  readonly enableAccentCharReveal?: boolean;
  readonly enableSheen?: boolean;
}

/**
 * Editorial word-by-word masked kinetic reveal with 3D character overshoot on accented words,
 * tracking settle, specular highlight sheen sweep, and sleek underline.
 */
export const EditorialHeadline: React.FC<EditorialHeadlineProps> = ({
  segments,
  delay = 4,
  staggerFrames = 3,
  fontSize = 54,
  lineHeight = 1.08,
  align = 'left',
  travelY = 38,
  enableAccentCharReveal = true,
  enableSheen = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wordItems = React.useMemo(() => {
    const items: Array<{
      word: string;
      accent?: 'ice' | 'cyan' | 'gold';
      underline?: boolean;
      index: number;
    }> = [];
    let idx = 0;
    for (const seg of segments) {
      const words = seg.text.split(' ').filter((w) => w.length > 0);
      for (const w of words) {
        items.push({ word: w, accent: seg.accent, underline: seg.underline, index: idx });
        idx += 1;
      }
    }
    return items;
  }, [segments]);

  const trackSpring = animateSpring({
    frame,
    fps,
    delay,
    config: SPRING_SMOOTH,
  });
  const trackingEm = clampInterpolate(trackSpring, [0, 1], [0.025, -0.02]);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        alignItems: 'baseline',
        columnGap: Math.round(fontSize * 0.26),
        rowGap: Math.round(fontSize * 0.1),
        fontFamily: MAGKOM_THEME.typography.display,
        fontSize,
        fontWeight: 700,
        lineHeight,
        letterSpacing: `${trackingEm.toFixed(4)}em`,
        perspective: 900,
      }}
    >
      {wordItems.map((item) => {
        const itemDelay = delay + item.index * staggerFrames;
        const p = animateSpring({
          frame,
          fps,
          delay: itemDelay,
          config: item.accent ? SPRING_OVERSHOOT : SPRING_SNAPPY,
        });

        const y = clampInterpolate(p, [0, 1], [travelY, 0]);
        const scale = item.accent ? clampInterpolate(p, [0, 0.7, 1], [0.88, 1.05, 1]) : 1;
        const opacity = clampInterpolate(p, [0, 0.35], [0, 1]);

        const color =
          item.accent === 'ice'
            ? '#7DD3FC'
            : item.accent === 'cyan'
              ? MAGKOM_PALETTE.electricCyan
              : item.accent === 'gold'
                ? MAGKOM_PALETTE.gold
                : MAGKOM_PALETTE.white;

        const underlinePct = item.underline
          ? clampInterpolate(frame, [itemDelay + 6, itemDelay + 22], [0, 100], EASE_OUT_EXPO)
          : 0;

        const sheenCycle = frame - (itemDelay + 18);
        const sheenActive = enableSheen && Boolean(item.accent) && sheenCycle >= 0 && sheenCycle <= 26;
        const sheenX = clampInterpolate(sheenCycle, [0, 24], [-40, 140], EASE_OUT_EXPO);

        return (
          <span
            key={`${item.index}-${item.word}`}
            style={{
              display: 'inline-block',
              position: 'relative',
              overflow: 'hidden',
              paddingBottom: item.underline ? '0.2em' : '0.16em',
              marginBottom: item.underline ? '-0.2em' : '-0.16em',
            }}
          >
            {item.accent && enableAccentCharReveal ? (
              <span
                style={{
                  display: 'inline-flex',
                  color,
                  textShadow:
                    item.accent === 'ice' || item.accent === 'cyan'
                      ? '0 0 28px rgba(56, 189, 248, 0.48)'
                      : '0 0 26px rgba(255, 195, 0, 0.3)',
                }}
              >
                {Array.from(item.word).map((ch, cIdx) => {
                  const cp = animateSpring({
                    frame,
                    fps,
                    delay: itemDelay + cIdx * 2,
                    config: SPRING_OVERSHOOT,
                  });
                  const cy = clampInterpolate(cp, [0, 1], [travelY * 0.85, 0]);
                  const crx = clampInterpolate(cp, [0, 1], [36, 0]);
                  const csc = clampInterpolate(cp, [0, 0.72, 1], [0.82, 1.07, 1]);
                  const cop = clampInterpolate(cp, [0, 0.35], [0, 1]);
                  return (
                    <span
                      key={`${cIdx}-${ch}`}
                      style={{
                        display: 'inline-block',
                        transform: `translate3d(0, ${cy}px, 0) rotateX(${crx}deg) scale(${csc})`,
                        opacity: cop,
                        transformOrigin: 'center bottom',
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            ) : (
              <span
                style={{
                  display: 'inline-block',
                  color,
                  transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
                  opacity,
                  textShadow:
                    item.accent === 'ice' || item.accent === 'cyan'
                      ? '0 0 28px rgba(56, 189, 248, 0.42)'
                      : item.accent === 'gold'
                        ? '0 0 26px rgba(255, 195, 0, 0.3)'
                        : undefined,
                }}
              >
                {item.word}
              </span>
            )}
            {sheenActive && (
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${sheenX}%`,
                  width: '34%',
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent)',
                  transform: 'skewX(-22deg)',
                  pointerEvents: 'none',
                }}
              />
            )}
            {item.underline && (
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 2,
                  height: 3,
                  width: `${underlinePct}%`,
                  borderRadius: 2,
                  background:
                    item.accent === 'gold'
                      ? `linear-gradient(90deg, ${MAGKOM_PALETTE.gold}, rgba(255, 195, 0, 0.25))`
                      : 'linear-gradient(90deg, #BAE6FD, #38BDF8, transparent)',
                  boxShadow:
                    item.accent === 'gold'
                      ? '0 0 12px rgba(255, 195, 0, 0.45)'
                      : '0 0 14px rgba(56, 189, 248, 0.6)',
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};

export interface KineticKickerProps {
  readonly text: string;
  readonly delay?: number;
  readonly align?: 'left' | 'center';
  readonly fontSize?: number;
}

/**
 * Mono category kicker with expanding glowing cyan accent hairline, pulsing dot, and per-char reveal.
 */
export const KineticKicker: React.FC<KineticKickerProps> = ({
  text,
  delay = 2,
  align = 'left',
  fontSize = 16.5,
}) => {
  const frame = useCurrentFrame();
  const beamW = clampInterpolate(frame, [delay, delay + 18], [0, 28], EASE_OUT_EXPO);
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.16);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        gap: 10,
      }}
    >
      <span
        style={{
          width: beamW,
          height: 2,
          borderRadius: 2,
          background: 'linear-gradient(90deg, transparent, #38BDF8)',
          boxShadow: '0 0 10px rgba(56, 189, 248, 0.65)',
        }}
      />
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#7DD3FC',
          boxShadow: `0 0 ${Math.round(10 + pulse * 8)}px rgba(125, 211, 252, 0.9)`,
          opacity: pulse,
        }}
      />
      <KineticText
        text={text}
        mode="chars"
        delay={delay}
        staggerFrames={1}
        travelY={14}
        style={{
          fontFamily: MAGKOM_THEME.typography.mono,
          fontSize,
          letterSpacing: '0.18em',
          color: '#7DD3FC',
          fontWeight: 700,
        }}
      />
      {align === 'center' && (
        <span
          style={{
            width: beamW,
            height: 2,
            borderRadius: 2,
            background: 'linear-gradient(90deg, #38BDF8, transparent)',
            boxShadow: '0 0 10px rgba(56, 189, 248, 0.65)',
          }}
        />
      )}
    </div>
  );
};

export interface SpotlightRegionProps {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly color?: 'cyan' | 'ice';
  readonly label?: string;
}

/**
 * Sleek cool ice-blue corner-bracket focus frame highlighting live UI regions
 * inside FloatingScreen3D without yellow borders.
 */
export const SpotlightRegion: React.FC<SpotlightRegionProps> = ({
  x,
  y,
  width,
  height,
  enterFrame,
  exitFrame,
  color = 'cyan',
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < enterFrame || frame > exitFrame + 14) {
    return null;
  }

  const enter = animateSpring({
    frame,
    fps,
    delay: enterFrame,
    config: SPRING_SNAPPY,
  });
  const exit = clampInterpolate(frame, [exitFrame, exitFrame + 12], [1, 0]);
  const opacity = clampInterpolate(enter, [0, 0.35], [0, 1]) * exit;
  const scale = clampInterpolate(enter, [0, 1], [1.05, 1]);
  const pulse = 0.85 + Math.sin((frame - enterFrame) * 0.16) * 0.15;

  const stroke = color === 'ice' ? '#7DD3FC' : MAGKOM_PALETTE.electricCyan;
  const glow = '0 0 24px rgba(56, 189, 248, 0.38), inset 0 0 16px rgba(56, 189, 248, 0.08)';
  const cornerLen = 20;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        borderRadius: 14,
        backgroundColor: 'rgba(56, 189, 248, 0.04)',
        boxShadow: glow,
        transform: `scale(${scale})`,
        opacity: opacity * pulse,
        pointerEvents: 'none',
        zIndex: 14,
      }}
    >
      <div style={{ position: 'absolute', left: -1, top: -1, width: cornerLen, height: cornerLen, borderTop: `2.5px solid ${stroke}`, borderLeft: `2.5px solid ${stroke}`, borderTopLeftRadius: 10 }} />
      <div style={{ position: 'absolute', right: -1, top: -1, width: cornerLen, height: cornerLen, borderTop: `2.5px solid ${stroke}`, borderRight: `2.5px solid ${stroke}`, borderTopRightRadius: 10 }} />
      <div style={{ position: 'absolute', left: -1, bottom: -1, width: cornerLen, height: cornerLen, borderBottom: `2.5px solid ${stroke}`, borderLeft: `2.5px solid ${stroke}`, borderBottomLeftRadius: 10 }} />
      <div style={{ position: 'absolute', right: -1, bottom: -1, width: cornerLen, height: cornerLen, borderBottom: `2.5px solid ${stroke}`, borderRight: `2.5px solid ${stroke}`, borderBottomRightRadius: 10 }} />

      {label && (
        <div
          style={{
            position: 'absolute',
            left: 12,
            top: -15,
            padding: '4px 12px',
            borderRadius: 999,
            backgroundColor: '#0C2D6B',
            border: '1px solid rgba(125, 211, 252, 0.45)',
            color: '#E0F2FE',
            fontFamily: MAGKOM_THEME.typography.mono,
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: '0.06em',
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.45)',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

export interface FloatingGlassBadgeProps {
  readonly kicker: React.ReactNode;
  readonly title: React.ReactNode;
  readonly subtitle?: React.ReactNode;
  readonly accent?: 'cyan' | 'ice';
  readonly delay?: number;
  readonly fromX?: number;
  readonly fromY?: number;
  readonly active?: boolean;
  readonly style?: React.CSSProperties;
}

/**
 * NeuraFlow-style frosted dark-navy glass card with cool hairline border & top specular sheen.
 * Strictly zero yellow border outlines.
 */
export const FloatingGlassBadge: React.FC<FloatingGlassBadgeProps> = ({
  kicker,
  title,
  subtitle,
  accent = 'cyan',
  delay = 0,
  fromX = 0,
  fromY = 24,
  active = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = animateSpring({
    frame,
    fps,
    delay,
    config: SPRING_SNAPPY,
  });

  const tx = clampInterpolate(enter, [0, 1], [fromX, 0]);
  const ty = clampInterpolate(enter, [0, 1], [fromY, 0]);
  const sc = clampInterpolate(enter, [0, 1], [0.92, active ? 1.02 : 1]);
  const opacity = clampInterpolate(enter, [0, 0.35], [0, 1]);
  const floatY = Math.sin((frame - delay) * 0.05) * 2.5 * enter;

  const kickerColor = accent === 'ice' ? '#BAE6FD' : '#7DD3FC';

  return (
    <div
      style={{
        position: 'relative',
        background:
          'linear-gradient(180deg, rgba(16, 36, 76, 0.78) 0%, rgba(6, 16, 38, 0.88) 100%)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: active
          ? '1px solid rgba(125, 211, 252, 0.48)'
          : '1px solid rgba(148, 197, 255, 0.18)',
        borderRadius: 16,
        padding: '13px 18px',
        boxShadow: active
          ? '0 22px 48px rgba(0, 0, 0, 0.58), 0 0 32px rgba(56, 189, 248, 0.24)'
          : '0 18px 40px rgba(0, 0, 0, 0.5)',
        transform: `translate3d(${tx}px, ${ty + floatY}px, 0) scale(${sc})`,
        opacity,
        ...style,
      }}
    >
      {/* Top-edge specular highlight */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '14%',
          right: '14%',
          height: 1,
          background: active
            ? 'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.82), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(148, 197, 255, 0.35), transparent)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          fontFamily: MAGKOM_THEME.typography.mono,
          fontSize: 11.5,
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: kickerColor,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily: MAGKOM_THEME.typography.display,
          fontSize: 18,
          fontWeight: 700,
          color: MAGKOM_PALETTE.white,
          marginTop: 2,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            fontFamily: MAGKOM_THEME.typography.body,
            fontSize: 13.5,
            color: '#CBD5E1',
            marginTop: 2,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

export interface GlassStepCardProps {
  readonly badge: string;
  readonly title: string;
  readonly desc: string;
  readonly active?: boolean;
  readonly delay?: number;
  readonly fromX?: number;
  readonly fromY?: number;
  readonly compact?: boolean;
  readonly style?: React.CSSProperties;
}

/**
 * Clean frosted glass step/stage card with top-edge specular glow and zero yellow border outlines.
 */
export const GlassStepCard: React.FC<GlassStepCardProps> = ({
  badge,
  title,
  desc,
  active = false,
  delay = 0,
  fromX = 0,
  fromY = 24,
  compact = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = animateSpring({ frame, fps, delay, config: SPRING_SNAPPY });
  const tx = clampInterpolate(p, [0, 1], [fromX, 0]);
  const ty = clampInterpolate(p, [0, 1], [fromY, 0]);
  const opacity = clampInterpolate(p, [0, 0.4], [0, 1]);

  return (
    <div
      style={{
        position: 'relative',
        background: active
          ? 'linear-gradient(180deg, rgba(22, 54, 112, 0.88) 0%, rgba(8, 22, 52, 0.94) 100%)'
          : 'linear-gradient(180deg, rgba(14, 30, 64, 0.72) 0%, rgba(6, 15, 36, 0.84) 100%)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: active
          ? '1px solid rgba(125, 211, 252, 0.5)'
          : '1px solid rgba(148, 197, 255, 0.18)',
        borderRadius: 16,
        padding: compact ? '14px 20px' : '17px 22px',
        boxShadow: active
          ? '0 22px 48px rgba(0, 0, 0, 0.62), 0 0 32px rgba(56, 189, 248, 0.24)'
          : '0 18px 36px rgba(0, 0, 0, 0.45)',
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${active ? 1.02 : 1})`,
        opacity,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '14%',
          right: '14%',
          height: 1.5,
          background: active
            ? 'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.88), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(148, 197, 255, 0.28), transparent)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          fontFamily: MAGKOM_THEME.typography.mono,
          fontSize: 12.5,
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: active ? '#7DD3FC' : '#94A3B8',
        }}
      >
        {badge}
      </div>
      <div
        style={{
          fontFamily: MAGKOM_THEME.typography.display,
          fontSize: compact ? 19 : 21,
          fontWeight: 700,
          color: MAGKOM_PALETTE.white,
          marginTop: 3,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: MAGKOM_THEME.typography.body,
          fontSize: compact ? 14 : 15.5,
          color: '#CBD5E1',
          marginTop: 2,
        }}
      >
        {desc}
      </div>
    </div>
  );
};

export interface OrbitalRingStageProps {
  readonly startFrame: number;
  readonly title: string;
  readonly subtitle: string;
  readonly satellites: readonly { readonly label: string; readonly angleOffsetDeg: number }[];
}

/**
 * NeuraFlow-inspired concentric rotating glowing orbital rings with orbiting glass badges.
 */
export const OrbitalRingStage: React.FC<OrbitalRingStageProps> = ({
  startFrame,
  title,
  subtitle,
  satellites,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const enter = animateSpring({ frame, fps, delay: startFrame, config: SPRING_SMOOTH });
  const ringScale = clampInterpolate(enter, [0, 1], [0.76, 1]);
  const opacity = clampInterpolate(enter, [0, 0.35], [0, 1]);
  const rot1 = localFrame * 0.55;
  const rot2 = -localFrame * 0.38;

  return (
    <div
      style={{
        position: 'relative',
        width: 720,
        height: 720,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${ringScale})`,
        opacity,
      }}
    >
      {/* Center glowing sapphire radial core */}
      <div
        style={{
          position: 'absolute',
          width: 340,
          height: 340,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(37, 99, 235, 0.22) 48%, transparent 74%)',
          border: '1.5px solid rgba(186, 230, 255, 0.45)',
          boxShadow:
            '0 0 68px rgba(56, 189, 248, 0.35), inset 0 0 42px rgba(125, 211, 252, 0.2)',
        }}
      />

      {/* Rotating concentric glowing arc rings */}
      <svg
        width="720"
        height="720"
        viewBox="0 0 720 720"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <g transform={`rotate(${rot1} 360 360)`}>
          <circle
            cx="360"
            cy="360"
            r="235"
            fill="none"
            stroke="rgba(125, 211, 252, 0.45)"
            strokeWidth="2"
            strokeDasharray="360 120 220 140"
            strokeLinecap="round"
          />
        </g>
        <g transform={`rotate(${rot2} 360 360)`}>
          <circle
            cx="360"
            cy="360"
            r="325"
            fill="none"
            stroke="rgba(56, 189, 248, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="480 180 280 160"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Center hero statement */}
      <div style={{ textAlign: 'center', zIndex: 4 }}>
        <div
          style={{
            fontFamily: MAGKOM_THEME.typography.display,
            fontSize: 64,
            fontWeight: 800,
            color: MAGKOM_PALETTE.white,
            lineHeight: 1.02,
            textShadow: '0 0 32px rgba(125, 211, 252, 0.45)',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: MAGKOM_THEME.typography.body,
            fontSize: 26,
            fontWeight: 500,
            color: '#BAE6FD',
            marginTop: 6,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Orbiting circular/pill frosted-glass badges */}
      {satellites.map((sat, idx) => {
        const deg = sat.angleOffsetDeg + localFrame * 0.45;
        const rad = (deg * Math.PI) / 180;
        const r = idx % 2 === 0 ? 245 : 318;
        const sx = Math.cos(rad) * r;
        const sy = Math.sin(rad) * r;
        return (
          <div
            key={sat.label}
            style={{
              position: 'absolute',
              padding: '10px 18px',
              borderRadius: 999,
              background:
                'linear-gradient(180deg, rgba(16, 40, 86, 0.88) 0%, rgba(7, 20, 48, 0.94) 100%)',
              border: '1px solid rgba(186, 230, 255, 0.42)',
              boxShadow:
                '0 14px 32px rgba(0, 0, 0, 0.55), 0 0 22px rgba(56, 189, 248, 0.32)',
              transform: `translate3d(${sx}px, ${sy}px, 0)`,
              fontFamily: MAGKOM_THEME.typography.mono,
              fontSize: 13.5,
              fontWeight: 700,
              color: MAGKOM_PALETTE.white,
              whiteSpace: 'nowrap',
              zIndex: 6,
            }}
          >
            ● {sat.label}
          </div>
        );
      })}
    </div>
  );
};

export interface CheckmarkConfirmationRingProps {
  readonly startFrame: number;
  readonly title: string;
  readonly subtitle: string;
}

/**
 * iBanPay-inspired animated SVG circular progress ring + checkmark confirmation modal.
 */
export const CheckmarkConfirmationRing: React.FC<CheckmarkConfirmationRingProps> = ({
  startFrame,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame) {
    return null;
  }

  const enter = animateSpring({ frame, fps, delay: startFrame, config: SPRING_OVERSHOOT });
  const ringPct = clampInterpolate(frame, [startFrame + 2, startFrame + 24], [0, 1], EASE_OUT_EXPO);
  const checkPct = clampInterpolate(frame, [startFrame + 14, startFrame + 30], [0, 1], EASE_OUT_EXPO);

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const checkLen = 64;

  return (
    <div
      style={{
        position: 'relative',
        background:
          'linear-gradient(180deg, rgba(14, 34, 72, 0.92) 0%, rgba(5, 14, 34, 0.96) 100%)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '1px solid rgba(125, 211, 252, 0.45)',
        borderRadius: 24,
        padding: '36px 52px',
        boxShadow:
          '0 36px 84px rgba(0, 0, 0, 0.82), 0 0 64px rgba(56, 189, 248, 0.34)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        transform: `scale(${clampInterpolate(enter, [0, 1], [0.84, 1])})`,
        opacity: clampInterpolate(enter, [0, 0.35], [0, 1]),
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '16%',
          right: '16%',
          height: 1.5,
          background:
            'linear-gradient(90deg, transparent, rgba(186, 230, 255, 0.85), transparent)',
        }}
      />

      <svg width="120" height="120" viewBox="0 0 120 120">
        <defs>
          <linearGradient id="checkRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="rgba(16, 185, 129, 0.08)"
          stroke="rgba(148, 197, 255, 0.16)"
          strokeWidth="5"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#checkRingGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ringPct)}
          transform="rotate(-90 60 60)"
        />
        <path
          d="M 40 61 L 54 75 L 82 46"
          fill="none"
          stroke="#6EE7B7"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={checkLen}
          strokeDashoffset={checkLen * (1 - checkPct)}
        />
      </svg>

      <div
        style={{
          fontFamily: MAGKOM_THEME.typography.display,
          fontSize: 30,
          fontWeight: 800,
          color: MAGKOM_PALETTE.white,
          textAlign: 'center',
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: MAGKOM_THEME.typography.body,
          fontSize: 17,
          color: '#BAE6FD',
          textAlign: 'center',
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};
