import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

function findBinary(name) {
  const exe = process.platform === 'win32' ? `${name}.exe` : name;
  try {
    execFileSync(exe, ['-version'], { stdio: 'ignore' });
    return exe;
  } catch {
    // Fallback: locate winget Gyan.FFmpeg package directly if shell PATH hasn't reloaded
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
  throw new Error(`Could not locate ${name} binary on PATH or WinGet packages.`);
}

const ffmpegBin = findBinary('ffmpeg');
const ffprobeBin = findBinary('ffprobe');

const outDir = resolve('public', 'audio');
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'showcase-pulse.wav');

// Synthesize a clean 10-second ambient harmonic swell + rhythmic soft pulse (48kHz stereo PCM)
const filterGraph = [
  'sine=frequency=110:sample_rate=48000:duration=10,volume=0.18[bass]',
  'sine=frequency=220:sample_rate=48000:duration=10,volume=0.12[pad1]',
  'sine=frequency=329.63:sample_rate=48000:duration=10,volume=0.09[pad2]',
  "sine=frequency=440:sample_rate=48000:duration=10,aeval='val(0)*0.12*max(0,sin(2*PI*2*t)^8)'[pulse]",
  '[bass][pad1][pad2][pulse]amix=inputs=4:duration=longest:normalize=0,afade=t=in:st=0:d=0.6,afade=t=out:st=9.0:d=1.0,alimiter=limit=0.85,pan=stereo|c0=c0|c1=c0[out]',
].join(';');

execFileSync(
  ffmpegBin,
  [
    '-y',
    '-f',
    'lavfi',
    '-i',
    'anullsrc=r=48000:cl=stereo:d=10',
    '-filter_complex',
    filterGraph,
    '-map',
    '[out]',
    '-t',
    '10',
    '-c:a',
    'pcm_s16le',
    '-ar',
    '48000',
    '-ac',
    '2',
    outFile,
  ],
  { stdio: 'inherit' }
);

const probe = execFileSync(
  ffprobeBin,
  ['-v', 'error', '-show_entries', 'format=duration,size:stream=codec_name,sample_rate,channels', '-of', 'json', outFile],
  { encoding: 'utf8' }
);

console.log(`Generated ${outFile}`);
console.log(probe);
