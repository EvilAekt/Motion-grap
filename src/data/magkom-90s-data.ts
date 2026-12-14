/**
 * Centralized timing map, frame math, and authentic MAGKOM data tokens
 * extracted strictly from verified MAGKOM screenshots (01–12).
 */

export const MAGKOM_90S_FPS = 30;
export const MAGKOM_90S_DURATION = 2700; // 90.00s @ 30fps
export const MAGKOM_90S_TRANSITION_FRAMES = 12;
export const MAGKOM_90S_TRANSITION_COUNT = 13;

/**
 * Exact bruto durations for the 14 scenes in TransitionSeries.
 * Sum = 2856 frames.
 * 13 overlapping transitions * 12f = 156 overlap frames.
 * Net output duration = 2856 - 156 = 2700 frames (exact 90.00s).
 */
export const MAGKOM_90S_SCENE_FRAMES = {
  s01: 282, // 00:00.0–00:09.0 (net 270, start 0)
  s02: 204, // 00:09.0–00:15.4 (net 192, start 270)
  s03: 192, // 00:15.4–00:21.4 (net 180, start 462)
  s04: 207, // 00:21.4–00:27.9 (net 195, start 642)
  s05: 228, // 00:27.9–00:35.1 (net 216, start 837)
  s06: 207, // 00:35.1–00:41.6 (net 195, start 1053)
  s07: 192, // 00:41.6–00:47.6 (net 180, start 1248)
  s08: 192, // 00:47.6–00:53.6 (net 180, start 1428)
  s09: 204, // 00:53.6–01:00.0 (net 192, start 1608)
  s10: 192, // 01:00.0–01:06.0 (net 180, start 1800)
  s11: 192, // 01:06.0–01:12.0 (net 180, start 1980)
  s12: 162, // 01:12.0–01:17.0 (net 150, start 2160)
  s13: 222, // 01:17.0–01:24.0 (net 210, start 2310)
  s14: 180, // 01:24.0–01:30.0 (net 180, start 2520)
} as const;

const brutoTotal = Object.values(MAGKOM_90S_SCENE_FRAMES).reduce((acc, v) => acc + v, 0);
const netTotal = brutoTotal - MAGKOM_90S_TRANSITION_COUNT * MAGKOM_90S_TRANSITION_FRAMES;
if (netTotal !== MAGKOM_90S_DURATION) {
  throw new Error(
    `MAGKOM 90s frame math mismatch: bruto(${brutoTotal}) - overlap(${MAGKOM_90S_TRANSITION_COUNT * MAGKOM_90S_TRANSITION_FRAMES}) = ${netTotal}, expected ${MAGKOM_90S_DURATION}`
  );
}

export const MAGKOM_PROBLEM_CARDS = [
  {
    id: 'surat',
    tag: '01 • MANUAL',
    title: 'Surat Permohonan Fisik',
    detail: 'Pengajuan antar-instansi masih tercecer & sulit dilacak statusnya',
  },
  {
    id: 'absensi',
    tag: '02 • TERPISAH',
    title: 'Absensi Kertas',
    detail: 'Rekap kehadiran harian & jurnal mingguan belum terdokumentasi rapi',
  },
  {
    id: 'spreadsheet',
    tag: '03 • SILO DATA',
    title: 'Spreadsheet Berulang',
    detail: 'Pendataan kuota & berkas peserta diulang di banyak file terpisah',
  },
  {
    id: 'pembimbing',
    tag: '04 • LAMBAT',
    title: 'Pembimbing Belum Terdata',
    detail: 'Penetapan bidang teknis & rasio pembimbing lapangan tidak sinkron',
  },
] as const;

export const MAGKOM_SOLUTION_NODES = [
  { label: 'Portal Kuota', angleOffsetDeg: -135, code: 'PUBLIK' },
  { label: 'Seleksi Live', angleOffsetDeg: -18, code: 'ADMIN' },
  { label: 'Logbook Digital', angleOffsetDeg: 108, code: 'PESERTA' },
] as const;

export const MAGKOM_LOGIN_DEMO = {
  heading: 'Selamat datang',
  subtitle: 'Masukan akun magang Anda untuk masuk ke portal Kominfo.',
  email: 'tim.smart@ugm.ac.id',
  passwordDots: '••••••••••••',
  captchaCode: '4D8L',
  captchaSpaced: '4 D 8 L',
} as const;

