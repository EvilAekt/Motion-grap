import type { SpringConfig } from 'remotion';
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

export interface ProductTheme {
  readonly id: string;
  readonly brand: {
    readonly name: string;
    readonly tagline: string;
    readonly domain: string;
  };
  readonly colors: {
    readonly bg: string;
    readonly bgAlt: string;
    readonly surface: string;
    readonly surfaceLight: string;
    readonly surfaceLightMuted: string;
    readonly text: string;
    readonly textDark: string;
    readonly textMuted: string;
    readonly textMutedDark: string;
    readonly primary: string;
    readonly secondary: string;
    readonly success: string;
    readonly warning: string;
    readonly border: string;
    readonly borderLight: string;
  };
  readonly typography: {
    readonly display: string;
    readonly body: string;
    readonly mono: string;
  };
  readonly spacing: {
    readonly pagePaddingX: number;
    readonly pagePaddingY: number;
    readonly cardRadius: number;
    readonly windowRadius: number;
    readonly pillRadius: number;
  };
  readonly gradients: {
    readonly heroBackdrop: string;
    readonly primaryButton: string;
    readonly accentSweep: string;
  };
  readonly shadows: {
    readonly window: string;
    readonly card: string;
    readonly cardLight: string;
    readonly button: string;
  };
  readonly glow: {
    readonly primary: string;
    readonly secondary: string;
    readonly success: string;
  };
  readonly animation: {
    readonly ease: {
      readonly out: (t: number) => number;
      readonly inOut: (t: number) => number;
      readonly snappy: (t: number) => number;
      readonly back: (t: number) => number;
      readonly cinematic: (t: number) => number;
    };
    readonly spring: {
      readonly snappy: Partial<SpringConfig>;
      readonly smooth: Partial<SpringConfig>;
      readonly bouncy: Partial<SpringConfig>;
      readonly heavy: Partial<SpringConfig>;
      readonly overshoot: Partial<SpringConfig>;
    };
  };
  readonly camera: {
    readonly defaultZoomTo: number;
    readonly defaultDriftAmplitude: number;
    readonly defaultPerspective: number;
  };
  readonly transitions: {
    readonly standardFrames: number;
    readonly quickFrames: number;
  };
  readonly audio: {
    readonly bedVolume: number;
    readonly fadeInFrames: number;
    readonly fadeOutFrames: number;
  };
}

const SHARED_ANIMATION: ProductTheme['animation'] = {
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
};

export const FINTECH_VIOLET_THEME: ProductTheme = {
  id: 'fintech-violet',
  brand: {
    name: 'VeloPay',
    tagline: 'Automated Treasury & Invoice Approvals',
    domain: 'velopay.io',
  },
  colors: {
    bg: '#090612',
    bgAlt: '#130C24',
    surface: '#1A1130',
    surfaceLight: '#FFFFFF',
    surfaceLightMuted: '#F5F3FF',
    text: '#FFFFFF',
    textDark: '#120C24',
    textMuted: '#B8AEDB',
    textMutedDark: '#5B5478',
    primary: '#7C3AED',
    secondary: '#A855F7',
    success: '#10B981',
    warning: '#F59E0B',
    border: 'rgba(168, 85, 247, 0.28)',
    borderLight: 'rgba(18, 12, 36, 0.1)',
  },
  typography: {
    display: FONTS.display,
    body: FONTS.body,
    mono: FONTS.mono,
  },
  spacing: {
    pagePaddingX: 112,
    pagePaddingY: 88,
    cardRadius: 20,
    windowRadius: 24,
    pillRadius: 999,
  },
  gradients: {
    heroBackdrop:
      'radial-gradient(circle at 25% 20%, rgba(124, 58, 237, 0.34), transparent 52%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.22), transparent 48%)',
    primaryButton: 'linear-gradient(135deg, #7C3AED 0%, #9333EA 100%)',
    accentSweep: 'linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.5), transparent)',
  },
  shadows: {
    window: '0 40px 90px -20px rgba(4, 2, 12, 0.85), 0 0 60px rgba(124, 58, 237, 0.24)',
    card: '0 24px 48px -12px rgba(4, 2, 12, 0.65)',
    cardLight: '0 28px 64px -14px rgba(10, 4, 28, 0.55), 0 0 40px rgba(124, 58, 237, 0.18)',
    button: '0 14px 32px rgba(124, 58, 237, 0.45)',
  },
  glow: {
    primary: 'rgba(124, 58, 237, 0.48)',
    secondary: 'rgba(192, 132, 252, 0.38)',
    success: 'rgba(16, 185, 129, 0.4)',
  },
  animation: SHARED_ANIMATION,
  camera: {
    defaultZoomTo: 1.05,
    defaultDriftAmplitude: 4,
    defaultPerspective: 1400,
  },
  transitions: {
    standardFrames: 15,
    quickFrames: 10,
  },
  audio: {
    bedVolume: 0.45,
    fadeInFrames: 18,
    fadeOutFrames: 28,
  },
};

