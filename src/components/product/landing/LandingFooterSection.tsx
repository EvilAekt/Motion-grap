import React from 'react';
import { Img, staticFile } from 'remotion';
import { LANDING_FONTS } from '../../../config/magkom-landing-fonts';
import {
  LANDING_FOOTER_DATA,
  LANDING_TOKENS,
} from '../../../data/magkom-landing-data';

export const LANDING_FOOTER_HEIGHT = 390;

export interface LandingFooterSectionProps {
  readonly localFrame: number;
  readonly staticPreview?: boolean;
}

const WIFI_NODE_SEEDS = [
  { left: '8%', top: '76%', size: 22, phase: 0.2 },
  { left: '20%', top: '64%', size: 24, phase: 1.1 },
  { left: '34%', top: '44%', size: 26, phase: 2.0 },
  { left: '46%', top: '62%', size: 20, phase: 2.9 },
  { left: '52%', top: '78%', size: 22, phase: 0.8 },
  { left: '70%', top: '74%', size: 18, phase: 1.7 },
  { left: '81%', top: '48%', size: 28, phase: 2.4 },
  { left: '92%', top: '68%', size: 20, phase: 3.1 },
] as const;

export const LandingFooterSection: React.FC<LandingFooterSectionProps> = ({
  localFrame,
  staticPreview = false,
}) => {
  const pulsePhase = staticPreview ? 0.5 : (localFrame * 0.03) % 1;

  return (
    <footer
      style={{
        height: LANDING_FOOTER_HEIGHT,
        position: 'relative',
        backgroundColor: LANDING_TOKENS.navyDark,
        color: LANDING_TOKENS.white,
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '0 24px',
        boxSizing: 'border-box',
      }}
    >
      {/* Background Concentric Radar Rings & Floating Golden WiFi Icons */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {[180, 290, 410, 540].map((diam, idx) => {
          const wave = (pulsePhase + idx * 0.22) % 1;
          return (
            <div
              key={diam}
              style={{
                position: 'absolute',
                right: -diam * 0.26,
                bottom: -diam * 0.34,
                width: diam,
                height: diam,
                borderRadius: '50%',
                border: '1.5px solid rgba(251, 191, 36, 0.14)',
                background:
                  idx === 0
                    ? 'radial-gradient(circle, rgba(251, 191, 36, 0.08) 0%, transparent 70%)'
                    : undefined,
                opacity: 0.45 - wave * 0.22,
              }}
            />
          );
        })}

        {WIFI_NODE_SEEDS.map((node, idx) => {
          const dy = staticPreview ? 0 : Math.sin(localFrame * 0.045 + node.phase) * 5;
          return (
            <svg
              key={idx}
              width={node.size}
              height={node.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke={LANDING_TOKENS.goldBright}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                position: 'absolute',
                left: node.left,
                top: node.top,
                opacity: 0.28,
                transform: `translate3d(0, ${dy}px, 0)`,
              }}
            >
              <path d="M2 8.82a15 15 0 0 1 20 0" strokeWidth="2.2" />
              <path d="M5 12.86a10.5 10.5 0 0 1 14 0" strokeWidth="2.2" />
              <path d="M8.5 16.9a6 6 0 0 1 7 0" strokeWidth="2.2" />
              <circle cx="12" cy="20" r="1.5" fill={LANDING_TOKENS.goldBright} stroke="none" />
            </svg>
          );
        })}
      </div>

      {/* 4-Column Main Grid */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 1040,
          margin: '0 auto',
          padding: '44px 0 24px',
          display: 'grid',
          gridTemplateColumns: '1.8fr 1fr 1fr 1fr',
          gap: 32,
        }}
      >
        {/* Col 1: Profil Dinas & Alamat */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Img
              src={staticFile('magkom/branding/logo-sleman.png')}
              alt="Logo Kabupaten Sleman"
              style={{ width: 34, height: 34, objectFit: 'contain', display: 'block' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span
                style={{
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 15,
                  fontWeight: 700,
                  color: LANDING_TOKENS.white,
                }}
              >
                {LANDING_FOOTER_DATA.brandName}
              </span>
              <span
                style={{
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 11,
                  color: '#CBD5E1',
                }}
              >
                {LANDING_FOOTER_DATA.brandSub}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              fontFamily: LANDING_FONTS.body,
              fontSize: 12,
              lineHeight: 1.5,
              color: '#CBD5E1',
              maxWidth: 320,
            }}
          >
            <p style={{ margin: 0 }}>{LANDING_FOOTER_DATA.alamat}</p>
            <p style={{ margin: 0 }}>Telepon: {LANDING_FOOTER_DATA.telepon}</p>
            <p style={{ margin: 0 }}>Email: {LANDING_FOOTER_DATA.email}</p>
          </div>
        </div>

        {/* Col 2: Tautan Terkait */}
        <div>
          <h3
            style={{
              fontFamily: LANDING_FONTS.display,
              fontSize: 14.5,
              fontWeight: 700,
              color: LANDING_TOKENS.skyAccent,
              margin: '0 0 14px 0',
            }}
          >
            Tautan Terkait
          </h3>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
              fontFamily: LANDING_FONTS.body,
              fontSize: 12.5,
              color: '#E2E8F0',
            }}
          >
            {LANDING_FOOTER_DATA.tautanTerkait.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        {/* Col 3: Media Sosial */}
        <div>
          <h3
            style={{
              fontFamily: LANDING_FONTS.display,
              fontSize: 14.5,
              fontWeight: 700,
              color: LANDING_TOKENS.skyAccent,
              margin: '0 0 14px 0',
            }}
          >
            Media Sosial
          </h3>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
              fontFamily: LANDING_FONTS.body,
              fontSize: 12.5,
              color: '#E2E8F0',
            }}
          >
            {LANDING_FOOTER_DATA.mediaSosial.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        {/* Col 4: Akun */}
        <div>
          <h3
            style={{
              fontFamily: LANDING_FONTS.display,
              fontSize: 14.5,
              fontWeight: 700,
              color: LANDING_TOKENS.skyAccent,
              margin: '0 0 14px 0',
            }}
          >
            Akun
          </h3>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
              fontFamily: LANDING_FONTS.body,
              fontSize: 12.5,
              color: '#E2E8F0',
            }}
          >
            {LANDING_FOOTER_DATA.akun.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Partner Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 1040,
          margin: '0 auto',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '18px 0 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Img
            src={staticFile('magkom/branding/logo-sleman.png')}
            alt="Logo Diskominfo Sleman"
            style={{ height: 34, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
          <Img
            src={staticFile('magkom/branding/logo-gram.png')}
            alt="Logo Universitas AMIKOM Yogyakarta"
            style={{ height: 34, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
          <Img
            src={staticFile('magkom/branding/logo-mi.png')}
            alt="Logo D3 Manajemen Informatika AMIKOM"
            style={{ height: 34, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
        </div>
        <p
          style={{
            margin: 0,
            fontFamily: LANDING_FONTS.body,
            fontSize: 11.5,
            color: '#94A3B8',
            textAlign: 'center',
          }}
        >
          {LANDING_FOOTER_DATA.copyright}
        </p>
      </div>
    </footer>
  );
};
