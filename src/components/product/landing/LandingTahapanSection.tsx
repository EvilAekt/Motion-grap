import React from 'react';
import { getLength, getPointAtLength, getTangentAtLength } from '@remotion/paths';
import { clampInterpolate } from '../../../animations/motion-utils';
import { LANDING_FONTS } from '../../../config/magkom-landing-fonts';
import {
  LANDING_TAHAPAN_DATA,
  LANDING_TOKENS,
} from '../../../data/magkom-landing-data';

export const LANDING_TAHAPAN_HEIGHT = 780;

const ROAD_SVG_PATH =
  'M40 -80 L40 0 L40 40 C40 75 120 60 120 105 S40 135 40 170 L40 210 L40 250 C40 285 120 270 120 315 S40 345 40 380 L40 420 L40 460 C40 495 120 480 120 525 S40 555 40 590 L40 630 L40 670 C40 705 120 690 120 735 S40 765 40 800 L40 840 L40 920';

const ROAD_TOTAL_LENGTH = getLength(ROAD_SVG_PATH);

export interface LandingTahapanSectionProps {
  readonly scrollPct: number;
}

const CheckpointIcon: React.FC<{ readonly index: number; readonly color: string }> = ({
  index,
  color,
}) => {
  if (index === 0) {
    return (
      <g
        transform="translate(108, 93)"
        stroke={color}
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <line x1="20" y1="8" x2="20" y2="14" />
        <line x1="23" y1="11" x2="17" y2="11" />
      </g>
    );
  }
  if (index === 1) {
    return (
      <g
        transform="translate(108, 303)"
        stroke={color}
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4" />
        <polyline points="14 2 14 8 20 8" />
        <path d="m3 15 2 2 4-4" />
      </g>
    );
  }
  if (index === 2) {
    return (
      <g
        transform="translate(108, 513)"
        stroke={color}
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </g>
    );
  }
  return (
    <g
      transform="translate(108, 723)"
      stroke={color}
      strokeWidth="2.2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </g>
  );
};

