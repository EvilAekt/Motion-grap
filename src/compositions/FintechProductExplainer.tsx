import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { evolvePath } from '@remotion/paths';
import { z } from 'zod';
import { FINTECH_VIOLET_THEME, type ProductTheme } from '../config/product-theme';
import { animateSpring, SPRING_OVERSHOOT, SPRING_SNAPPY } from '../animations/spring';
import { getStaggerSpring } from '../animations/stagger';
import { clampInterpolate } from '../animations/motion-utils';
import { ProceduralBackdrop } from '../components/backgrounds/ProceduralBackdrop';
import { AmbientParticles } from '../components/particles/AmbientParticles';
import { CameraRig, ParallaxLayer } from '../components/camera/CameraRig';
import { KineticText } from '../components/typography/KineticText';
import { AnimatedCounter } from '../components/charts/AnimatedCounter';
import { AnimatedBarChart } from '../components/charts/AnimatedBarChart';
import { BrowserFrame } from '../components/product/BrowserFrame';
import { PerspectivePanel } from '../components/product/PerspectivePanel';
import { FloatingCard } from '../components/product/FloatingCard';
import { AnimatedCursor } from '../components/product/AnimatedCursor';

export const fintechExplainerSchema = z.object({
  brandName: z.string(),
  tagline: z.string(),
  ctaText: z.string(),
  includeAudio: z.boolean().default(true),
});

export type FintechExplainerProps = z.infer<typeof fintechExplainerSchema>;

const theme: ProductTheme = FINTECH_VIOLET_THEME;

const VELOPAY_MARK_PATH = 'M 24 24 L 60 96 L 96 24 M 44 24 L 60 56 L 76 24';
const CHECKMARK_PATH = 'M 26 52 L 46 72 L 82 32';

const VELOPAY_VOLUME_DATA = [
  { label: 'Mon', value: 48 },
  { label: 'Tue', value: 64 },
  { label: 'Wed', value: 78 },
  { label: 'Thu', value: 94, highlight: true },
];

const LogoMark: React.FC<{ drawProgress?: number; size?: number }> = ({
  drawProgress = 1,
  size = 96,
}) => {
  const evolved = drawProgress < 1 ? evolvePath(Math.max(0, Math.min(1, drawProgress)), VELOPAY_MARK_PATH) : null;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        background: theme.gradients.primaryButton,
        boxShadow: theme.shadows.button,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width={size * 0.68} height={size * 0.68} viewBox="0 0 120 120">
        <path
          d={VELOPAY_MARK_PATH}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={evolved?.strokeDasharray}
          strokeDashoffset={evolved?.strokeDashoffset}
        />
      </svg>
    </div>
  );
};

