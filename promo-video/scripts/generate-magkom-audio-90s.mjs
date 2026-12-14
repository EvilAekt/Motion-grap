import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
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

const ffprobeBin = findBinary('ffprobe');

const SAMPLE_RATE = 48000;
const DURATION_SEC = 90;
const CHANNELS = 2;
const NUM_SAMPLES = SAMPLE_RATE * DURATION_SEC;

const outDir = resolve('public', 'magkom', 'audio');
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'magkom-soundtrack-90s.wav');

// Deterministic PRNG for clean filtered noise whooshes & atmospheric air
let rngState = 0x5f3759df;
function nextWhite() {
  rngState = (rngState * 1664525 + 1013904223) >>> 0;
  return (rngState / 0xffffffff) * 2 - 1;
}

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

// Exact scene transition timestamps (seconds) aligned with MAGKOM_90S_SCENE_FRAMES:
// S01->02(9.0), S02->03(15.4), S03->04(21.4), S04->05(27.9), S05->06(35.1), S06->07(41.6),
// S07->08(47.6), S08->09(53.6), S09->10(60.0), S10->11(66.0), S11->12(72.0), S12->13(77.0), S13->14(84.0)
const TRANSITION_TIMES = [9.0, 15.4, 21.4, 27.9, 35.1, 41.6, 47.6, 53.6, 60.0, 66.0, 72.0, 77.0, 84.0];

// Cinematic low-frequency impacts (logos, MAGKOM reveal, Bento Wall dolly, solution ignition, climax, closing)
const IMPACT_TIMES = [1.5, 2.9, 4.7, 15.6, 77.1, 84.8];

// UI click & confirmation chimes synced to interactive beats
const UI_CLICK_TIMES = [0.6, 1.0, 1.4, 29.9, 31.3, 33.0, 38.9, 51.3, 70.1];
const CONFIRM_CHIME_TIMES = [31.4, 33.1, 39.0, 51.4, 70.2, 85.2];

// Light sweep shimmer accents
const SWEEP_TIMES = [5.6, 20.3, 64.9, 84.3];

// 4-act chord progression (D minor -> Bb major -> F major -> C major / A minor)
const CHORDS = [
  { root: 73.42, tones: [146.83, 220.0, 293.66, 349.23] }, // Dm7
  { root: 58.27, tones: [116.54, 174.61, 233.08, 293.66] }, // Bbmaj7
  { root: 87.31, tones: [174.61, 220.0, 261.63, 329.63] }, // Fmaj7
  { root: 65.41, tones: [130.81, 196.0, 246.94, 329.63] }, // Cmaj7
];

const ARP_NOTES_DM = [293.66, 349.23, 440.0, 523.25, 587.33, 440.0, 349.23, 329.63];

const pcmData = Buffer.alloc(NUM_SAMPLES * CHANNELS * 2);

let airLp = 0;
let whooshLp = 0;
let whooshHpPrev = 0;

