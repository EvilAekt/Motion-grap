import React from 'react';
import { Img, staticFile } from 'remotion';
import { LANDING_FONTS } from '../../../config/magkom-landing-fonts';
import {
  LANDING_HEADER_DATA,
  LANDING_HERO_DATA,
  LANDING_TOKENS,
} from '../../../data/magkom-landing-data';

export const LANDING_HEADER_HERO_HEIGHT = 470;

export const LandingHeaderAndHero: React.FC = () => {
  return (
    <div
      style={{
        height: LANDING_HEADER_HERO_HEIGHT,
        backgroundColor: LANDING_TOKENS.white,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      {/* 1. Sticky Navy Header */}
      <header
        style={{
          height: 62,
          backgroundColor: LANDING_TOKENS.navy,
          color: LANDING_TOKENS.white,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 1040,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand Lockup */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
                  letterSpacing: '0.02em',
                }}
              >
                {LANDING_HEADER_DATA.brandName}
              </span>
              <span
                style={{
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 10.5,
                  fontWeight: 500,
                  color: '#CBD5E1',
                }}
              >
                {LANDING_HEADER_DATA.brandSub}
              </span>
            </div>
          </div>

          {/* Center Nav Links */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              fontFamily: LANDING_FONTS.body,
              fontSize: 13.5,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.92)',
            }}
          >
            {LANDING_HEADER_DATA.navLinks.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </nav>

          {/* Right Auth Group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 6,
                border: '1px solid rgba(255, 255, 255, 0.4)',
                color: LANDING_TOKENS.goldBright,
                fontFamily: LANDING_FONTS.body,
                fontSize: 13,
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              {LANDING_HEADER_DATA.loginLabel}
            </div>
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 6,
                backgroundColor: LANDING_TOKENS.white,
                color: LANDING_TOKENS.navy,
                fontFamily: LANDING_FONTS.body,
                fontSize: 13,
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              {LANDING_HEADER_DATA.registerLabel}
            </div>
          </div>
        </div>
      </header>

      {/* 2. Hero 3-Column Carousel Section */}
      <section
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 24px 12px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 1040,
          }}
        >
          {/* Side Carousel Arrow Left */}
          <div
            style={{
              position: 'absolute',
              left: -18,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 34,
              height: 34,
              borderRadius: '50%',
              backgroundColor: LANDING_TOKENS.white,
              border: `1px solid ${LANDING_TOKENS.border}`,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: LANDING_TOKENS.navy,
              zIndex: 4,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </div>

          {/* Side Carousel Arrow Right */}
          <div
            style={{
              position: 'absolute',
              right: -18,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 34,
              height: 34,
              borderRadius: '50%',
              backgroundColor: LANDING_TOKENS.white,
              border: `1px solid ${LANDING_TOKENS.border}`,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: LANDING_TOKENS.navy,
              zIndex: 4,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>

          {/* 3-Column Hero Box */}
          <div
            style={{
              backgroundColor: LANDING_TOKENS.mutedBg,
              border: `1px solid ${LANDING_TOKENS.border}`,
              borderRadius: 12,
              padding: '30px 42px',
              display: 'grid',
              gridTemplateColumns: '1.25fr 1fr 1fr',
              gap: 32,
              boxSizing: 'border-box',
            }}
          >
            {/* Col 1: Overview & CTA */}
            <div>
              <div
                style={{
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: LANDING_TOKENS.mutedText,
                  marginBottom: 8,
                }}
              >
                {LANDING_HERO_DATA.kicker}
              </div>

              <h1
                style={{
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 31,
                  fontWeight: 700,
                  lineHeight: 1.16,
                  color: LANDING_TOKENS.foreground,
                  margin: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                {LANDING_HERO_DATA.titleLine1}
                <br />
                {LANDING_HERO_DATA.titleLine2}
              </h1>

              <div
                style={{
                  marginTop: 10,
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 21,
                  fontWeight: 700,
                  color: LANDING_TOKENS.foreground,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ color: LANDING_TOKENS.accent, letterSpacing: '-0.06em' }}>»»»»</span>
                <span>{LANDING_HERO_DATA.year}</span>
              </div>

              <p
                style={{
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 13.5,
                  color: LANDING_TOKENS.mutedText,
                  margin: '10px 0 0 0',
                }}
              >
                {LANDING_HERO_DATA.periodInfo}
              </p>

              <div
                style={{
                  marginTop: 18,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px 24px',
                  borderRadius: 12,
                  backgroundColor: LANDING_TOKENS.ctaBlue,
                  color: LANDING_TOKENS.white,
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 14,
                  fontWeight: 700,
                  borderBottom: `3px solid ${LANDING_TOKENS.goldBorder}`,
                  boxShadow: '0 4px 14px rgba(0, 53, 102, 0.28)',
                }}
              >
                {LANDING_HERO_DATA.ctaText}
              </div>
            </div>

            {/* Col 2: Persyaratan Umum */}
            <div>
              <h2
                style={{
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 23,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: LANDING_TOKENS.foreground,
                  margin: '0 0 14px 0',
                }}
              >
                {LANDING_HERO_DATA.persyaratanLead}
                <br />
                <span style={{ color: LANDING_TOKENS.accent }}>
                  {LANDING_HERO_DATA.persyaratanAccent}
                </span>
              </h2>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 13.5,
                  color: LANDING_TOKENS.textBody,
                  lineHeight: 1.48,
                }}
              >
                {LANDING_HERO_DATA.persyaratanItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Col 3: Dokumen Pendaftaran */}
            <div>
              <h2
                style={{
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 23,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: LANDING_TOKENS.foreground,
                  margin: '0 0 14px 0',
                }}
              >
                {LANDING_HERO_DATA.dokumenLead}
                <br />
                <span style={{ color: LANDING_TOKENS.accent }}>
                  {LANDING_HERO_DATA.dokumenAccent}
                </span>
              </h2>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 13.5,
                  color: LANDING_TOKENS.textBody,
                  lineHeight: 1.48,
                }}
              >
                {LANDING_HERO_DATA.dokumenItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Slider Pagination Dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14 }}>
          <span
            style={{
              width: 28,
              height: 7,
              borderRadius: 999,
              backgroundColor: LANDING_TOKENS.navy,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              backgroundColor: '#CBD5E1',
              display: 'inline-block',
            }}
          />
        </div>
      </section>
    </div>
  );
};