// SCENE 01 — PROBLEM HOOK
const Scene01ProblemHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const frictionCards = [
    { title: 'INV-2049 • Overdue', detail: 'Waiting 4 days for CFO email sign-off', tag: 'BLOCKED' },
    { title: 'Manual CSV Reconcile', detail: '19 mismatched vendor line items', tag: 'ERROR' },
    { title: 'Wire Cutoff Missed', detail: 'Settlement delayed until next cycle', tag: 'LATE' },
  ];

  return (
    <AbsoluteFill style={{ padding: '88px 112px', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 72 }}>
        <div style={{ flex: 1.1 }}>
          <KineticText
            text="TREASURY BOTTLENECKS"
            mode="chars"
            delay={4}
            staggerFrames={1}
            travelY={20}
            style={{
              fontFamily: theme.typography.mono,
              fontSize: 20,
              letterSpacing: '0.18em',
              color: theme.colors.warning,
              fontWeight: 700,
              marginBottom: 20,
            }}
          />
          <KineticText
            text="Manual approvals slow growth."
            mode="words"
            delay={12}
            staggerFrames={4}
            overshoot
            travelY={56}
            springConfig={SPRING_OVERSHOOT}
            style={{
              fontFamily: theme.typography.display,
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.05,
              color: theme.colors.text,
              marginBottom: 26,
            }}
          />
          <KineticText
            text="Finance teams lose hours chasing PDFs, spreadsheets, and Slack threads."
            mode="words"
            delay={28}
            staggerFrames={2}
            travelY={26}
            style={{
              fontFamily: theme.typography.body,
              fontSize: 27,
              lineHeight: 1.45,
              color: theme.colors.textMuted,
              maxWidth: 640,
            }}
          />
        </div>

        <div style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: 22 }}>
          {frictionCards.map((card, idx) => {
            const p = getStaggerSpring({
              frame,
              fps,
              index: idx,
              total: frictionCards.length,
              stepFrames: 7,
              baseDelay: 18,
              config: SPRING_SNAPPY,
            });
            const tx = clampInterpolate(p, [0, 1], [60, 0]);
            const rot = (idx - 1) * 1.4;
            return (
              <div
                key={card.title}
                style={{
                  backgroundColor: theme.colors.surface,
                  border: `1px solid rgba(245, 158, 11, 0.35)`,
                  borderRadius: 18,
                  padding: '24px 28px',
                  boxShadow: theme.shadows.card,
                  transform: `translate3d(${tx}px, 0, 0) rotate(${rot}deg)`,
                  opacity: clampInterpolate(p, [0, 0.4], [0, 1]),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: theme.typography.display, fontSize: 24, fontWeight: 700, color: theme.colors.text }}>
                    {card.title}
                  </div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 18, color: theme.colors.textMuted, marginTop: 6 }}>
                    {card.detail}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: theme.typography.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: theme.colors.warning,
                    backgroundColor: 'rgba(245, 158, 11, 0.14)',
                    padding: '6px 14px',
                    borderRadius: 999,
                  }}
                >
                  {card.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 02 — PRODUCT INTRODUCTION
const Scene02ProductIntro: React.FC<{ brandName: string; tagline: string }> = ({
  brandName,
  tagline,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProgress = clampInterpolate(frame, [6, 36], [0, 1], theme.animation.ease.out);
  const logoSpring = animateSpring({ frame, fps, delay: 4, config: theme.animation.spring.bouncy });
  const logoScale = clampInterpolate(logoSpring, [0, 1], [0.75, 1]);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 96 }}>
      <div
        style={{
          position: 'absolute',
          width: 640,
          height: 640,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.glow.primary} 0%, transparent 68%)`,
          opacity: clampInterpolate(frame, [0, 35], [0.2, 0.85]),
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, zIndex: 2 }}>
        <div style={{ transform: `scale(${logoScale})` }}>
          <LogoMark drawProgress={drawProgress} size={112} />
        </div>
        <KineticText
          text={`Meet ${brandName}`}
          mode="chars"
          delay={16}
          staggerFrames={2}
          overshoot
          travelY={48}
          springConfig={SPRING_OVERSHOOT}
          style={{
            fontFamily: theme.typography.display,
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: theme.colors.text,
          }}
        />
        <KineticText
          text={tagline}
          mode="words"
          delay={30}
          staggerFrames={3}
          travelY={26}
          style={{
            fontFamily: theme.typography.body,
            fontSize: 32,
            fontWeight: 500,
            color: theme.colors.textMuted,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// SCENE 03 — PRODUCT FEATURE (Floating White Invoice & Email Cards in 2.5D)
const Scene03ProductFeature: React.FC = () => {
  return (
    <AbsoluteFill style={{ padding: '80px 110px', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 68 }}>
        <div style={{ flex: 0.9 }}>
          <KineticText
            text="UNIFIED INTAKE"
            mode="chars"
            delay={4}
            staggerFrames={1}
            travelY={20}
            style={{
              fontFamily: theme.typography.mono,
              fontSize: 20,
              letterSpacing: '0.18em',
              color: theme.colors.secondary,
              fontWeight: 700,
              marginBottom: 18,
            }}
          />
          <KineticText
            text="Every invoice captured automatically."
            mode="words"
            delay={12}
            staggerFrames={4}
            travelY={48}
            style={{
              fontFamily: theme.typography.display,
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              color: theme.colors.text,
              marginBottom: 22,
            }}
          />
          <KineticText
            text="Forward vendor emails or upload PDFs—clean structured records appear in seconds."
            mode="words"
            delay={26}
            staggerFrames={2}
            travelY={24}
            style={{
              fontFamily: theme.typography.body,
              fontSize: 25,
              lineHeight: 1.48,
              color: theme.colors.textMuted,
            }}
          />
        </div>

        <div style={{ flex: 1.1, position: 'relative' }}>
          <PerspectivePanel theme={theme} delay={10} rotateXFrom={8} rotateXTo={2} rotateYFrom={-10} rotateYTo={-4}>
            <FloatingCard theme={theme} variant="light" glowBorder padding={36}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <div style={{ fontFamily: theme.typography.mono, fontSize: 15, color: theme.colors.primary, fontWeight: 700 }}>
                    INVOICE #VP-8841
                  </div>
                  <div style={{ fontFamily: theme.typography.display, fontSize: 32, fontWeight: 700, color: theme.colors.textDark, marginTop: 4 }}>
                    CloudScale Infrastructure
                  </div>
                </div>
                <div
                  style={{
                    padding: '8px 18px',
                    borderRadius: 999,
                    backgroundColor: '#F3E8FF',
                    color: theme.colors.primary,
                    fontFamily: theme.typography.mono,
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  VERIFIED
                </div>
              </div>

              <div
                style={{
                  borderTop: `1px solid ${theme.colors.borderLight}`,
                  borderBottom: `1px solid ${theme.colors.borderLight}`,
                  padding: '20px 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 16, color: theme.colors.textMutedDark }}>Amount Due</div>
                  <div style={{ fontFamily: theme.typography.display, fontSize: 40, fontWeight: 700, color: theme.colors.textDark }}>$24,850.00</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: theme.typography.body, fontSize: 16, color: theme.colors.textMutedDark }}>Payment Terms</div>
                  <div style={{ fontFamily: theme.typography.mono, fontSize: 22, fontWeight: 700, color: theme.colors.textDark, marginTop: 8 }}>NET-15 • ACH</div>
                </div>
              </div>

              <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', fontFamily: theme.typography.body, fontSize: 17, color: theme.colors.textMutedDark }}>
                <span>Cost Center: Engineering Cloud</span>
                <span style={{ color: theme.colors.success, fontWeight: 700 }}>Matched to PO #4109</span>
              </div>
            </FloatingCard>
          </PerspectivePanel>

          <div style={{ position: 'absolute', right: -24, bottom: -84, width: 340 }}>
            <FloatingCard theme={theme} variant="dark" delay={26} glowBorder padding={22}>
              <div style={{ fontFamily: theme.typography.mono, fontSize: 14, color: theme.colors.secondary }}>
                EMAIL ROUTER • LIVE
              </div>
              <div style={{ fontFamily: theme.typography.body, fontSize: 18, color: theme.colors.text, marginTop: 6, fontWeight: 600 }}>
                billing@cloudscale.io synced
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 04 — AUTOMATION PROCESS (Extraction Scan Beam)
const Scene04AutomationProcess: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scanY = clampInterpolate(frame, [16, 115], [0, 340]);
  const scanOpacity = frame >= 14 && frame <= 122 ? 1 : 0;
  const extractPct = Math.round(clampInterpolate(frame, [20, 118], [0, 100], theme.animation.ease.out));

  const fields = [
    { key: 'Vendor', val: 'CloudScale Infrastructure', delay: 32 },
    { key: 'Invoice Total', val: '$24,850.00 USD', delay: 48 },
    { key: 'GL Category', val: '6140 • Cloud Hosting', delay: 64 },
    { key: 'Policy Check', val: 'Within Quarterly Budget', delay: 80 },
  ];

  return (
    <AbsoluteFill style={{ padding: '78px 112px', justifyContent: 'center' }}>
      <div style={{ marginBottom: 38, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <KineticText
          text="AI EXTRACTION ENGINE"
          mode="chars"
          delay={4}
          staggerFrames={1}
          travelY={18}
          style={{
            fontFamily: theme.typography.mono,
            fontSize: 20,
            letterSpacing: '0.18em',
            color: theme.colors.secondary,
            fontWeight: 700,
          }}
        />
        <KineticText
          text="Zero manual data entry."
          mode="words"
          delay={10}
          staggerFrames={4}
          travelY={36}
          style={{
            fontFamily: theme.typography.display,
            fontSize: 64,
            fontWeight: 700,
            color: theme.colors.text,
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: 48, alignItems: 'center' }}>
        <FloatingCard
          theme={theme}
          variant="light"
          delay={8}
          padding={32}
          style={{ flex: 0.95, height: 370, position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ fontFamily: theme.typography.mono, fontSize: 16, color: theme.colors.textMutedDark, marginBottom: 18 }}>
            DOCUMENT_SCAN_08841.PDF
          </div>
          {[1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              style={{
                height: 36,
                borderRadius: 8,
                backgroundColor: row === 2 ? '#EDE9FE' : '#F3F4F6',
                marginBottom: 16,
                width: row === 5 ? '65%' : '100%',
              }}
            />
          ))}
          {scanOpacity > 0 && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: scanY,
                height: 6,
                background: theme.gradients.primaryButton,
                boxShadow: `0 0 24px 6px ${theme.glow.primary}`,
              }}
            />
          )}
        </FloatingCard>

        <div style={{ flex: 1.05, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: theme.typography.mono, fontSize: 18, color: theme.colors.textMuted }}>
            <span>PARSING LINE ITEMS</span>
            <span style={{ color: theme.colors.secondary, fontWeight: 700 }}>{extractPct}%</span>
          </div>
          <div style={{ height: 10, borderRadius: 999, backgroundColor: theme.colors.surface, overflow: 'hidden', marginBottom: 10 }}>
            <div
              style={{
                width: `${extractPct}%`,
                height: '100%',
                background: theme.gradients.primaryButton,
                borderRadius: 999,
              }}
            />
          </div>

          {fields.map((f) => {
            const p = animateSpring({ frame, fps, delay: f.delay, config: SPRING_SNAPPY });
            const ty = clampInterpolate(p, [0, 1], [24, 0]);
            return (
              <div
                key={f.key}
                style={{
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: 14,
                  padding: '16px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transform: `translate3d(0, ${ty}px, 0)`,
                  opacity: clampInterpolate(p, [0, 0.4], [0, 1]),
                }}
              >
                <span style={{ fontFamily: theme.typography.body, fontSize: 20, color: theme.colors.textMuted }}>{f.key}</span>
                <span style={{ fontFamily: theme.typography.mono, fontSize: 20, fontWeight: 700, color: theme.colors.text }}>{f.val}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 05 — PRODUCT DASHBOARD (2.5D BrowserFrame + CameraRig + Counters + BarChart)
const Scene05ProductDashboard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CameraRig zoomFrom={0.97} zoomTo={1.05} panXFrom={-16} panXTo={14} driftAmplitude={3}>
      <ParallaxLayer depth={0.35} basePanX={60} overscanScale={1.12}>
        <AmbientParticles count={18} color={theme.colors.secondary} maxSize={5} seedPrefix="vp-dash" />
      </ParallaxLayer>

      <ParallaxLayer depth={1.0} basePanX={90}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: '56px 96px' }}>
          <div style={{ width: '100%', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <KineticText
                text="REAL-TIME TREASURY COMMAND"
                mode="chars"
                delay={2}
                staggerFrames={1}
                travelY={16}
                style={{
                  fontFamily: theme.typography.mono,
                  fontSize: 18,
                  letterSpacing: '0.16em',
                  color: theme.colors.secondary,
                  fontWeight: 700,
                }}
              />
              <KineticText
                text="Full cashflow visibility in one view."
                mode="words"
                delay={8}
                staggerFrames={3}
                travelY={32}
                style={{
                  fontFamily: theme.typography.display,
                  fontSize: 48,
                  fontWeight: 700,
                  color: theme.colors.text,
                }}
              />
            </div>
          </div>

          <PerspectivePanel
            theme={theme}
            delay={6}
            rotateXFrom={9}
            rotateXTo={1.5}
            rotateYFrom={-8}
            rotateYTo={-1.5}
            floatAmplitude={4}
            style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
          >
            <BrowserFrame
              theme={theme}
              url="app.velopay.io/treasury"
              variant="light"
              width={1520}
              headerBadge={
                <span style={{ fontFamily: theme.typography.mono, fontSize: 13, color: theme.colors.success, fontWeight: 700 }}>
                  ● LIVE SYNC
                </span>
              }
            >
              <div style={{ padding: 34, display: 'flex', flexDirection: 'column', gap: 26 }}>
                <div style={{ display: 'flex', gap: 24 }}>
                  {[
                    { label: 'Monthly Volume Processed', val: 1.84, prefix: '$', suffix: 'M', dec: 2, accent: true },
                    { label: 'Auto-Match Accuracy', val: 99.2, prefix: '', suffix: '%', dec: 1, accent: false },
                    { label: 'Avg Settlement Time', val: 1.4, prefix: '', suffix: 's', dec: 1, accent: false },
                  ].map((m, idx) => (
                    <div
                      key={m.label}
                      style={{
                        flex: 1,
                        backgroundColor: theme.colors.surfaceLightMuted,
                        borderRadius: 16,
                        padding: '24px 26px',
                        border: `1px solid ${theme.colors.borderLight}`,
                      }}
                    >
                      <div style={{ fontFamily: theme.typography.body, fontSize: 18, color: theme.colors.textMutedDark }}>
                        {m.label}
                      </div>
                      <AnimatedCounter
                        value={m.val}
                        startFrame={16 + idx * 5}
                        durationFrames={36}
                        decimals={m.dec}
                        prefix={m.prefix}
                        suffix={m.suffix}
                        style={{
                          fontFamily: theme.typography.display,
                          fontSize: 50,
                          fontWeight: 700,
                          color: m.accent ? theme.colors.primary : theme.colors.textDark,
                          display: 'block',
                          marginTop: 8,
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    backgroundColor: theme.colors.surfaceLightMuted,
                    borderRadius: 16,
                    padding: '24px 30px',
                    border: `1px solid ${theme.colors.borderLight}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                    <span style={{ fontFamily: theme.typography.display, fontSize: 22, fontWeight: 700, color: theme.colors.textDark }}>
                      Cleared Payout Velocity
                    </span>
                    <span style={{ fontFamily: theme.typography.mono, fontSize: 16, color: theme.colors.primary, fontWeight: 700 }}>
                      WEEKLY INDEX
                    </span>
                  </div>
                  <AnimatedBarChart
                    data={VELOPAY_VOLUME_DATA}
                    barColor={theme.colors.secondary}
                    highlightColor={theme.colors.primary}
                    labelColor={theme.colors.textDark}
                    trackColor="rgba(18, 12, 36, 0.06)"
                    height={210}
                    baseDelay={Math.min(20, frame)}
                    fontFamily={theme.typography.body}
                    monoFontFamily={theme.typography.mono}
                  />
                </div>
              </div>
            </BrowserFrame>
          </PerspectivePanel>
        </AbsoluteFill>
      </ParallaxLayer>
    </CameraRig>
  );
};

