import React from 'react';
import { LANDING_FONTS } from '../../../config/magkom-landing-fonts';
import {
  LANDING_FAQ_DATA,
  LANDING_TOKENS,
} from '../../../data/magkom-landing-data';

export const LANDING_FAQ_HEIGHT = 470;

export interface LandingFaqSectionProps {
  readonly localFrame: number;
  readonly staticPreview?: boolean;
}

export const LandingFaqSection: React.FC<LandingFaqSectionProps> = ({
  localFrame,
  staticPreview = false,
}) => {
  const armRotateDeg = staticPreview ? 0 : Math.sin(localFrame * 0.08) * 4.5;

  return (
    <section
      style={{
        height: LANDING_FAQ_HEIGHT,
        backgroundColor: LANDING_TOKENS.mutedBg,
        borderTop: `1px solid ${LANDING_TOKENS.border}`,
        borderBottom: `1px solid ${LANDING_TOKENS.border}`,
        padding: '48px 24px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1040,
          display: 'grid',
          gridTemplateColumns: '1fr 1.32fr',
          gap: 44,
          alignItems: 'center',
        }}
      >
        {/* Left: 3D FAQ SVG Illustration ported from resources/views/public/blocks/faq.blade.php */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <svg
            viewBox="0 0 540 380"
            fill="none"
            style={{
              width: '100%',
              maxWidth: 420,
              height: 'auto',
              overflow: 'visible',
              filter: 'drop-shadow(0 15px 30px rgba(15, 23, 42, 0.08))',
            }}
          >
            <defs>
              <linearGradient id="faq3DGradFront" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1b3860" />
                <stop offset="50%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
              <linearGradient id="faq3DGradSide" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0f1f38" />
                <stop offset="100%" stopColor="#071426" />
              </linearGradient>
              <linearGradient id="faqBubbleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f8fafc" />
              </linearGradient>
              <filter id="faqSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.12" />
              </filter>
            </defs>

            {/* Floor Shadows */}
            <ellipse cx="270" cy="355" rx="230" ry="16" fill="#e2e8f0" opacity="0.6" />
            <ellipse cx="280" cy="355" rx="170" ry="10" fill="#cbd5e1" opacity="0.4" />

            {/* Office Building Silhouettes */}
            <g opacity="0.28">
              <rect x="220" y="160" width="45" height="185" rx="2" fill="#94a3b8" />
              <rect x="230" y="175" width="8" height="12" rx="1" fill="#ffffff" />
              <rect x="245" y="175" width="8" height="12" rx="1" fill="#ffffff" />
              <rect x="230" y="195" width="8" height="12" rx="1" fill="#ffffff" />
              <rect x="245" y="195" width="8" height="12" rx="1" fill="#ffffff" />
              <rect x="230" y="215" width="8" height="12" rx="1" fill="#ffffff" />
              <rect x="245" y="215" width="8" height="12" rx="1" fill="#ffffff" />

              <rect x="360" y="130" width="55" height="215" rx="3" fill="#94a3b8" />
              <rect x="372" y="145" width="10" height="14" rx="1" fill="#ffffff" />
              <rect x="390" y="145" width="10" height="14" rx="1" fill="#ffffff" />
              <rect x="372" y="170" width="10" height="14" rx="1" fill="#ffffff" />
              <rect x="390" y="170" width="10" height="14" rx="1" fill="#ffffff" />

              <rect x="425" y="190" width="60" height="155" rx="2" fill="#cbd5e1" />
              <rect x="440" y="205" width="8" height="12" rx="1" fill="#ffffff" />
              <rect x="460" y="205" width="8" height="12" rx="1" fill="#ffffff" />

              <path d="M180 230 L205 200 L205 345 L180 345 Z" fill="#cbd5e1" />
            </g>

            {/* Chat Bubble "?" */}
            <g filter="url(#faqSoftGlow)">
              <rect x="155" y="45" width="88" height="65" rx="10" fill="url(#faqBubbleGrad)" stroke="#cbd5e1" strokeWidth="1.8" />
              <polygon points="175,110 185,122 195,110" fill="#ffffff" />
              <line x1="175" y1="110" x2="185" y2="122" stroke="#cbd5e1" strokeWidth="1.8" />
              <line x1="170" y1="65" x2="198" y2="65" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="170" y1="75" x2="194" y2="75" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="170" y1="85" x2="188" y2="85" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
              <text x="210" y="88" fontFamily={LANDING_FONTS.display} fontSize="36" fontWeight="800" fill="#0284c7">
                ?
              </text>
            </g>

            <circle cx="120" cy="85" r="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.85" />
            <text x="116" y="90" fontFamily={LANDING_FONTS.body} fontSize="14" fontWeight="700" fill="#94a3b8">
              ?
            </text>

            <circle cx="230" cy="120" r="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.75" />
            <text x="227" y="124" fontFamily={LANDING_FONTS.body} fontSize="10" fontWeight="700" fill="#94a3b8">
              ?
            </text>

            {/* Uniformed Diskominfo Character */}
            <g>
              <ellipse cx="140" cy="346" rx="14" ry="7" fill="#0f172a" />
              <ellipse cx="178" cy="344" rx="14" ry="7" fill="#0f172a" />

              <path d="M130 248 L148 343 L134 345 L118 248 Z" fill="#334155" />
              <path d="M172 248 L186 341 L172 343 L158 248 Z" fill="#1e293b" />
              <path d="M125 240 L178 240 L174 260 L128 260 Z" fill="#475569" />

              <rect x="126" y="238" width="50" height="7" rx="1.5" fill="#0f172a" />
              <rect x="146" y="237" width="10" height="9" rx="1.5" fill="#f59e0b" />

              <path d="M115 155 Q152 145 188 155 L178 242 L124 242 Z" fill="#1b3860" />

              <polygon points="151,154 139,173 151,181" fill="#1e40af" />
              <polygon points="151,154 163,173 151,181" fill="#122846" />
              <path d="M139 173 L151 181 L163 173" stroke="#60a5fa" strokeWidth="1.2" fill="none" />

              <rect x="160" y="193" width="14" height="7" rx="1.5" fill="#1e40af" stroke="#60a5fa" strokeWidth="0.8" />
              <rect x="162" y="195" width="4" height="3" rx="0.5" fill="#f59e0b" />
              <line x1="167" y1="196" x2="172" y2="196" stroke="#ffffff" strokeWidth="1" />
              <line x1="167" y1="198" x2="171" y2="198" stroke="#93c5fd" strokeWidth="0.8" />

              <path d="M145 160 L151 202 L157 160" stroke="#3b82f6" strokeWidth="2.2" fill="none" />
              <rect x="145" y="202" width="13" height="19" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
              <rect x="145" y="204" width="9" height="5" fill="#1b3860" />
              <rect x="145" y="211" width="9" height="2" fill="#f59e0b" />
              <rect x="145" y="215" width="6" height="2" fill="#94a3b8" />

              <path d="M117 160 Q100 185 106 215 Q112 222 124 220" stroke="#1b3860" strokeWidth="13" strokeLinecap="round" fill="none" />
              <ellipse cx="122" cy="221" rx="5" ry="5" fill="#f8c291" />

              <rect x="146" y="142" width="11" height="16" fill="#e8a87c" rx="2" />
              <ellipse cx="152" cy="126" rx="17" ry="19" fill="#f8c291" />

              <path d="M135 124 C134 105 168 102 170 120 C171 123 167 114 158 113 C149 112 140 117 135 124 Z" fill="#0f172a" />
              <path d="M135 122 Q132 128 135 132" stroke="#0f172a" strokeWidth="2" fill="none" />

              <path d="M142 121 Q146 119 149 122" stroke="#0f172a" strokeWidth="1.8" fill="none" />
              <path d="M155 122 Q159 119 163 121" stroke="#0f172a" strokeWidth="1.8" fill="none" />
              <circle cx="146" cy="126" r="1.8" fill="#0f172a" />
              <circle cx="159" cy="126" r="1.8" fill="#0f172a" />
              <path d="M148 134 Q153 138 158 134" stroke="#c0392b" strokeWidth="1.8" strokeLinecap="round" fill="none" />

              {/* Animated Pointing Arm */}
              <g transform={`rotate(${armRotateDeg} 185 160)`}>
                <path d="M185 160 Q208 172 226 170" stroke="#1b3860" strokeWidth="13" strokeLinecap="round" fill="none" />
                <ellipse cx="225" cy="170" rx="3.5" ry="6.5" fill="#1e40af" />
                <line x1="223" y1="165" x2="223" y2="175" stroke="#60a5fa" strokeWidth="1.5" />
                <ellipse cx="230" cy="170" rx="5" ry="5.5" fill="#f8c291" />
                <path d="M232 168 L244 167 C246 167 247 170 245 171 L233 173 Z" fill="#f8c291" />
                <path d="M228 166 Q232 164 233 167" stroke="#f8c291" strokeWidth="3" strokeLinecap="round" fill="none" />
              </g>
            </g>

            {/* 3D Extruded "FAQ" Typography */}
            <g>
              <text x="238" y="325" fontFamily={LANDING_FONTS.display} fontSize="124" fontWeight="900" fill="url(#faq3DGradSide)" letterSpacing="-2px">FAQ</text>
              <text x="236" y="323" fontFamily={LANDING_FONTS.display} fontSize="124" fontWeight="900" fill="url(#faq3DGradSide)" letterSpacing="-2px">FAQ</text>
              <text x="234" y="321" fontFamily={LANDING_FONTS.display} fontSize="124" fontWeight="900" fill="url(#faq3DGradSide)" letterSpacing="-2px">FAQ</text>
              <text x="232" y="319" fontFamily={LANDING_FONTS.display} fontSize="124" fontWeight="900" fill="url(#faq3DGradSide)" letterSpacing="-2px">FAQ</text>
              <text x="230" y="317" fontFamily={LANDING_FONTS.display} fontSize="124" fontWeight="900" fill="url(#faq3DGradSide)" letterSpacing="-2px">FAQ</text>
              <text
                x="226"
                y="313"
                fontFamily={LANDING_FONTS.display}
                fontSize="124"
                fontWeight="900"
                fill="url(#faq3DGradFront)"
                letterSpacing="-2px"
                stroke="#0f1f38"
                strokeWidth="1.5"
              >
                FAQ
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Accent Bar, Heading & 5 Navy Category Accordions */}
        <div>
          <div
            style={{
              width: 58,
              height: 5,
              borderRadius: 999,
              background: 'linear-gradient(90deg, #1b3860 0%, #0751ff 100%)',
              marginBottom: 14,
            }}
          />

          <h2
            style={{
              fontFamily: LANDING_FONTS.display,
              fontSize: 22,
              fontWeight: 400,
              lineHeight: 1.28,
              color: '#1E293B',
              margin: '0 0 20px 0',
              letterSpacing: '-0.015em',
            }}
          >
            <strong style={{ fontWeight: 800, color: LANDING_TOKENS.foreground }}>
              {LANDING_FAQ_DATA.headingBold}
            </strong>{' '}
            {LANDING_FAQ_DATA.headingRest}
          </h2>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: '0 4px 18px rgba(15, 23, 42, 0.08)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
            }}
          >
            {LANDING_FAQ_DATA.categories.map((cat, idx) => (
              <div
                key={cat}
                style={{
                  padding: '13px 20px',
                  background: 'linear-gradient(135deg, #1b3860 0%, #122846 100%)',
                  color: LANDING_TOKENS.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: LANDING_FONTS.body,
                  fontSize: 13.5,
                  fontWeight: 600,
                  borderBottom:
                    idx < LANDING_FAQ_DATA.categories.length - 1
                      ? '1px solid rgba(255, 255, 255, 0.12)'
                      : 'none',
                }}
              >
                <span>{cat}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
