import React from 'react';
import { EASE_OUT_EXPO } from '../../../animations/easing';
import { clampInterpolate } from '../../../animations/motion-utils';
import { LANDING_FONTS } from '../../../config/magkom-landing-fonts';
import {
  LANDING_KUOTA_DATA,
  LANDING_TOKENS,
} from '../../../data/magkom-landing-data';

export const LANDING_KUOTA_HEIGHT = 750;

export interface LandingKuotaSectionProps {
  readonly localFrame: number;
  readonly staticPreview?: boolean;
}

const CalendarIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export const LandingKuotaSection: React.FC<LandingKuotaSectionProps> = ({
  localFrame,
  staticPreview = false,
}) => {
  const gaugeCirc = 2 * Math.PI * 52; // 326.725
  const gaugeAnim = staticPreview
    ? 1
    : clampInterpolate(localFrame, [8, 42], [0, 1], EASE_OUT_EXPO);
  const displayedSeats = Math.round(gaugeAnim * LANDING_KUOTA_DATA.totalSeatsAvailable);
  const gaugeOffset = gaugeCirc * (1 - 0.92 * gaugeAnim);

  return (
    <section
      style={{
        height: LANDING_KUOTA_HEIGHT,
        backgroundColor: LANDING_TOKENS.white,
        padding: '14px 24px 20px',
        boxSizing: 'border-box',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: '100%', maxWidth: 1040 }}>
        {/* Heading & Subtitle */}
        <h2
          style={{
            fontFamily: LANDING_FONTS.display,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.25,
            color: LANDING_TOKENS.navy,
            margin: 0,
          }}
        >
          {LANDING_KUOTA_DATA.heading}
        </h2>
        <p
          style={{
            fontFamily: LANDING_FONTS.body,
            fontSize: 13.5,
            color: LANDING_TOKENS.mutedText,
            margin: '4px 0 0 0',
            maxWidth: 780,
          }}
        >
          {LANDING_KUOTA_DATA.subheading}
        </p>

        {/* 3 Filter Columns */}
        <div
          style={{
            marginTop: 16,
            display: 'grid',
            gridTemplateColumns: '1fr 1.15fr 1fr',
            gap: 20,
          }}
        >
          {/* Q1 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: LANDING_TOKENS.navy,
                  color: LANDING_TOKENS.white,
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {LANDING_KUOTA_DATA.q1.num}
              </span>
              <span
                style={{
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 13,
                  fontWeight: 700,
                  color: LANDING_TOKENS.foreground,
                }}
              >
                {LANDING_KUOTA_DATA.q1.label}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {LANDING_KUOTA_DATA.q1.options.map((opt) => (
                <div
                  key={opt.id}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 7,
                    fontFamily: LANDING_FONTS.body,
                    fontSize: 12.5,
                    fontWeight: 600,
                    backgroundColor: opt.active ? LANDING_TOKENS.navy : LANDING_TOKENS.white,
                    color: opt.active ? LANDING_TOKENS.white : LANDING_TOKENS.foreground,
                    border: `1px solid ${opt.active ? LANDING_TOKENS.navy : LANDING_TOKENS.borderStrong}`,
                  }}
                >
                  {opt.label}
                </div>
              ))}
            </div>
          </div>

          {/* Q2 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: LANDING_TOKENS.navy,
                  color: LANDING_TOKENS.white,
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {LANDING_KUOTA_DATA.q2.num}
              </span>
              <span
                style={{
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 13,
                  fontWeight: 700,
                  color: LANDING_TOKENS.foreground,
                }}
              >
                {LANDING_KUOTA_DATA.q2.label}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {LANDING_KUOTA_DATA.q2.options.map((opt) => (
                <div
                  key={opt.id}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 7,
                    fontFamily: LANDING_FONTS.body,
                    fontSize: 12.5,
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    backgroundColor: opt.active ? LANDING_TOKENS.navy : LANDING_TOKENS.white,
                    color: opt.active ? LANDING_TOKENS.white : LANDING_TOKENS.foreground,
                    border: `1px solid ${opt.active ? LANDING_TOKENS.navy : LANDING_TOKENS.borderStrong}`,
                  }}
                >
                  <CalendarIcon />
                  <span>{opt.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: LANDING_TOKENS.navy,
                  color: LANDING_TOKENS.white,
                  fontFamily: LANDING_FONTS.display,
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {LANDING_KUOTA_DATA.q3.num}
              </span>
              <span
                style={{
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 13,
                  fontWeight: 700,
                  color: LANDING_TOKENS.foreground,
                }}
              >
                {LANDING_KUOTA_DATA.q3.label}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {LANDING_KUOTA_DATA.q3.options.map((opt) => (
                <div
                  key={opt.id}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 7,
                    fontFamily: LANDING_FONTS.body,
                    fontSize: 12.5,
                    fontWeight: 600,
                    backgroundColor: opt.active ? LANDING_TOKENS.navy : LANDING_TOKENS.white,
                    color: opt.active ? LANDING_TOKENS.white : LANDING_TOKENS.foreground,
                    border: `1px solid ${opt.active ? LANDING_TOKENS.navy : LANDING_TOKENS.borderStrong}`,
                  }}
                >
                  {opt.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Total Seat Ring Meter Banner */}
        <div
          style={{
            marginTop: 16,
            backgroundColor: LANDING_TOKENS.navy,
            color: LANDING_TOKENS.white,
            borderRadius: 12,
            padding: '14px 26px',
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            boxShadow: '0 8px 24px rgba(27, 56, 96, 0.2)',
          }}
        >
          <div style={{ position: 'relative', width: 78, height: 78, flexShrink: 0 }}>
            <svg width="78" height="78" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="rgba(255, 255, 255, 0.18)"
                strokeWidth="12"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={LANDING_TOKENS.goldBright}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={gaugeCirc}
                strokeDashoffset={gaugeOffset}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: LANDING_FONTS.display,
                fontSize: 25,
                fontWeight: 800,
                color: LANDING_TOKENS.white,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {displayedSeats}
            </div>
          </div>

          <p
            style={{
              margin: 0,
              fontFamily: LANDING_FONTS.body,
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.94)',
              lineHeight: 1.45,
            }}
          >
            Ada{' '}
            <strong style={{ color: LANDING_TOKENS.goldBright }}>10 kursi kosong</strong>{' '}
            dari 10 total kursi untuk{' '}
            <strong style={{ color: LANDING_TOKENS.goldBright }}>Siswa SMK</strong>{' '}
            yang mulai{' '}
            <strong style={{ color: LANDING_TOKENS.goldBright }}>Januari 2027</strong>{' '}
            · Jalur Individu (1 orang).
          </p>
        </div>

        {/* 3-Column Bidang Cards */}
        <div
          style={{
            position: 'relative',
            marginTop: 18,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
          }}
        >
          {/* Right Carousel Arrow */}
          <div
            style={{
              position: 'absolute',
              right: -16,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: LANDING_TOKENS.white,
              border: `1px solid ${LANDING_TOKENS.border}`,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: LANDING_TOKENS.navy,
              zIndex: 4,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>

          {LANDING_KUOTA_DATA.cards.map((card) => {
            const isTersedia = card.status === 'Tersedia';
            const barWidth = isTersedia
              ? staticPreview
                ? card.percent
                : Math.round(card.percent * gaugeAnim)
              : 0;

            return (
              <div
                key={card.id}
                style={{
                  borderRadius: 12,
                  border: `1px solid ${LANDING_TOKENS.border}`,
                  backgroundColor: LANDING_TOKENS.white,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: 382,
                  boxSizing: 'border-box',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)',
                }}
              >
                {/* Card Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      backgroundColor: LANDING_TOKENS.mutedBg,
                      color: LANDING_TOKENS.navy,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M6 8h.01M10 8h.01M14 8h.01" />
                    </svg>
                  </div>
                  <h3
                    style={{
                      flex: 1,
                      margin: 0,
                      fontFamily: LANDING_FONTS.display,
                      fontSize: 13.5,
                      fontWeight: 700,
                      lineHeight: 1.3,
                      color: LANDING_TOKENS.foreground,
                    }}
                  >
                    {card.namaBidang}
                  </h3>
                  <span
                    style={{
                      padding: '3px 9px',
                      borderRadius: 4,
                      fontFamily: LANDING_FONTS.body,
                      fontSize: 11,
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      backgroundColor: isTersedia
                        ? LANDING_TOKENS.successBg
                        : LANDING_TOKENS.mutedBg,
                      color: isTersedia
                        ? LANDING_TOKENS.success
                        : LANDING_TOKENS.mutedText,
                    }}
                  >
                    {card.status}
                  </span>
                </div>

                {/* Stat Line */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 6,
                    marginTop: 14,
                  }}
                >
                  <span
                    style={{
                      fontFamily: LANDING_FONTS.display,
                      fontSize: 25,
                      fontWeight: 800,
                      color: LANDING_TOKENS.foreground,
                      lineHeight: 1,
                    }}
                  >
                    {card.sisa}
                  </span>
                  <span
                    style={{
                      fontFamily: LANDING_FONTS.body,
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: LANDING_TOKENS.textBody,
                    }}
                  >
                    kursi tersisa
                  </span>
                  <span
                    style={{
                      fontFamily: LANDING_FONTS.body,
                      fontSize: 11.5,
                      color: LANDING_TOKENS.mutedText,
                    }}
                  >
                    dari {card.total} kursi
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  style={{
                    marginTop: 8,
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: LANDING_TOKENS.border,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${barWidth}%`,
                      height: '100%',
                      borderRadius: 999,
                      backgroundColor: LANDING_TOKENS.success,
                    }}
                  />
                </div>

                {/* Description */}
                <p
                  style={{
                    margin: '12px 0 0 0',
                    fontFamily: LANDING_FONTS.body,
                    fontSize: 12,
                    lineHeight: 1.45,
                    color: LANDING_TOKENS.textSubtle,
                  }}
                >
                  {card.deskripsi}
                </p>

                {/* Major Pills */}
                <div style={{ marginTop: 'auto', paddingTop: 14 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: LANDING_FONTS.body,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: LANDING_TOKENS.textBody,
                      }}
                    >
                      Penempatan: Jurusan yang Sesuai
                    </span>
                    <span
                      style={{
                        fontFamily: LANDING_FONTS.body,
                        fontSize: 10,
                        color: '#94A3B8',
                      }}
                    >
                      (Klik jurusan Anda)
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {card.jurusanList.map((jur, jIdx) => {
                      const isActive = jIdx === 0;
                      return (
                        <span
                          key={jur}
                          style={{
                            padding: '4px 9px',
                            borderRadius: 6,
                            fontFamily: LANDING_FONTS.body,
                            fontSize: 11,
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            backgroundColor: isActive
                              ? LANDING_TOKENS.navy
                              : 'rgba(1, 52, 124, 0.05)',
                            border: isActive
                              ? `1px solid ${LANDING_TOKENS.navy}`
                              : '1px solid rgba(1, 52, 124, 0.16)',
                            color: isActive ? LANDING_TOKENS.white : LANDING_TOKENS.navy,
                          }}
                        >
                          {isActive && <span>✓</span>}
                          <span>{jur}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div
                  style={{
                    marginTop: 14,
                    height: 36,
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: LANDING_FONTS.body,
                    fontSize: 12.5,
                    fontWeight: 700,
                    backgroundColor: card.disabled
                      ? LANDING_TOKENS.mutedBg
                      : LANDING_TOKENS.navy,
                    color: card.disabled ? '#94A3B8' : LANDING_TOKENS.white,
                  }}
                >
                  {card.ctaLabel}
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            marginTop: 14,
          }}
        >
          <span
            style={{
              width: 24,
              height: 6,
              borderRadius: 999,
              backgroundColor: LANDING_TOKENS.navy,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              backgroundColor: '#CBD5E1',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              backgroundColor: '#CBD5E1',
              display: 'inline-block',
            }}
          />
        </div>

        {/* Status Legend */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            marginTop: 8,
            fontFamily: LANDING_FONTS.body,
            fontSize: 11.5,
            color: LANDING_TOKENS.mutedText,
          }}
        >
          {LANDING_KUOTA_DATA.legends.map((leg) => (
            <div key={leg.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: leg.color,
                  display: 'inline-block',
                }}
              />
              <span>{leg.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