// SCENE 06 — APPROVAL WORKFLOW (AnimatedCursor + Button Click + Notification Toast)
const Scene06ApprovalWorkflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clickFrame = 56;
  const isHovered = frame >= 42 && frame < clickFrame;
  const isClicked = frame >= clickFrame;
  const toastProgress = animateSpring({ frame, fps, delay: clickFrame + 10, config: SPRING_SNAPPY });
  const toastX = clampInterpolate(toastProgress, [0, 1], [340, 0]);
  const toastOpacity = clampInterpolate(toastProgress, [0, 0.4], [0, 1]);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 80 }}>
      <div style={{ position: 'relative', width: 1120 }}>
        <BrowserFrame
          theme={theme}
          url="app.velopay.io/approvals"
          variant="light"
          width={1120}
          headerBadge={
            <span style={{ fontFamily: theme.typography.mono, fontSize: 14, color: isClicked ? theme.colors.success : theme.colors.primary, fontWeight: 700 }}>
              {isClicked ? 'APPROVED' : '1 PENDING'}
            </span>
          }
        >
          <div style={{ padding: 48 }}>
            <div style={{ fontFamily: theme.typography.mono, fontSize: 16, color: theme.colors.primary, fontWeight: 700 }}>
              ONE-CLICK TREASURY APPROVAL
            </div>
            <div style={{ fontFamily: theme.typography.display, fontSize: 42, fontWeight: 700, color: theme.colors.textDark, marginTop: 8 }}>
              Batch #VP-8841 • 3 Vendor Payouts
            </div>

            <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { name: 'CloudScale Infrastructure', amt: '$14,200.00' },
                { name: 'Northstar Security Audit', amt: '$6,400.00' },
                { name: 'Vertex Design Systems', amt: '$4,250.00' },
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    backgroundColor: theme.colors.surfaceLightMuted,
                    borderRadius: 14,
                    padding: '18px 24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    border: `1px solid ${theme.colors.borderLight}`,
                  }}
                >
                  <span style={{ fontFamily: theme.typography.body, fontSize: 22, fontWeight: 600, color: theme.colors.textDark }}>
                    {item.name}
                  </span>
                  <span style={{ fontFamily: theme.typography.mono, fontSize: 22, fontWeight: 700, color: theme.colors.textDark }}>
                    {item.amt}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 34, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: theme.typography.body, fontSize: 17, color: theme.colors.textMutedDark }}>Total Batch Settlement</div>
                <div style={{ fontFamily: theme.typography.display, fontSize: 40, fontWeight: 700, color: theme.colors.textDark }}>$24,850.00</div>
              </div>

              <div
                style={{
                  padding: '18px 38px',
                  borderRadius: 14,
                  background: isClicked
                    ? theme.colors.success
                    : isHovered
                      ? '#6D28D9'
                      : theme.gradients.primaryButton,
                  color: '#FFFFFF',
                  fontFamily: theme.typography.display,
                  fontSize: 24,
                  fontWeight: 700,
                  boxShadow: theme.shadows.button,
                  transform: `scale(${frame >= clickFrame && frame <= clickFrame + 6 ? 0.96 : 1})`,
                }}
              >
                {isClicked ? '✓ Batch Approved' : 'Approve Batch ($24,850)'}
              </div>
            </div>
          </div>
        </BrowserFrame>

        {/* Live Slide-In Notification Toast */}
        <div
          style={{
            position: 'absolute',
            right: -36,
            top: 76,
            backgroundColor: theme.colors.surface,
            border: `1.5px solid ${theme.colors.success}`,
            borderRadius: 16,
            padding: '18px 24px',
            boxShadow: theme.shadows.window,
            transform: `translate3d(${toastX}px, 0, 0)`,
            opacity: toastOpacity,
            width: 340,
          }}
        >
          <div style={{ fontFamily: theme.typography.mono, fontSize: 14, color: theme.colors.success, fontWeight: 700 }}>
            PAYOUT DISPATCHED
          </div>
          <div style={{ fontFamily: theme.typography.body, fontSize: 18, color: theme.colors.text, marginTop: 6, fontWeight: 600 }}>
            $24,850.00 queued via instant ACH
          </div>
        </div>

        <AnimatedCursor
          waypoints={[
            { frame: 8, x: 260, y: 180 },
            { frame: 40, x: 880, y: 458 },
            { frame: 75, x: 880, y: 458 },
          ]}
          clickFrame={clickFrame}
          accentColor={theme.colors.secondary}
        />
      </div>
    </AbsoluteFill>
  );
};

