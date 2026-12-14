import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { EASE_IN_OUT_QUART } from '../../animations/easing';
import { clampInterpolate } from '../../animations/motion-utils';
import { LANDING_TOKENS } from '../../data/magkom-landing-data';
import {
  LANDING_FAQ_HEIGHT,
  LandingFaqSection,
} from './landing/LandingFaqSection';
import {
  LANDING_FOOTER_HEIGHT,
  LandingFooterSection,
} from './landing/LandingFooterSection';
import {
  LANDING_HEADER_HERO_HEIGHT,
  LandingHeaderAndHero,
} from './landing/LandingHeaderAndHero';
import {
  LANDING_KUOTA_HEIGHT,
  LandingKuotaSection,
} from './landing/LandingKuotaSection';
import {
  LANDING_TAHAPAN_HEIGHT,
  LandingTahapanSection,
} from './landing/LandingTahapanSection';

export interface MagkomLandingScrollScreenProps {
  readonly fullImageSrc?: string;
  readonly fullImageAspectRatio?: number;
  readonly viewportWidth?: number;
  readonly viewportHeight?: number;
  readonly durationFrames?: number;
  readonly startFrame?: number;
  readonly scaleToWidth?: number;
  readonly staticPreview?: boolean;
}

const OFFICIAL_TOTAL_HEIGHT =
  LANDING_HEADER_HERO_HEIGHT +
  LANDING_KUOTA_HEIGHT +
  LANDING_TAHAPAN_HEIGHT +
  LANDING_FAQ_HEIGHT +
  LANDING_FOOTER_HEIGHT;

/**
 * Deterministic full-page MAGKOM public landing scroll matching `EvilAekt/MAGKOM` main branch:
 * Sticky Header -> Hero 3-Col Carousel -> Kuota & Penempatan (10 seats + 3 Bidang Cards)
 * -> Tahapan S-Curve Road -> FAQ 3D Character + 5 Navy Accordions -> Official Footer.
 */
export const MagkomLandingScrollScreen: React.FC<MagkomLandingScrollScreenProps> = ({
  fullImageSrc,
  fullImageAspectRatio,
  viewportWidth = 1260,
  viewportHeight = 619,
  durationFrames = 164,
  startFrame = 0,
  scaleToWidth,
  staticPreview = false,
}) => {
  const frame = useCurrentFrame();
  const localFrame = staticPreview ? 0 : Math.max(0, frame - startFrame);

  const t = staticPreview
    ? 0
    : Math.max(0, Math.min(1, localFrame / Math.max(1, durationFrames)));

  let scrollPct = 0;
  if (!staticPreview) {
    if (t < 0.11) {
      scrollPct = 0;
    } else if (t < 0.28) {
      scrollPct = clampInterpolate(t, [0.11, 0.28], [0, 0.254], EASE_IN_OUT_QUART);
    } else if (t < 0.38) {
      scrollPct = 0.254;
    } else if (t < 0.58) {
      scrollPct = clampInterpolate(t, [0.38, 0.58], [0.254, 0.543], EASE_IN_OUT_QUART);
    } else if (t < 0.67) {
      scrollPct = 0.543;
    } else if (t < 0.84) {
      scrollPct = clampInterpolate(t, [0.67, 0.84], [0.543, 0.88], EASE_IN_OUT_QUART);
    } else if (t < 0.94) {
      scrollPct = clampInterpolate(t, [0.84, 0.94], [0.88, 1.0], EASE_IN_OUT_QUART);
    } else {
      scrollPct = 1.0;
    }
  }

  const isFullImage = Boolean(fullImageSrc && fullImageAspectRatio);
  const totalContentHeight = isFullImage
    ? Math.round(viewportWidth * (fullImageAspectRatio ?? 2))
    : OFFICIAL_TOTAL_HEIGHT;
  const maxScroll = Math.max(0, totalContentHeight - viewportHeight);
  const translateY = -scrollPct * maxScroll;

  const trackHeight = viewportHeight - 24;
  const thumbHeight = Math.max(
    48,
    Math.round((viewportHeight / totalContentHeight) * trackHeight)
  );
  const thumbTop = 12 + scrollPct * (trackHeight - thumbHeight);

  const scaleFactor = scaleToWidth ? scaleToWidth / viewportWidth : 1;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: LANDING_TOKENS.white,
      }}
    >
      <div
        style={{
          width: viewportWidth,
          height: viewportHeight,
          position: 'relative',
          overflow: 'hidden',
          transform: scaleFactor !== 1 ? `scale(${scaleFactor})` : undefined,
          transformOrigin: 'top left',
        }}
      >
        <div
          style={{
            width: viewportWidth,
            transform: `translate3d(0, ${translateY}px, 0)`,
          }}
        >
          {isFullImage && fullImageSrc ? (
            <Img
              src={staticFile(fullImageSrc)}
              alt="Portal Publik MAGKOM Full Page"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          ) : (
            <div
              style={{
                width: viewportWidth,
                height: OFFICIAL_TOTAL_HEIGHT,
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: LANDING_TOKENS.white,
              }}
            >
              <LandingHeaderAndHero />
              <LandingKuotaSection
                localFrame={localFrame}
                staticPreview={staticPreview}
              />
              <LandingTahapanSection scrollPct={scrollPct} />
              <LandingFaqSection
                localFrame={localFrame}
                staticPreview={staticPreview}
              />
              <LandingFooterSection
                localFrame={localFrame}
                staticPreview={staticPreview}
              />
            </div>
          )}
        </div>

        {/* Live Animated Vertical Scrollbar Indicator */}
        {!staticPreview && (
          <div
            style={{
              position: 'absolute',
              right: 8,
              top: 12,
              bottom: 12,
              width: 6,
              borderRadius: 999,
              backgroundColor: 'rgba(27, 56, 96, 0.14)',
              zIndex: 12,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: thumbTop - 12,
                height: thumbHeight,
                borderRadius: 999,
                backgroundColor: '#2563EB',
                boxShadow: '0 0 10px rgba(37, 99, 235, 0.45)',
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
