import React from 'react';
import { Composition, Folder } from 'remotion';
import { VIDEO_PRESETS } from './config/video-presets';
import {
  DEMO01_DURATION,
  Demo01KineticTypography,
  demo01Schema,
} from './compositions/Demo01KineticTypography';
import {
  DEMO02_DURATION,
  Demo02CorporateMotion,
  demo02Schema,
} from './compositions/Demo02CorporateMotion';
import {
  DEMO03_DURATION,
  Demo03CinematicMotion,
  demo03Schema,
} from './compositions/Demo03CinematicMotion';
import {
  DEMO04_DURATION,
  Demo04InfographicMotion,
  demo04Schema,
} from './compositions/Demo04InfographicMotion';
import {
  DEMO05_DURATION,
  Demo05AdvancedShowcase,
  demo05Schema,
} from './compositions/Demo05AdvancedShowcase';
import {
  FINTECH_FULL_DURATION,
  FINTECH_PREVIEW_DURATION,
  FintechExplainerFull,
  FintechShowcasePreview,
  fintechExplainerSchema,
} from './compositions/FintechProductExplainer';
import {
  MAGKOM_SHOWCASE_DURATION,
  MagkomShowcase60s,
  magkomShowcaseSchema,
} from './compositions/MagkomShowcase60s';
import {
  MAGKOM_SHOWCASE_90S_DURATION,
  MagkomShowcase90s,
  magkomShowcase90sSchema,
} from './compositions/MagkomShowcase90s';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Demos">
        <Composition
          id="Demo01-KineticTypography"
          component={Demo01KineticTypography}
          durationInFrames={DEMO01_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={demo01Schema}
          defaultProps={{
            kicker: 'MOTION TYPOGRAPHY',
            headline: 'WORDS IN MOTION',
            statement: 'Every frame carries weight, rhythm, and deliberate timing.',
            closingWord: 'IMPACT',
          }}
        />

        <Composition
          id="Demo02-CorporateMotion"
          component={Demo02CorporateMotion}
          durationInFrames={DEMO02_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={demo02Schema}
          defaultProps={{
            brandName: 'NEXUS STUDIO',
            tagline: 'Precision Visual Systems for Modern Teams',
            pillars: [
              {
                code: '01 / SYSTEM',
                title: 'Tokenized Design',
                detail: 'Unified typography, spacing, and brand palettes across every frame.',
              },
              {
                code: '02 / MOTION',
                title: 'Natural Physics',
                detail: 'Spring dynamics and directional staggers replace stiff linear slides.',
              },
              {
                code: '03 / SCALE',
                title: 'Multi-Format Ready',
                detail: 'Render 16:9, 9:16, 1:1, and 4K masters from one typed codebase.',
              },
            ],
          }}
        />

        <Composition
          id="Demo03-CinematicMotion"
          component={Demo03CinematicMotion}
          durationInFrames={DEMO03_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={demo03Schema}
          defaultProps={{
            chapterTitle: 'CHAPTER I • ATMOSPHERE',
            heroLine: 'Depth Moves the Story Forward',
            epilogue: 'Layered 2.5D Space with Purposeful Camera Drift',
          }}
        />

        <Composition
          id="Demo04-InfographicMotion"
          component={Demo04InfographicMotion}
          durationInFrames={DEMO04_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={demo04Schema}
          defaultProps={{
            reportTitle: 'Motion Production Telemetry',
            subtitle: 'Live benchmark metrics separated cleanly from visual components',
          }}
        />

        <Composition
          id="Demo05-AdvancedShowcase"
          component={Demo05AdvancedShowcase}
          durationInFrames={DEMO05_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={demo05Schema}
          defaultProps={{
            title: 'Dynamic Motion Engine',
            subtitle:
              'Combining spring physics, SVG morphing, motion trails, depth parallax, and synchronized audio.',
            includeAudio: true,
          }}
        />
      </Folder>

      <Folder name="Formats">
        <Composition
          id="Demo01-Vertical9x16"
          component={Demo01KineticTypography}
          durationInFrames={DEMO01_DURATION}
          fps={VIDEO_PRESETS.vertical1080x1920.fps}
          width={VIDEO_PRESETS.vertical1080x1920.width}
          height={VIDEO_PRESETS.vertical1080x1920.height}
          schema={demo01Schema}
          defaultProps={{
            kicker: 'VERTICAL FORMAT',
            headline: 'DESIGNED FOR MOBILE',
            statement: 'Responsive motion typography built for 9:16 social stories.',
            closingWord: 'LAUNCH',
          }}
        />
      </Folder>

      <Folder name="ProductVideo">
        <Composition
          id="FintechShowcase-15sPreview"
          component={FintechShowcasePreview}
          durationInFrames={FINTECH_PREVIEW_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={fintechExplainerSchema}
          defaultProps={{
            brandName: 'VeloPay',
            tagline: 'Automated Treasury & Invoice Approvals',
            ctaText: 'Start Free Trial — velopay.io',
            includeAudio: true,
          }}
        />

        <Composition
          id="FintechExplainer-48sFull"
          component={FintechExplainerFull}
          durationInFrames={FINTECH_FULL_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={fintechExplainerSchema}
          defaultProps={{
            brandName: 'VeloPay',
            tagline: 'Automated Treasury & Invoice Approvals',
            ctaText: 'Start Free Trial — velopay.io',
            includeAudio: true,
          }}
        />

        <Composition
          id="MAGKOM-ProductShowcase-60s"
          component={MagkomShowcase60s}
          durationInFrames={MAGKOM_SHOWCASE_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={magkomShowcaseSchema}
          defaultProps={{
            includeAudio: true,
          }}
        />

        <Composition
          id="MAGKOM-ProductShowcase-90s"
          component={MagkomShowcase90s}
          durationInFrames={MAGKOM_SHOWCASE_90S_DURATION}
          fps={VIDEO_PRESETS.hd1080p30.fps}
          width={VIDEO_PRESETS.hd1080p30.width}
          height={VIDEO_PRESETS.hd1080p30.height}
          schema={magkomShowcase90sSchema}
          defaultProps={{
            includeAudio: true,
          }}
        />
      </Folder>
    </>
  );
};
