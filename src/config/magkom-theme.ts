import type { ProductTheme } from './product-theme';
import {
  EASE_CINEMATIC,
  EASE_IN_OUT_QUART,
  EASE_OUT_BACK,
  EASE_OUT_EXPO,
  EASE_SNAPPY,
} from '../animations/easing';
import {
  SPRING_BOUNCY,
  SPRING_HEAVY,
  SPRING_OVERSHOOT,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../animations/spring';
import { FONTS } from './video-presets';

/**
 * Official MAGKOM brand color tokens matching CSS Peeper palette:
 * Dark backgrounds: #000000, #212529, #02275D
 * Brand blues: #003566, #01347C, #3F51B5
 * Golden accents: #FFC300, #FFCB05
 * Light surfaces: #FFFFFF
 * Secondary text/details: #AAAAAA, #BBBBBB
 */
export const MAGKOM_PALETTE = {
  black: '#000000',
  midnight: '#020816',
  sapphire: '#061B3F',
  charcoal: '#212529',
  deepNavy: '#02275D',
  brandBlue: '#003566',
  royalBlue: '#01347C',
  indigoBlue: '#3F51B5',
  electricBlue: '#2563EB',
  electricCyan: '#38BDF8',
  gold: '#FFC300',
  goldBright: '#FFCB05',
  white: '#FFFFFF',
  mutedGray: '#AAAAAA',
  silverGray: '#BBBBBB',
  glassBg: 'rgba(5, 18, 44, 0.74)',
  glassBorder: 'rgba(148, 197, 255, 0.24)',
} as const;

export const MAGKOM_THEME: ProductTheme = {
  id: 'magkom-navy-gold',
  brand: {
    name: 'MAGKOM',
    tagline: 'Sistem Informasi Manajemen dan Tata Kelola Magang',
    domain: 'diskominfo.slemankab.go.id',
  },
  colors: {
    bg: MAGKOM_PALETTE.black,
    bgAlt: MAGKOM_PALETTE.deepNavy,
    surface: MAGKOM_PALETTE.charcoal,
    surfaceLight: MAGKOM_PALETTE.white,
    surfaceLightMuted: '#F5F7FA',
    text: MAGKOM_PALETTE.white,
    textDark: MAGKOM_PALETTE.charcoal,
    textMuted: MAGKOM_PALETTE.silverGray,
    textMutedDark: '#555E6B',
    primary: MAGKOM_PALETTE.royalBlue,
    secondary: MAGKOM_PALETTE.indigoBlue,
    success: MAGKOM_PALETTE.gold,
    warning: MAGKOM_PALETTE.goldBright,
    border: 'rgba(63, 81, 181, 0.38)',
    borderLight: 'rgba(2, 39, 93, 0.14)',
  },
  typography: {
    display: FONTS.display,
    body: FONTS.body,
    mono: FONTS.mono,
  },
  spacing: {
    pagePaddingX: 108,
    pagePaddingY: 84,
    cardRadius: 18,
    windowRadius: 22,
    pillRadius: 999,
  },
  gradients: {
    heroBackdrop:
      'radial-gradient(circle at 24% 20%, rgba(1, 52, 124, 0.45), transparent 54%), radial-gradient(circle at 82% 78%, rgba(63, 81, 181, 0.25), transparent 50%), radial-gradient(circle at 50% 95%, rgba(255, 195, 0, 0.08), transparent 44%)',
    primaryButton: `linear-gradient(135deg, ${MAGKOM_PALETTE.royalBlue} 0%, ${MAGKOM_PALETTE.indigoBlue} 100%)`,
    accentSweep: `linear-gradient(90deg, transparent, rgba(255, 195, 0, 0.55), rgba(63, 81, 181, 0.65), transparent)`,
  },
  shadows: {
    window:
      '0 42px 96px -18px rgba(0, 0, 0, 0.9), 0 0 68px rgba(1, 52, 124, 0.42), 0 0 28px rgba(63, 81, 181, 0.28)',
    card: '0 24px 54px -12px rgba(0, 0, 0, 0.72), 0 0 30px rgba(1, 52, 124, 0.24)',
    cardLight:
      '0 30px 72px -16px rgba(0, 0, 0, 0.65), 0 0 46px rgba(63, 81, 181, 0.26)',
    button: '0 14px 36px rgba(1, 52, 124, 0.55), 0 0 22px rgba(255, 195, 0, 0.22)',
  },
  glow: {
    primary: 'rgba(1, 52, 124, 0.52)',
    secondary: 'rgba(63, 81, 181, 0.45)',
    success: 'rgba(255, 195, 0, 0.45)',
  },
  animation: {
    ease: {
      out: EASE_OUT_EXPO,
      inOut: EASE_IN_OUT_QUART,
      snappy: EASE_SNAPPY,
      back: EASE_OUT_BACK,
      cinematic: EASE_CINEMATIC,
    },
    spring: {
      snappy: SPRING_SNAPPY,
      smooth: SPRING_SMOOTH,
      bouncy: SPRING_BOUNCY,
      heavy: SPRING_HEAVY,
      overshoot: SPRING_OVERSHOOT,
    },
  },
  camera: {
    defaultZoomTo: 1.05,
    defaultDriftAmplitude: 3.5,
    defaultPerspective: 1450,
  },
  transitions: {
    standardFrames: 15,
    quickFrames: 10,
  },
  audio: {
    bedVolume: 0.78,
    fadeInFrames: 18,
    fadeOutFrames: 36,
  },
};