export const MAGKOM_REGISTRATION_DOCS = [
  { name: 'Surat Pengantar', status: 'PDF • Terunggah' },
  { name: 'Curriculum Vitae (CV)', status: 'PDF • Terunggah' },
  { name: 'Transkrip / Rapor Nilai', status: 'PDF • Terunggah' },
  { name: 'Pas Foto', status: 'JPG • Terunggah' },
] as const;

export const MAGKOM_ADMIN_VERIF_METRICS = {
  totalPengajuan: 10,
  individu: 4,
  tim: 6,
  menunggu: 1,
  diterima: 9,
  tertahan: 0,
  slaTargetText: 'Target ≤ 5 Hari Kerja',
} as const;

export const MAGKOM_PLACEMENT_METRICS = {
  total: 10,
  aktif: 6,
  selesai: 4,
  menungguTahap1: 3,
  sampleTeam: 'Tim Inovasi Smart Sleman',
  sampleLeader: 'Dimas Pratama',
  sampleDivision: 'Bidang Aplikasi Informatika (Aptika)',
  sampleMentor: 'Budi Santoso, S.Kom',
  ratioCap: 'Maks. 20 peserta/pembimbing',
} as const;

export const MAGKOM_TASK_DATA = {
  mentorName: 'Budi Santoso, S.Kom',
  division: 'Bidang Aplikasi Informatika (Aptika)',
  menteeActive: 6,
  menteeCap: 20,
  totalTasks: 20,
  assignedTasks: 7,
  completedTasks: 8,
  needsEval: 3,
  featuredTeam: 'Tim Arsitektur SPBE Sleman',
  featuredStudent: 'Rendra Wijaya',
} as const;

export const MAGKOM_LOGBOOK_DATA = {
  participant: 'Rendra Wijaya',
  mentor: 'Budi Santoso, S.Kom',
  period: '23 Nov 2026 s/d 21 Feb 2027',
  currentWeek: 'Minggu ke-3',
  totalWeeks: 13,
  filledWeeks: 2,
  progressPct: 15,
  week1Note: 'Pengujian fitur dan penyusunan dokumentasi progres harian.',
  weeklyTrend: [
    { label: 'M1', value: 100 },
    { label: 'M2', value: 100 },
    { label: 'M3', value: 65 },
  ],
} as const;

export const MAGKOM_COMPLETION_DATA = {
  participant: 'Farel Ramadhan',
  institution: 'Universitas Islam Indonesia',
  unit: 'Aplikasi Informatika & E-Government (EGOV)',
  mentor: 'Budi Santoso, S.Kom',
  statusBadge: 'PROGRAM MAGANG TUNTAS (SELESAI)',
  issuedAt: '08 Desember 2026, 12:23 WIB',
  docTitle: 'Surat Keterangan Selesai Magang',
  ctaLabel: 'Unduh Surat Keterangan Selesai (PDF)',
} as const;

export const MAGKOM_OVERVIEW_DATA = {
  activeMonth: 'Desember 2026 (Aktif)',
  pendingFiles: 1,
  filledQuota: 0,
  totalQuota: 68,
  activeParticipants: 6,
  avgVerificationDays: 5.3,
  quotaAllocation: [
    { label: 'TKJ', value: 4, highlight: true },
    { label: 'Desain', value: 4, highlight: false },
    { label: 'Adm', value: 4, highlight: false },
    { label: 'RPL', value: 4, highlight: true },
    { label: 'Infor', value: 4, highlight: true },
    { label: 'Statis', value: 4, highlight: false },
  ],
} as const;

export const MAGKOM_ECOSYSTEM_SCREENS = [
  {
    src: 'magkom/screens/01-public-portal.png',
    label: 'Portal Publik',
    role: 'Publik & Kuota',
    baseAngleDeg: -68,
    delay: 12,
  },
  {
    src: 'magkom/screens/03-register.png',
    label: 'Pendaftaran',
    role: 'Registrasi Terpadu',
    baseAngleDeg: -34,
    delay: 8,
  },
  {
    src: 'magkom/screens/04-admin-dashboard.png',
    label: 'Dashboard Admin',
    role: 'Kendali Operasional',
    baseAngleDeg: 0,
    delay: 4,
  },
  {
    src: 'magkom/screens/07-pembimbing-dashboard.png',
    label: 'Dashboard Pembimbing',
    role: 'Penugasan & Evaluasi',
    baseAngleDeg: 34,
    delay: 8,
  },
  {
    src: 'magkom/screens/09-peserta-logbook.png',
    label: 'Logbook Peserta',
    role: 'Jurnal Mingguan',
    baseAngleDeg: 68,
    delay: 12,
  },
] as const;
