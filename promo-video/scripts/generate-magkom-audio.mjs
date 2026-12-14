import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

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

const ffmpegBin = findBinary('ffmpeg');
const ffprobeBin = findBinary('ffprobe');

const outDir = resolve('public', 'magkom', 'audio');
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'magkom-soundtrack-60s.wav');

// V2 synchronized beat timings:
// Institutional lockup chimes: 2.0s (Sleman), 2.6s (MI), 3.2s (Gram)
// MAGKOM main reveal impact: 5.0s
// Scene transitions: 8.0s, 14.3s, 20.7s, 27.3s, 33.8s, 41.5s, 48.2s, 54.0s
const logoChimes = [2.0, 2.6, 3.2]
  .map((t) => `exp(-18*pow(t-${t},2))`)
  .join('+');

const sceneBeats = [8.0, 14.3, 20.7, 27.3, 33.8, 41.5, 48.2, 54.0]
  .map((t) => `exp(-12*pow(t-${t},2))`)
  .join('+');

const filterGraph = [
  // Deep cinematic sub-bass foundation + 5.0s MAGKOM reveal impact
  "aevalsrc='0.22*sin(2*PI*73.42*t)*(0.65+0.35*min(1,t/2))*(0.8+0.2*sin(2*PI*t/10)) + 0.30*sin(2*PI*55.0*t)*exp(-4.5*pow(t-5.0,2)) + 0.14*sin(2*PI*110.0*t)*(0.65+0.35*cos(2*PI*t/8))':s=48000:d=60[sub]",
  // Warm atmospheric chord pad + soft opening riser (0s..5s)
  "aevalsrc='0.09*sin(2*PI*293.66*t) + 0.08*sin(2*PI*440.0*t) + 0.07*sin(2*PI*329.63*t)*sin(2*PI*0.125*t) + 0.10*sin(2*PI*(220+220*min(1,t/5))*t)*exp(-0.7*pow(t-4.8,2))*lt(t,5.4)':s=48000:d=60[pad]",
  // Modern electronic rhythmic arpeggio pulse kicking in cleanly after 5.0s MAGKOM reveal
  "aevalsrc='0.12*sin(2*PI*587.33*t)*pow(max(0,sin(2*PI*2*t)),6)*min(1,max(0,(t-4.8)/0.8))*(1-0.7*gt(t,54.2))':s=48000:d=60[arp]",
  // Institutional logo accents + scene transition chimes
  `aevalsrc='0.15*sin(2*PI*1046.5*t)*(${logoChimes}) + 0.18*sin(2*PI*880*t)*(${sceneBeats}) + 0.12*sin(2*PI*1318.5*t)*(${sceneBeats})':s=48000:d=60[chimes]`,
  // Soft filtered air texture
  'anoisesrc=color=pink:sample_rate=48000:duration=60,lowpass=f=680,volume=0.055[air]',
  '[sub][pad][arp][chimes][air]amix=inputs=5:duration=longest:normalize=0,afade=t=in:st=0:d=0.5,afade=t=out:st=58.2:d=1.8,alimiter=limit=0.88,pan=stereo|c0=c0|c1=c0[out]',
].join(';');

execFileSync(
  ffmpegBin,
  [
    '-y',
    '-filter_complex',
    filterGraph,
    '-map',
    '[out]',
    '-t',
    '60',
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
