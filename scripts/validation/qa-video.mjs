import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

function findBinary(name) {
  const exe = process.platform === 'win32' ? `${name}.exe` : name;
  try {
    execFileSync(exe, ['-version'], { stdio: 'ignore' });
    return exe;
  } catch {
    const localAppData = process.env.LOCALAPPDATA;
    if (localAppData) {
      const packagesRoot = join(localAppData, 'Microsoft', 'WinGet', 'Packages');
      if (existsSync(packagesRoot)) {
        for (const pkg of readdirSync(packagesRoot)) {
          if (pkg.startsWith('Gyan.FFmpeg')) {
            const pkgDir = join(packagesRoot, pkg);
            for (const sub of readdirSync(pkgDir)) {
              const candidate = join(pkgDir, sub, 'bin', exe);
              if (existsSync(candidate)) {
                return candidate;
              }
            }
          }
        }
      }
    }
  }
  throw new Error(`Could not locate ${name} binary.`);
}

const [, , inputVideo] = process.argv;
if (!inputVideo) {
  console.error('Usage: node scripts/validation/qa-video.mjs <path-to-video>');
  process.exit(1);
}

const videoPath = resolve(inputVideo);
if (!existsSync(videoPath)) {
  console.error(`File not found: ${videoPath}`);
  process.exit(1);
}

const ffmpegBin = findBinary('ffmpeg');
const ffprobeBin = findBinary('ffprobe');

const probeJson = execFileSync(
  ffprobeBin,
  [
    '-v',
    'error',
    '-show_format',
    '-show_streams',
    '-of',
    'json',
    videoPath,
  ],
  { encoding: 'utf8' }
);

const meta = JSON.parse(probeJson);
const videoStream = meta.streams.find((s) => s.codec_type === 'video');
const audioStream = meta.streams.find((s) => s.codec_type === 'audio');
const duration = Number(meta.format?.duration ?? 0);

if (!videoStream || duration <= 0) {
  console.error('QA FAILED: Missing valid video stream or zero duration.');
  process.exit(1);
}

console.log('=== FFPROBE QA REPORT ===');
console.log(`File: ${videoPath}`);
console.log(`Duration: ${duration.toFixed(2)}s | Size: ${meta.format?.size} bytes`);
console.log(
  `Video: ${videoStream.codec_name} ${videoStream.width}x${videoStream.height} @ ${videoStream.r_frame_rate} (${videoStream.pix_fmt})`
);
if (audioStream) {
  console.log(
    `Audio: ${audioStream.codec_name} ${audioStream.sample_rate}Hz ${audioStream.channels}ch`
  );
} else {
  console.log('Audio: none');
}

const blackCheck = spawnSync(
  ffmpegBin,
  [
    '-i',
    videoPath,
    '-vf',
    'blackdetect=d=0.1:pix_th=0.05',
    '-an',
    '-f',
    'null',
    '-',
  ],
  { encoding: 'utf8' }
);

const blackLines = (blackCheck.stderr ?? '')
  .split(/\r?\n/)
  .filter((line) => line.includes('blackdetect'));

console.log(`Black-frame segments detected: ${blackLines.length}`);
for (const line of blackLines) {
  console.log(`  ${line.trim()}`);
}

const qaFramesDir = resolve('out', 'qa-frames');
mkdirSync(qaFramesDir, { recursive: true });
const stem = basename(videoPath).replace(/\.[^.]+$/, '');
const samplePoints = [
  { label: 'start', t: Math.max(0.1, duration * 0.1) },
  { label: 'middle', t: duration * 0.5 },
  { label: 'end', t: Math.max(0.2, duration * 0.85) },
];

for (const pt of samplePoints) {
  const outPng = join(qaFramesDir, `${stem}-${pt.label}.png`);
  execFileSync(
    ffmpegBin,
    ['-y', '-ss', pt.t.toFixed(2), '-i', videoPath, '-frames:v', '1', outPng],
    { stdio: 'ignore' }
  );
  console.log(`Extracted QA frame: ${outPng}`);
}