for (let i = 0; i < NUM_SAMPLES; i++) {
  const t = i / SAMPLE_RATE;

  // Act energy envelope across 90s:
  // Act 1 (0..14s): Atmospheric opening -> builds into Act 2
  // Act 2 (14..47s): Steady tech-pulse groove
  // Act 3 (47..77s): Momentum build
  // Act 4 (77..84s): Climax peak -> (84..90s): Graceful resolving outro
  const actIntro = smoothstep(0.0, 5.5, t);
  const actMomentum = smoothstep(46.0, 56.0, t);
  const actClimax = smoothstep(75.5, 78.5, t) * (1 - 0.55 * smoothstep(83.8, 86.5, t));
  const outroDuck = 1 - 0.72 * smoothstep(84.0, 88.5, t);

  // Chord index changes every 3.5 seconds cleanly
  const chordIdx = Math.floor(t / 3.5) % CHORDS.length;
  const chord = CHORDS[chordIdx];

  // 1. Sub-bass foundation + subtle rhythmic sidechain pulse
  const beatPhase = (t * 2.0) % 1; // 120 BPM quarter pulse
  const sidechain = 0.72 + 0.28 * smoothstep(0.0, 0.35, beatPhase);
  const sub =
    (0.2 * Math.sin(2 * Math.PI * chord.root * t) +
      0.09 * Math.sin(2 * Math.PI * (chord.root * 2) * t)) *
    (0.45 + 0.55 * actIntro) *
    sidechain *
    outroDuck;

  // 2. Warm atmospheric harmonic pad
  let pad = 0;
  for (let c = 0; c < chord.tones.length; c++) {
    const detune = 1 + (c - 1.5) * 0.0012;
    pad += Math.sin(2 * Math.PI * chord.tones[c] * detune * t);
  }
  pad *= (0.048 + 0.025 * actClimax) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 0.1 * t));

  // 3. Electronic rhythmic arpeggio (kicks in cleanly after brand reveal at 3.2s)
  const arpGate = smoothstep(2.8, 4.5, t) * outroDuck;
  const sixteenthIdx = Math.floor(t * 4);
  const sixteenthFrac = (t * 4) % 1;
  const arpEnv = Math.exp(-9.5 * sixteenthFrac) * smoothstep(0.0, 0.04, sixteenthFrac);
  const arpFreq = ARP_NOTES_DM[sixteenthIdx % ARP_NOTES_DM.length] * (1 + 0.5 * Math.floor(actClimax));
  const arp =
    0.09 *
    (0.65 + 0.35 * actMomentum) *
    arpGate *
    arpEnv *
    (Math.sin(2 * Math.PI * arpFreq * t) + 0.25 * Math.sin(2 * Math.PI * arpFreq * 2 * t));

  // 4. Transition whooshes (filtered pink/white noise sweep)
  const white = nextWhite();
  airLp = airLp * 0.94 + white * 0.06;
  const hpNoise = white - whooshHpPrev;
  whooshHpPrev = white * 0.85 + whooshHpPrev * 0.15;
  whooshLp = whooshLp * 0.82 + hpNoise * 0.18;

  let whooshEnv = 0;
  for (let k = 0; k < TRANSITION_TIMES.length; k++) {
    const dt = t - TRANSITION_TIMES[k];
    if (Math.abs(dt) < 0.45) {
      whooshEnv += Math.exp(-26 * dt * dt);
    }
  }
  const whoosh = whooshLp * whooshEnv * 0.38;

  // 5. Cinematic low-frequency impacts
  let impact = 0;
  for (let k = 0; k < IMPACT_TIMES.length; k++) {
    const dt = t - IMPACT_TIMES[k];
    if (dt >= 0 && dt < 1.1) {
      const freqDrop = 95 * Math.exp(-5.5 * dt) + 38;
      impact += Math.sin(2 * Math.PI * freqDrop * dt) * Math.exp(-4.2 * dt) * 0.28;
    }
  }

  // 6. UI click pops & confirmation chimes
  let uiSfx = 0;
  for (let k = 0; k < UI_CLICK_TIMES.length; k++) {
    const dt = t - UI_CLICK_TIMES[k];
    if (dt >= 0 && dt < 0.08) {
      uiSfx += Math.sin(2 * Math.PI * (1450 - dt * 6500) * dt) * Math.exp(-75 * dt) * 0.14;
    }
  }
  for (let k = 0; k < CONFIRM_CHIME_TIMES.length; k++) {
    const dt = t - CONFIRM_CHIME_TIMES[k];
    if (dt >= 0 && dt < 0.65) {
      uiSfx +=
        (0.55 * Math.sin(2 * Math.PI * 880 * dt) +
          0.45 * Math.sin(2 * Math.PI * 1318.5 * dt)) *
        Math.exp(-8.5 * dt) *
        0.13;
    }
  }

  // 7. Light sweep shimmers
  let shimmer = 0;
  for (let k = 0; k < SWEEP_TIMES.length; k++) {
    const dt = t - SWEEP_TIMES[k];
    if (Math.abs(dt) < 0.5) {
      const env = Math.exp(-14 * dt * dt);
      shimmer +=
        (Math.sin(2 * Math.PI * 1760 * t) + 0.5 * Math.sin(2 * Math.PI * 2349.3 * t)) *
        env *
        0.045;
    }
  }

  // Master fade-in (0.5s) and graceful fade-out (87.0s -> 90.0s)
  const masterFadeIn = smoothstep(0.0, 0.5, t);
  const masterFadeOut = 1 - smoothstep(87.0, 90.0, t);
  const masterEnv = masterFadeIn * masterFadeOut;

  // Subtle stereo width on pad + shimmer
  const stereoOffset = 0.04 * Math.sin(2 * Math.PI * 0.35 * t);
  const monoCore = sub + impact + whoosh + uiSfx + airLp * 0.12 * outroDuck;
  const rawL = (monoCore + pad * (1 + stereoOffset) + arp * 0.96 + shimmer) * masterEnv;
  const rawR = (monoCore + pad * (1 - stereoOffset) + arp * 1.04 - shimmer * 0.4) * masterEnv;

  // Soft-knee saturation limiter
  const limL = Math.tanh(rawL * 1.1) * 0.88;
  const limR = Math.tanh(rawR * 1.1) * 0.88;

  const sL = Math.round(clamp(limL, -1, 1) * 32767);
  const sR = Math.round(clamp(limR, -1, 1) * 32767);

  const offset = i * 4;
  pcmData.writeInt16LE(sL, offset);
  pcmData.writeInt16LE(sR, offset + 2);
}

// Write 44-byte RIFF/WAVE header + PCM data
const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + pcmData.length, 4);
header.write('WAVE', 8);
header.write('fmt ', 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20); // PCM
header.writeUInt16LE(CHANNELS, 22);
header.writeUInt32LE(SAMPLE_RATE, 24);
header.writeUInt32LE(SAMPLE_RATE * CHANNELS * 2, 28);
header.writeUInt16LE(CHANNELS * 2, 32);
header.writeUInt16LE(16, 34);
header.write('data', 36);
header.writeUInt32LE(pcmData.length, 40);

writeFileSync(outFile, Buffer.concat([header, pcmData]));

const probe = execFileSync(
  ffprobeBin,
  ['-v', 'error', '-show_entries', 'format=duration,size:stream=codec_name,sample_rate,channels', '-of', 'json', outFile],
  { encoding: 'utf8' }
);

console.log(`Generated ${outFile}`);
console.log(probe);
