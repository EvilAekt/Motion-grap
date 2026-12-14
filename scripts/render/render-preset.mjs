import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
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

const PRESETS = {
  h264: { ext: 'mp4', args: ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart'] },
  h265: { ext: 'mp4', args: ['-c:v', 'libx265', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', '-tag:v', 'hvc1', '-c:a', 'aac', '-b:a', '192k'] },
  webm: { ext: 'webm', args: ['-c:v', 'libvpx-vp9', '-crf', '28', '-b:v', '0', '-row-mt', '1', '-c:a', 'libopus', '-b:a', '160k'] },
  mov: { ext: 'mov', args: ['-c:v', 'prores_ks', '-profile:v', '3', '-pix_fmt', 'yuv422p10le', '-c:a', 'pcm_s16le'] },
  wav: { ext: 'wav', args: ['-vn', '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '2'] },
  mp3: { ext: 'mp3', args: ['-vn', '-c:a', 'libmp3lame', '-b:a', '320k'] },
  aac: { ext: 'm4a', args: ['-vn', '-c:a', 'aac', '-b:a', '256k'] },
};

const [, , compositionId, presetName = 'h264', customOut] = process.argv;

if (!compositionId || !PRESETS[presetName]) {
  console.error('Usage: node scripts/render/render-preset.mjs <CompositionId> <h264|h265|webm|mov|wav|mp3|aac> [outputPath]');
  process.exit(1);
}

const preset = PRESETS[presetName];
const outPath = resolve(customOut ?? `out/${compositionId.toLowerCase()}.${preset.ext}`);
mkdirSync(dirname(outPath), { recursive: true });

const tempMaster = resolve('out', `${compositionId.toLowerCase()}.master.mp4`);
const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const ffmpegBin = findBinary('ffmpeg');

console.log(`Rendering ${compositionId} master via Remotion...`);
execFileSync(
  npxBin,
  ['remotion', 'render', 'src/index.ts', compositionId, tempMaster],
  { stdio: 'inherit', shell: process.platform === 'win32' }
);

console.log(`Encoding preset "${presetName}" -> ${outPath}`);
execFileSync(
  ffmpegBin,
  ['-y', '-i', tempMaster, ...preset.args, outPath],
  { stdio: 'inherit' }
);

if (!['wav', 'mp3', 'aac'].includes(presetName)) {
  const thumbPath = outPath.replace(/\.[^.]+$/, '.thumb.png');
  execFileSync(
    ffmpegBin,
    ['-y', '-ss', '00:00:02.5', '-i', outPath, '-frames:v', '1', thumbPath],
    { stdio: 'inherit' }
  );
  console.log(`Thumbnail generated: ${thumbPath}`);
}

console.log(`Preset render complete: ${outPath}`);
