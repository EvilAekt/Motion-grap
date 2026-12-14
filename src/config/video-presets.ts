import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

const spaceGrotesk = loadSpaceGrotesk('normal', {
  weights: ['500', '600', '700'],
  subsets: ['latin'],
});

const jetBrainsMono = loadJetBrainsMono('normal', {
  weights: ['400', '500', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  display: `${spaceGrotesk.fontFamily}, "Inter", system-ui, sans-serif`,
  body: `${inter.fontFamily}, system-ui, -apple-system, sans-serif`,
  mono: `${jetBrainsMono.fontFamily}, "Consolas", monospace`,
} as const;

export interface VideoPreset {
  readonly id: string;
  readonly label: string;
  readonly width: number;
  readonly height: number;
  readonly fps: number;
}

export const VIDEO_PRESETS = {
  hd1080p30: { id: 'hd1080p30', label: 'Full HD 1080p @ 30 FPS', width: 1920, height: 1080, fps: 30 },
  hd1080p60: { id: 'hd1080p60', label: 'Full HD 1080p @ 60 FPS', width: 1920, height: 1080, fps: 60 },
  uhd4k30: { id: 'uhd4k30', label: '4K UHD @ 30 FPS', width: 3840, height: 2160, fps: 30 },
  vertical1080x1920: { id: 'vertical1080x1920', label: 'Vertical 9:16 @ 30 FPS', width: 1080, height: 1920, fps: 30 },
  square1080x1080: { id: 'square1080x1080', label: 'Square 1:1 @ 30 FPS', width: 1080, height: 1080, fps: 30 },
  cinema24fps: { id: 'cinema24fps', label: 'Cinema 1080p @ 24 FPS', width: 1920, height: 1080, fps: 24 },
  pal25fps: { id: 'pal25fps', label: 'Broadcast PAL 1080p @ 25 FPS', width: 1920, height: 1080, fps: 25 },
} as const satisfies Record<string, VideoPreset>;

export interface ColorPalette {
  readonly bg: string;
  readonly surface: string;
  readonly surfaceAlt: string;
  readonly text: string;
  readonly textMuted: string;
  readonly accent: string;
  readonly accentSecondary: string;
  readonly border: string;
}

export const PALETTES = {
  editorial: {
    bg: '#0D0E12',
    surface: '#161822',
    surfaceAlt: '#1F2332',
    text: '#F7F5EF',
    textMuted: '#A1A8BD',
    accent: '#FF5A36',
    accentSecondary: '#F7B955',
    border: 'rgba(247, 245, 239, 0.14)',
  },
  corporate: {
    bg: '#08101D',
    surface: '#0F1C30',
    surfaceAlt: '#162844',
    text: '#F1F5F9',
    textMuted: '#94A3B8',
    accent: '#38BDF8',
    accentSecondary: '#6366F1',
    border: 'rgba(148, 163, 184, 0.2)',
  },
  cinematic: {
    bg: '#07090D',
    surface: '#111622',
    surfaceAlt: '#1B2233',
    text: '#FAF8F5',
    textMuted: '#9EA8BA',
    accent: '#F59E0B',
    accentSecondary: '#14B8A6',
    border: 'rgba(250, 248, 245, 0.12)',
  },
  infographic: {
    bg: '#0A0F1A',
    surface: '#11192B',
    surfaceAlt: '#1A243C',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    accent: '#10B981',
    accentSecondary: '#3B82F6',
    border: 'rgba(148, 163, 184, 0.18)',
  },
  showcase: {
    bg: '#090714',
    surface: '#131026',
    surfaceAlt: '#1C1738',
    text: '#FFFFFF',
    textMuted: '#B0ABD4',
    accent: '#A855F7',
    accentSecondary: '#22D3EE',
    border: 'rgba(176, 171, 212, 0.18)',
  },
} as const satisfies Record<string, ColorPalette>;
