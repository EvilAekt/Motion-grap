import React from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { TransitionSeries, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { makeCircle, makePolygon, makeStar } from '@remotion/shapes';
import { z } from 'zod';
import { FONTS, PALETTES } from '../config/video-presets';
import { EASE_OUT_EXPO } from '../animations/easing';
import {
  animateSpring,
  SPRING_BOUNCY,
  SPRING_OVERSHOOT,
  SPRING_SNAPPY,
} from '../animations/spring';
import { getStaggerSpring } from '../animations/stagger';
import { arcPosition, clampInterpolate } from '../animations/motion-utils';
import { ProceduralBackdrop } from '../components/backgrounds/ProceduralBackdrop';
import { CameraRig, ParallaxLayer } from '../components/camera/CameraRig';
import { AmbientParticles } from '../components/particles/AmbientParticles';
import { KineticText } from '../components/typography/KineticText';
import { MorphingShape } from '../components/shapes/MorphingShape';

export const demo05Schema = z.object({
  title: z.string(),
  subtitle: z.string(),
  includeAudio: z.boolean().default(true),
});

export type Demo05Props = z.infer<typeof demo05Schema>;

const palette = PALETTES.showcase;

const CIRCLE_SHAPE = makeCircle({ radius: 96 }).path;
const HEX_SHAPE = makePolygon({ points: 6, radius: 96 }).path;
const STAR_SHAPE = makeStar({ points: 6, innerRadius: 52, outerRadius: 102 }).path;

const HeroMorphScene: React.FC<{ title: string; subtitle: string }> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const morphPhase1 = clampInterpolate(frame, [24, 72], [0, 1], EASE_OUT_EXPO);
  const morphPhase2 = clampInterpolate(frame, [88, 136], [0, 1], EASE_OUT_EXPO);

  const activeFrom = frame < 84 ? CIRCLE_SHAPE : HEX_SHAPE;
  const activeTo = frame < 84 ? HEX_SHAPE : STAR_SHAPE;
  const activeMorph = frame < 84 ? morphPhase1 : morphPhase2;

  const entryScale = animateSpring({
    frame,
    fps,
    delay: 4,
    config: SPRING_OVERSHOOT,
  });

  // Arc-motion orbiting node with motion trails (3 ghost clones)
  const orbitAngles = [0, 1, 2, 3];
  const tags = ['SPRING', 'MORPH', 'TRAILS', 'DEPTH'];

  return (
    <AbsoluteFill>
      <CameraRig
        zoomFrom={0.96}
        zoomTo={1.06}
        panXFrom={-16}
        panXTo={18}
        driftAmplitude={5}
      >
        <ParallaxLayer depth={0.4} basePanX={80} overscanScale={1.15}>
          <AmbientParticles count={26} color={palette.accentSecondary} maxSize={6} seedPrefix="adv-1" />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0} basePanX={120}>
          <AbsoluteFill
            style={{
              padding: '84px 110px',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 64,
            }}
          >
            <div style={{ flex: 1.15 }}>
              <KineticText
                text="ADVANCED MOTION SHOWCASE"
                mode="chars"
                delay={4}
                staggerFrames={1}
                travelY={22}
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 21,
                  letterSpacing: '0.18em',
                  color: palette.accentSecondary,
                  fontWeight: 700,
                  marginBottom: 20,
                }}
              />
              <KineticText
                text={title}
                mode="words"
                delay={12}
                staggerFrames={4}
                overshoot
                travelY={64}
                springConfig={SPRING_OVERSHOOT}
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 82,
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: palette.text,
                  marginBottom: 24,
                }}
              />
              <KineticText
                text={subtitle}
                mode="words"
                delay={28}
                staggerFrames={2}
                travelY={30}
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 27,
                  lineHeight: 1.45,
                  color: palette.textMuted,
                  maxWidth: 740,
                }}
              />

              <div style={{ display: 'flex', gap: 16, marginTop: 38, flexWrap: 'wrap' }}>
                {tags.map((tag, idx) => {
                  const tagProg = getStaggerSpring({
                    frame,
                    fps,
                    index: idx,
                    total: tags.length,
                    stepFrames: 5,
                    baseDelay: 38,
                    config: SPRING_BOUNCY,
                  });
                  const ty = clampInterpolate(tagProg, [0, 1], [28, 0]);
                  const op = clampInterpolate(tagProg, [0, 0.4], [0, 1]);
                  return (
                    <div
                      key={tag}
                      style={{
                        padding: '10px 22px',
                        borderRadius: 999,
                        backgroundColor: palette.surfaceAlt,
                        border: `1px solid ${palette.accent}66`,
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: palette.text,
                        transform: `translate3d(0, ${ty}px, 0) scale(${0.92 + tagProg * 0.08})`,
                        opacity: op,
                      }}
                    >
                      {tag}
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                width: 480,
                height: 480,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Secondary rotating outer halo */}
              <div
                style={{
                  position: 'absolute',
                  width: 400,
                  height: 400,
                  borderRadius: '50%',
                  border: `2px dashed ${palette.accentSecondary}55`,
                  transform: `rotate(${frame * 1.1}deg) scale(${entryScale})`,
                }}
              />

              {/* Arc-motion orb with ghosted trails */}
              {orbitAngles.map((lag) => {
                const lagFrame = Math.max(0, frame - lag * 3);
                const arcProg = ((lagFrame % 90) / 90);
                const pos = arcPosition(
                  arcProg < 0.5 ? arcProg * 2 : (1 - arcProg) * 2,
                  { x: -170, y: 120 },
                  { x: 0, y: -220 },
                  { x: 170, y: 120 }
                );
                const trailOpacity = lag === 0 ? 1 : Math.max(0.1, 0.42 - lag * 0.11);
                const trailSize = Math.max(10, 22 - lag * 4);
                return (
                  <div
                    key={lag}
                    style={{
                      position: 'absolute',
                      width: trailSize,
                      height: trailSize,
                      borderRadius: '50%',
                      backgroundColor: palette.accentSecondary,
                      opacity: trailOpacity,
                      transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
                      boxShadow: lag === 0 ? `0 0 24px ${palette.accentSecondary}` : undefined,
                    }}
                  />
                );
              })}

              {/* Center morphing SVG geometry */}
              <div
                style={{
                  transform: `scale(${entryScale}) rotate(${frame * 0.45}deg)`,
                }}
              >
                <MorphingShape
                  fromPath={activeFrom}
                  toPath={activeTo}
                  progress={activeMorph}
                  width={260}
                  height={260}
                  viewBox="0 0 220 220"
                  fill={`${palette.accent}33`}
                  stroke={palette.accent}
                  strokeWidth={5}
                  style={{ overflow: 'visible' }}
                />
              </div>
            </div>
          </AbsoluteFill>
        </ParallaxLayer>
      </CameraRig>
    </AbsoluteFill>
  );
};

const FinalePulseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bars = [0.45, 0.78, 1.0, 0.65, 0.9, 0.52, 0.84, 0.4];

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: 100,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 110, marginBottom: 42 }}>
        {bars.map((amp, i) => {
          const intro = getStaggerSpring({
            frame,
            fps,
            index: i,
            total: bars.length,
            stepFrames: 3,
            mode: 'center',
            config: SPRING_SNAPPY,
          });
          const pulse = 0.55 + 0.45 * Math.sin(frame * 0.16 + i * 0.9);
          const heightPx = Math.max(14, Math.round(104 * amp * pulse * intro));
          return (
            <div
              key={i}
              style={{
                width: 14,
                height: heightPx,
                borderRadius: 7,
                background: `linear-gradient(180deg, ${palette.accentSecondary}, ${palette.accent})`,
              }}
            />
          );
        })}
      </div>

      <KineticText
        text="READY FOR PRODUCTION"
        mode="chars"
        delay={8}
        staggerFrames={2}
        staggerOrder="center"
        overshoot
        travelY={60}
        springConfig={SPRING_OVERSHOOT}
        style={{
          fontFamily: FONTS.display,
          fontSize: 88,
          fontWeight: 700,
          color: palette.text,
          justifyContent: 'center',
          textAlign: 'center',
        }}
      />
      <KineticText
        text="Remotion v4  •  FFmpeg 9.1  •  Modular Skill System"
        mode="words"
        delay={26}
        staggerFrames={3}
        travelY={24}
        style={{
          fontFamily: FONTS.mono,
          fontSize: 24,
          color: palette.accentSecondary,
          marginTop: 24,
          justifyContent: 'center',
        }}
      />
    </AbsoluteFill>
  );
};

// 175 + 145 - 20 = 300 frames (10.0s @ 30fps)
export const DEMO05_DURATION = 300;

export const Demo05AdvancedShowcase: React.FC<Demo05Props> = ({
  title,
  subtitle,
  includeAudio = true,
}) => {
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill>
      <ProceduralBackdrop
        baseColor={palette.bg}
        accentColor={palette.accent}
        secondaryColor={palette.accentSecondary}
        gridOpacity={0.08}
      />

      {includeAudio && (
        <Audio
          src={staticFile('audio/showcase-pulse.wav')}
          volume={(f) => {
            const fadeIn = clampInterpolate(f, [0, 18], [0, 0.65]);
            const fadeOut = clampInterpolate(
              f,
              [durationInFrames - 28, durationInFrames],
              [0.65, 0]
            );
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={175}>
          <HeroMorphScene title={title} subtitle={subtitle} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />
        <TransitionSeries.Sequence durationInFrames={145}>
          <FinalePulseScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
