import { loadFont as loadLexend } from '@remotion/google-fonts/Lexend';
import { loadFont as loadSourceSans3 } from '@remotion/google-fonts/SourceSans3';

const lexend = loadLexend('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

const sourceSans3 = loadSourceSans3('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const LANDING_FONTS = {
  display: `${lexend.fontFamily}, "Inter", system-ui, sans-serif`,
  body: `${sourceSans3.fontFamily}, "Inter", system-ui, -apple-system, sans-serif`,
} as const;
