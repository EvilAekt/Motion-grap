import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { z } from 'zod';
import { FONTS, PALETTES } from '../config/video-presets';
import { EASE_CINEMATIC, EASE_OUT_EXPO } from '../animations/easing';
import { clampInterpolate } from '../animations/motion-utils';
import { CameraRig, ParallaxLayer } from '../components/camera/CameraRig';
import { ProceduralBackdrop } from '../components/backgrounds/ProceduralBackdrop';
import { AmbientParticles } from '../components/particles/AmbientParticles';
import { KineticText } from '../components/typography/KineticText';

export const demo03Schema = z.object({
  chapterTitle: z.string(),
  heroLine: z.string(),
  epilogue: z.string(),
});

export type Demo03Props = z.infer<typeof demo03Schema>;

const palette = PALETTES.cinematic;

const LetterboxOverlay: React.FC<{ barHeight?: number }> = ({ barHeight = 76 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'space-between' }}>
    <div style={{ width: '100%', height: barHeight, backgroundColor: '#000000' }} />
    <div style={{ width: '100%', height: barHeight, backgroundColor: '#000000' }} />
  </AbsoluteFill>
);

const CinematicSceneOne: React.FC<{ chapterTitle: string; heroLine: string }> = ({
  chapterTitle,
  heroLine,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const horizonGlow = clampInterpolate(frame, [0, durationInFrames], [0.4, 0.95], EASE_CINEMATIC);
  const ringRotate = clampInterpolate(frame, [0, durationInFrames], [-8, 18]);

  return (
    <AbsoluteFill>
      <CameraRig
        zoomFrom={1.0}
        zoomTo={1.12}
        panXFrom={-28}
        panXTo={28}
        panYFrom={14}
        panYTo={-10}
        driftAmplitude={6}
      >
        <ParallaxLayer depth={0.25} basePanX={120} overscanScale={1.2}>
          <ProceduralBackdrop
            baseColor={palette.bg}
            accentColor={palette.accent}
            secondaryColor={palette.accentSecondary}
            showGrid={false}
            grainOpacity={0.06}
          />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '52%',
              width: 960,
              height: 960,
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${palette.accent}38 0%, ${palette.accentSecondary}16 42%, transparent 72%)`,
              opacity: horizonGlow,
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={0.65} basePanX={160} overscanScale={1.12}>
          <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: 680,
                height: 680,
                borderRadius: '50%',
                border: `1px solid ${palette.accent}44`,
                transform: `rotate(${ringRotate}deg)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: 520,
                  height: 520,
                  borderRadius: '50%',
                  border: `1px dashed ${palette.accentSecondary}55`,
                }}
              />
            </div>
          </AbsoluteFill>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0} basePanX={190}>
          <AbsoluteFill
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 140px',
              textAlign: 'center',
            }}
          >
            <KineticText
              text={chapterTitle}
              mode="chars"
              delay={10}
              staggerFrames={2}
              travelY={22}
              trackingStart={0.35}
              trackingEnd={0.26}
              style={{
                fontFamily: FONTS.mono,
                fontSize: 24,
                color: palette.accent,
                marginBottom: 24,
                justifyContent: 'center',
              }}
            />
            <KineticText
              text={heroLine}
              mode="words"
              delay={24}
              staggerFrames={5}
              travelY={58}
              style={{
                fontFamily: FONTS.display,
                fontSize: 92,
                fontWeight: 700,
                lineHeight: 1.08,
                color: palette.text,
                justifyContent: 'center',
              }}
            />
          </AbsoluteFill>
        </ParallaxLayer>

        <ParallaxLayer depth={1.45} basePanX={240} overscanScale={1.15}>
          <AmbientParticles count={28} color={palette.accent} maxSize={7} seedPrefix="cine-1" />
        </ParallaxLayer>
      </CameraRig>
      <LetterboxOverlay />
    </AbsoluteFill>
  );
};

const CinematicSceneTwo: React.FC<{ epilogue: string }> = ({ epilogue }) => {
  const frame = useCurrentFrame();
  const barReveal = clampInterpolate(frame, [12, 46], [0, 180], EASE_OUT_EXPO);

  return (
    <AbsoluteFill>
      <CameraRig
        zoomFrom={1.14}
        zoomTo={1.02}
        panXFrom={24}
        panXTo={-18}
        driftAmplitude={4}
      >
        <ParallaxLayer depth={0.3} basePanX={100} overscanScale={1.18}>
          <ProceduralBackdrop
            baseColor="#060A10"
            accentColor={palette.accentSecondary}
            secondaryColor={palette.accent}
            showGrid={false}
            grainOpacity={0.055}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0} basePanX={160}>
          <AbsoluteFill
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 160px',
            }}
          >
            <div
              style={{
                width: barReveal,
                height: 3,
                backgroundColor: palette.accentSecondary,
                marginBottom: 28,
              }}
            />
            <KineticText
              text={epilogue}
              mode="words"
              delay={14}
              staggerFrames={4}
              travelY={44}
              style={{
                fontFamily: FONTS.display,
                fontSize: 74,
                fontWeight: 600,
                lineHeight: 1.16,
                color: palette.text,
                textAlign: 'center',
                justifyContent: 'center',
              }}
            />
          </AbsoluteFill>
        </ParallaxLayer>

        <ParallaxLayer depth={1.35} basePanX={220} overscanScale={1.15}>
          <AmbientParticles
            count={22}
            color={palette.accentSecondary}
            maxSize={6}
            seedPrefix="cine-2"
          />
        </ParallaxLayer>
      </CameraRig>
      <LetterboxOverlay />
    </AbsoluteFill>
  );
};

// 170 + 155 - 25 = 300 frames (10.0s @ 30fps)
export const DEMO03_DURATION = 300;

export const Demo03CinematicMotion: React.FC<Demo03Props> = ({
  chapterTitle,
  heroLine,
  epilogue,
}) => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={170}>
        <CinematicSceneOne chapterTitle={chapterTitle} heroLine={heroLine} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 25, easing: EASE_CINEMATIC })}
      />
      <TransitionSeries.Sequence durationInFrames={155}>
        <CinematicSceneTwo epilogue={epilogue} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