// SCENE 07 — SUCCESS RESULT
const Scene07SuccessResult: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const checkDraw = clampInterpolate(frame, [12, 42], [0, 1], theme.animation.ease.out);
  const badgeScale = animateSpring({ frame, fps, delay: 4, config: theme.animation.spring.bouncy });
  const evolved = evolvePath(checkDraw, CHECKMARK_PATH);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 96 }}>
      <AmbientParticles count={24} color={theme.colors.secondary} maxSize={6} seedPrefix="vp-ok" />
      <FloatingCard
        theme={theme}
        variant="light"
        glowBorder
        padding="56px 76px"
        style={{ textAlign: 'center', maxWidth: 820 }}
      >
        <div
          style={{
            width: 108,
            height: 108,
            borderRadius: '50%',
            backgroundColor: '#ECFDF5',
            border: `3px solid ${theme.colors.success}`,
            margin: '0 auto 28px auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${badgeScale})`,
          }}
        >
          <svg width="72" height="72" viewBox="0 0 108 108">
            <path
              d={CHECKMARK_PATH}
              fill="none"
              stroke={theme.colors.success}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={evolved.strokeDasharray}
              strokeDashoffset={evolved.strokeDashoffset}
            />
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <KineticText
            text="Batch Settled in 1.4s"
            mode="words"
            delay={16}
            staggerFrames={4}
            overshoot
            travelY={36}
            style={{
              fontFamily: theme.typography.display,
              fontSize: 64,
              fontWeight: 700,
              color: theme.colors.textDark,
              justifyContent: 'center',
            }}
          />
          <KineticText
            text="Audit trail, ledger sync, and vendor receipts completed automatically."
            mode="words"
            delay={30}
            staggerFrames={2}
            travelY={22}
            style={{
              fontFamily: theme.typography.body,
              fontSize: 25,
              color: theme.colors.textMutedDark,
              justifyContent: 'center',
            }}
          />
        </div>
      </FloatingCard>
    </AbsoluteFill>
  );
};