export const ENTERPRISE_SLATE_THEME: ProductTheme = {
  ...FINTECH_VIOLET_THEME,
  id: 'enterprise-slate',
  brand: {
    name: 'Nexus Cloud',
    tagline: 'Unified Operations Platform',
    domain: 'nexuscloud.dev',
  },
  colors: {
    ...FINTECH_VIOLET_THEME.colors,
    bg: '#08101D',
    bgAlt: '#0F1C30',
    surface: '#162844',
    textMuted: '#94A3B8',
    primary: '#0284C7',
    secondary: '#38BDF8',
    border: 'rgba(56, 189, 248, 0.25)',
  },
  gradients: {
    heroBackdrop:
      'radial-gradient(circle at 25% 20%, rgba(2, 132, 199, 0.28), transparent 52%), radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.18), transparent 48%)',
    primaryButton: 'linear-gradient(135deg, #0284C7 0%, #2563EB 100%)',
    accentSweep: 'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.5), transparent)',
  },
  glow: {
    primary: 'rgba(2, 132, 199, 0.4)',
    secondary: 'rgba(56, 189, 248, 0.3)',
    success: 'rgba(16, 185, 129, 0.4)',
  },
};

export const MINIMAL_LIGHT_THEME: ProductTheme = {
  ...FINTECH_VIOLET_THEME,
  id: 'minimal-light',
  brand: {
    name: 'Clarity Workspace',
    tagline: 'Focus Without Friction',
    domain: 'clarity.app',
  },
  colors: {
    ...FINTECH_VIOLET_THEME.colors,
    bg: '#F8FAFC',
    bgAlt: '#EEF2FF',
    surface: '#FFFFFF',
    surfaceLight: '#FFFFFF',
    surfaceLightMuted: '#F1F5F9',
    text: '#0F172A',
    textDark: '#0F172A',
    textMuted: '#475569',
    textMutedDark: '#64748B',
    primary: '#4F46E5',
    secondary: '#6366F1',
    border: 'rgba(15, 23, 42, 0.12)',
    borderLight: 'rgba(15, 23, 42, 0.08)',
  },
  gradients: {
    heroBackdrop:
      'radial-gradient(circle at 20% 20%, rgba(79, 70, 229, 0.12), transparent 55%), radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.1), transparent 50%)',
    primaryButton: 'linear-gradient(135deg, #4F46E5 0%, #6366F1 100%)',
    accentSweep: 'linear-gradient(90deg, transparent, rgba(79, 70, 229, 0.3), transparent)',
  },
  shadows: {
    window: '0 32px 64px -16px rgba(15, 23, 42, 0.18)',
    card: '0 18px 36px -10px rgba(15, 23, 42, 0.12)',
    cardLight: '0 18px 36px -10px rgba(15, 23, 42, 0.12)',
    button: '0 12px 24px rgba(79, 70, 229, 0.25)',
  },
};