export const LandingTahapanSection: React.FC<LandingTahapanSectionProps> = ({
  scrollPct,
}) => {
  const roadProgress = clampInterpolate(scrollPct, [0.28, 0.72], [0.06, 0.94]);
  const currentLength = ROAD_TOTAL_LENGTH * roadProgress;
  const carPoint = getPointAtLength(ROAD_SVG_PATH, currentLength) ?? { x: 40, y: 0 };
  const carTangent = getTangentAtLength(ROAD_SVG_PATH, currentLength) ?? { x: 0, y: 1 };
  const carAngleDeg = (Math.atan2(carTangent.y, carTangent.x) * 180) / Math.PI;
  const gradDashOffset = ROAD_TOTAL_LENGTH * (1 - roadProgress);

  return (
    <section
      style={{
        height: LANDING_TAHAPAN_HEIGHT,
        backgroundColor: LANDING_TOKENS.white,
        padding: '22px 24px 32px',
        boxSizing: 'border-box',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1040,
          display: 'grid',
          gridTemplateColumns: '0.92fr 1.08fr',
          gap: 36,
          alignItems: 'start',
        }}
      >
        {/* Left Sticky Info Column */}
        <div style={{ paddingTop: 14 }}>
          <div
            style={{
              width: 48,
              height: 4,
              borderRadius: 999,
              backgroundColor: LANDING_TOKENS.navy,
              marginBottom: 16,
            }}
          />

          <h2
            style={{
              fontFamily: LANDING_FONTS.display,
              fontSize: 30,
              fontWeight: 400,
              lineHeight: 1.24,
              color: LANDING_TOKENS.foreground,
              margin: '0 0 18px 0',
              letterSpacing: '-0.015em',
            }}
          >
            {LANDING_TAHAPAN_DATA.headingPrefix}
            <strong style={{ fontWeight: 800 }}>
              {LANDING_TAHAPAN_DATA.headingBold}
            </strong>
          </h2>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              fontFamily: LANDING_FONTS.body,
              fontSize: 13.5,
              lineHeight: 1.55,
              color: LANDING_TOKENS.textSubtle,
            }}
          >
            {LANDING_TAHAPAN_DATA.summaryParagraphs.map((p) => (
              <p key={p.lead} style={{ margin: 0 }}>
                <strong style={{ color: LANDING_TOKENS.foreground, fontWeight: 700 }}>
                  {p.lead}
                </strong>{' '}
                {p.rest}
              </p>
            ))}
          </div>

          <div
            style={{
              marginTop: 22,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 18px',
              borderRadius: 8,
              backgroundColor: LANDING_TOKENS.step1,
              color: LANDING_TOKENS.white,
              fontFamily: LANDING_FONTS.body,
              fontSize: 13,
              fontWeight: 700,
              boxShadow: '0 4px 12px rgba(225, 29, 72, 0.25)',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{LANDING_TAHAPAN_DATA.pdfButtonText}</span>
          </div>
        </div>

        {/* Right S-Curve SVG Road + 4 Milestone Cards */}
        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            gap: 14,
            position: 'relative',
          }}
        >
          {/* SVG S-Curve Road Canvas */}
          <svg
            width="150"
            height="705"
            viewBox="0 -80 170 1000"
            style={{ flexShrink: 0, overflow: 'visible' }}
          >
            <defs>
              <linearGradient
                id="magkomRoadGrad"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2="840"
              >
                <stop offset="0.0" stopColor={LANDING_TOKENS.step1} />
                <stop offset="0.25" stopColor={LANDING_TOKENS.step1} />
                <stop offset="0.25" stopColor={LANDING_TOKENS.step2} />
                <stop offset="0.5" stopColor={LANDING_TOKENS.step2} />
                <stop offset="0.5" stopColor={LANDING_TOKENS.step3} />
                <stop offset="0.75" stopColor={LANDING_TOKENS.step3} />
                <stop offset="0.75" stopColor={LANDING_TOKENS.step4} />
                <stop offset="1.0" stopColor={LANDING_TOKENS.step4} />
              </linearGradient>
            </defs>

            {/* Base Asphalt */}
            <path
              d={ROAD_SVG_PATH}
              fill="none"
              stroke={LANDING_TOKENS.road}
              strokeWidth="34"
              strokeLinecap="round"
            />

            {/* Active Gradient Glow */}
            <path
              d={ROAD_SVG_PATH}
              fill="none"
              stroke="url(#magkomRoadGrad)"
              strokeWidth="34"
              strokeLinecap="round"
              strokeDasharray={ROAD_TOTAL_LENGTH}
              strokeDashoffset={gradDashOffset}
              opacity="0.42"
            />

            {/* Dashed Center Line */}
            <path
              d={ROAD_SVG_PATH}
              fill="none"
              stroke={LANDING_TOKENS.white}
              strokeWidth="2.5"
              strokeDasharray="10 9"
            />

            {/* START Node */}
            <g>
              <circle cx="40" cy="-72" r="22" fill={LANDING_TOKENS.success} opacity="0.25" />
              <line x1="78" y1="-76" x2="78" y2="-36" stroke={LANDING_TOKENS.foreground} strokeWidth="2.5" />
              <path
                d="M78 -76 L96 -66 L78 -56 Z"
                fill={LANDING_TOKENS.success}
                stroke={LANDING_TOKENS.success}
                strokeWidth="1.5"
              />
              <text
                x="106"
                y="-58"
                fontFamily={LANDING_FONTS.display}
                fontSize="14"
                fontWeight="700"
                fill={LANDING_TOKENS.success}
              >
                START
              </text>
            </g>

            {/* 4 Checkpoints */}
            {LANDING_TAHAPAN_DATA.steps.map((st, idx) => {
              const reached = carPoint.y >= st.checkpointY - 35;
              return (
                <g key={st.step}>
                  <circle
                    cx="120"
                    cy={st.checkpointY}
                    r="34"
                    fill={st.color}
                    opacity={reached ? 0.22 : 0}
                  />
                  <circle
                    cx="120"
                    cy={st.checkpointY}
                    r="26"
                    fill={LANDING_TOKENS.white}
                    stroke={st.color}
                    strokeWidth="3"
                  />
                  <CheckpointIcon index={idx} color={st.color} />
                </g>
              );
            })}

            {/* FINISH Checkered Flag */}
            <g>
              <line x1="78" y1="870" x2="78" y2="916" stroke={LANDING_TOKENS.foreground} strokeWidth="2.5" />
              <rect x="79" y="870" width="7" height="7" fill={LANDING_TOKENS.foreground} />
              <rect x="86" y="870" width="7" height="7" fill={LANDING_TOKENS.white} stroke={LANDING_TOKENS.foreground} strokeWidth="0.5" />
              <rect x="93" y="870" width="7" height="7" fill={LANDING_TOKENS.foreground} />
              <rect x="100" y="870" width="7" height="7" fill={LANDING_TOKENS.white} stroke={LANDING_TOKENS.foreground} strokeWidth="0.5" />

              <rect x="79" y="877" width="7" height="7" fill={LANDING_TOKENS.white} stroke={LANDING_TOKENS.foreground} strokeWidth="0.5" />
              <rect x="86" y="877" width="7" height="7" fill={LANDING_TOKENS.foreground} />
              <rect x="93" y="877" width="7" height="7" fill={LANDING_TOKENS.white} stroke={LANDING_TOKENS.foreground} strokeWidth="0.5" />
              <rect x="100" y="877" width="7" height="7" fill={LANDING_TOKENS.foreground} />

              <rect x="79" y="884" width="7" height="7" fill={LANDING_TOKENS.foreground} />
              <rect x="86" y="884" width="7" height="7" fill={LANDING_TOKENS.white} stroke={LANDING_TOKENS.foreground} strokeWidth="0.5" />
              <rect x="93" y="884" width="7" height="7" fill={LANDING_TOKENS.foreground} />
              <rect x="100" y="884" width="7" height="7" fill={LANDING_TOKENS.white} stroke={LANDING_TOKENS.foreground} strokeWidth="0.5" />

              <text
                x="114"
                y="890"
                fontFamily={LANDING_FONTS.display}
                fontSize="14"
                fontWeight="700"
                fill={LANDING_TOKENS.foreground}
              >
                FINISH
              </text>
            </g>

            {/* Animated Mini Car Following Exact S-Curve */}
            <g
              transform={`translate(${carPoint.x}, ${carPoint.y}) rotate(${carAngleDeg})`}
              style={{ filter: 'drop-shadow(0 3px 4px rgba(0, 0, 0, 0.4))' }}
            >
              <rect x="-15" y="-9" width="30" height="18" rx="6" fill={LANDING_TOKENS.navy} />
              <rect x="3" y="-7" width="7" height="14" rx="2" fill={LANDING_TOKENS.goldBright} />
              <rect x="-11" y="-7" width="5" height="14" rx="2" fill={LANDING_TOKENS.goldBright} opacity="0.65" />
              <rect x="12" y="-8" width="3" height="4" rx="1" fill={LANDING_TOKENS.white} />
              <rect x="12" y="4" width="3" height="4" rx="1" fill={LANDING_TOKENS.white} />
            </g>
          </svg>

          {/* 4 Milestone Cards Stack */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              paddingTop: 62,
              paddingBottom: 62,
              gap: 14,
            }}
          >
            {LANDING_TAHAPAN_DATA.steps.map((st) => (
              <div
                key={st.step}
                style={{
                  position: 'relative',
                  backgroundColor: LANDING_TOKENS.surfaceLight,
                  borderRadius: 10,
                  padding: '14px 18px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                  border: '1px solid #F1F5F9',
                }}
              >
                {/* Left Colored Diamond Pin */}
                <span
                  style={{
                    position: 'absolute',
                    left: -5,
                    top: '50%',
                    width: 10,
                    height: 10,
                    backgroundColor: st.color,
                    transform: 'translateY(-50%) rotate(45deg)',
                    borderRadius: 1,
                  }}
                />

                <div
                  style={{
                    fontFamily: LANDING_FONTS.display,
                    fontSize: 25,
                    fontWeight: 700,
                    color: st.color,
                    lineHeight: 1.05,
                    marginBottom: 4,
                  }}
                >
                  {st.step}
                </div>
                <div
                  style={{
                    fontFamily: LANDING_FONTS.display,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    color: LANDING_TOKENS.textBody,
                    marginBottom: 4,
                  }}
                >
                  {st.title}
                </div>
                <div
                  style={{
                    fontFamily: LANDING_FONTS.body,
                    fontSize: 12.5,
                    lineHeight: 1.45,
                    color: LANDING_TOKENS.mutedText,
                  }}
                >
                  {st.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