// SCENE 08 — BRAND ENDING & CTA
const Scene08BrandEnding: React.FC<{ brandName: string; ctaText: string }> = ({
  brandName,
  ctaText,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = animateSpring({ frame, fps, delay: 32, config: theme.animation.spring.overshoot });
  const benefits = ['Instant Capture', 'Zero Manual Entry', '1.4s Settlement'];

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 96 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <LogoMark size={92} />

        <KineticText
          text={`Ship Faster with ${brandName}`}
          mode="words"
          delay={8}
          staggerFrames={4}
          overshoot
          travelY={44}
          style={{
            fontFamily: theme.typography.display,
            fontSize: 78,
            fontWeight: 700,
            color: theme.colors.text,
            justifyContent: 'center',
          }}
        />

        <div style={{ display: 'flex', gap: 18 }}>
          {benefits.map((b, idx) => {
            const p = getStaggerSpring({
              frame,
              fps,
              index: idx,
              total: benefits.length,
              stepFrames: 5,
              baseDelay: 20,
              config: SPRING_SNAPPY,
            });
            return (
              <div
                key={b}
                style={{
                  padding: '10px 24px',
                  borderRadius: 999,
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  fontFamily: theme.typography.mono,
                  fontSize: 19,
                  color: theme.colors.textMuted,
                  transform: `translate3d(0, ${clampInterpolate(p, [0, 1], [20, 0])}px, 0)`,
                  opacity: clampInterpolate(p, [0, 0.4], [0, 1]),
                }}
              >
                {b}
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 14,
            padding: '22px 48px',
            borderRadius: 999,
            background: theme.gradients.primaryButton,
            boxShadow: theme.shadows.button,
            fontFamily: theme.typography.display,
            fontSize: 28,
            fontWeight: 700,
            color: '#FFFFFF',
            transform: `scale(${clampInterpolate(ctaSpring, [0, 1], [0.85, 1])})`,
            opacity: clampInterpolate(ctaSpring, [0, 0.4], [0, 1]),
          }}
        >
          {ctaText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 115 + 125 + 135 + 120 - (3 * 15) = 450 frames (15.0s @ 30fps)
export const FINTECH_PREVIEW_DURATION = 450;

// 150 + 165 + 195 + 210 + 210 + 210 + 180 + 225 - (7 * 15) = 1440 frames (48.0s @ 30fps)
export const FINTECH_FULL_DURATION = 1440;

const AudioLayer: React.FC<{ includeAudio: boolean }> = ({ includeAudio }) => {
  const { durationInFrames } = useVideoConfig();
  if (!includeAudio) {
    return null;
  }
  return (
    <Audio
      loop
      src={staticFile('audio/showcase-pulse.wav')}
      volume={(f) => {
        const fadeIn = clampInterpolate(f, [0, theme.audio.fadeInFrames], [0, theme.audio.bedVolume]);
        const fadeOut = clampInterpolate(
          f,
          [durationInFrames - theme.audio.fadeOutFrames, durationInFrames],
          [theme.audio.bedVolume, 0]
        );
        return Math.min(fadeIn, fadeOut);
      }}
    />
  );
};

export const FintechShowcasePreview: React.FC<FintechExplainerProps> = ({
  brandName,
  tagline,
  ctaText,
  includeAudio = true,
}) => {
  return (
    <AbsoluteFill>
      <ProceduralBackdrop
        baseColor={theme.colors.bg}
        accentColor={theme.colors.primary}
        secondaryColor={theme.colors.secondary}
        gridOpacity={0.07}
      />
      <AudioLayer includeAudio={includeAudio} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={115}>
          <Scene02ProductIntro brandName={brandName} tagline={tagline} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 15, easing: theme.animation.ease.inOut })}
        />
        <TransitionSeries.Sequence durationInFrames={125}>
          <Scene05ProductDashboard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence durationInFrames={135}>
          <Scene06ApprovalWorkflow />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15, easing: theme.animation.ease.inOut })}
        />
        <TransitionSeries.Sequence durationInFrames={120}>
          <Scene08BrandEnding brandName={brandName} ctaText={ctaText} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

export const FintechExplainerFull: React.FC<FintechExplainerProps> = ({
  brandName,
  tagline,
  ctaText,
  includeAudio = true,
}) => {
  return (
    <AbsoluteFill>
      <ProceduralBackdrop
        baseColor={theme.colors.bg}
        accentColor={theme.colors.primary}
        secondaryColor={theme.colors.secondary}
        gridOpacity={0.07}
      />
      <AudioLayer includeAudio={includeAudio} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene01ProblemHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: 15, easing: theme.animation.ease.inOut })}
        />
        <TransitionSeries.Sequence durationInFrames={165}>
          <Scene02ProductIntro brandName={brandName} tagline={tagline} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 15, easing: theme.animation.ease.inOut })}
        />
        <TransitionSeries.Sequence durationInFrames={195}>
          <Scene03ProductFeature />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: 15, easing: theme.animation.ease.inOut })}
        />
        <TransitionSeries.Sequence durationInFrames={210}>
          <Scene04AutomationProcess />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence durationInFrames={210}>
          <Scene05ProductDashboard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 15, easing: theme.animation.ease.inOut })}
        />
        <TransitionSeries.Sequence durationInFrames={210}>
          <Scene06ApprovalWorkflow />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15, easing: theme.animation.ease.inOut })}
        />
        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene07SuccessResult />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence durationInFrames={225}>
          <Scene08BrandEnding brandName={brandName} ctaText={ctaText} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
