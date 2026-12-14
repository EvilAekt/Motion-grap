/**
 * Exact design tokens and copy matching `EvilAekt/MAGKOM` main branch:
 * - resources/css/pages/public/landing.css
 * - resources/css/pages/public/landing-faq.css
 * - resources/views/public/landing.blade.php & blocks/*
 * - app/Services/LandingPage/BlockRegistry.php & database/seeders/BidangSeeder.php
 */

export const LANDING_TOKENS = {
  navy: '#1B3860',
  navyDark: '#122846',
  ctaBlue: '#003566',
  accent: '#4F46E5',
  gold: '#F59E0B',
  goldBright: '#FBBF24',
  goldBorder: '#FFC300',
  success: '#16A34A',
  successBg: 'rgba(22, 163, 74, 0.12)',
  warning: '#D97706',
  warningBg: 'rgba(217, 119, 6, 0.14)',
  mutedBg: '#F1F5F9',
  mutedText: '#64748B',
  foreground: '#0F172A',
  textBody: '#334155',
  textSubtle: '#475569',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  surfaceLight: '#F8FAFC',
  white: '#FFFFFF',
  step1: '#E11D48',
  step2: '#6366F1',
  step3: '#0284C7',
  step4: '#EAB308',
  road: '#334155',
  skyAccent: '#38BDF8',
} as const;

export const LANDING_HEADER_DATA = {
  brandName: 'MAGKOM',
  brandSub: 'Portal Magang · Diskominfo Sleman',
  navLinks: ['Beranda', 'Penempatan', 'Tahapan', 'FAQ'] as const,
  loginLabel: 'Login',
  registerLabel: 'Daftar',
} as const;

export const LANDING_HERO_DATA = {
  kicker: 'KABUPATEN SLEMAN',
  titleLine1: 'Program Magang',
  titleLine2: 'Kominfo Sleman',
  year: '2026',
  periodInfo: 'Pendaftaran 1–15 Okt 2026 · mulai 2 Nov 2026',
  ctaText: 'Daftar Sekarang',
  persyaratanLead: 'Persyaratan',
  persyaratanAccent: 'Umum',
  persyaratanItems: [
    'Siswa SMK aktif atau mahasiswa aktif D3/D4/S1 dengan jurusan yang relevan',
    'Bersedia magang secara luring (WFO) di kantor Diskominfo Sleman',
    'Mengikuti jadwal dan durasi magang yang telah ditentukan',
  ] as const,
  dokumenLead: 'Dokumen',
  dokumenAccent: 'Pendaftaran',
  dokumenItems: [
    'Surat Pengantar Sekolah / Perguruan Tinggi',
    'Curriculum Vitae (CV)',
    'Transkrip / Rapor Nilai Terakhir',
    'Pas Foto',
  ] as const,
} as const;

export interface LandingBidangCardData {
  readonly id: string;
  readonly namaBidang: string;
  readonly status: 'Tersedia' | 'Penuh';
  readonly sisa: number;
  readonly total: number;
  readonly percent: number;
  readonly deskripsi: string;
  readonly jurusanList: readonly string[];
  readonly ctaLabel: string;
  readonly disabled: boolean;
}

export const LANDING_KUOTA_DATA = {
  heading: 'Pilih Penempatan & Ketersediaan Kuota Magang',
  subheading:
    'Pilih jenjang pendidikan, tentukan bulan mulai, lalu pilih bidang penempatan dan jurusanmu untuk langsung mengamankan kuota pendaftaran.',
  q1: {
    num: '1',
    label: 'Kamu siapa?',
    options: [
      { id: 'smk', label: 'Siswa SMK', active: true },
      { id: 'mahasiswa', label: 'Mahasiswa (D3/S1)', active: false },
    ],
  },
  q2: {
    num: '2',
    label: 'Mau mulai kapan?',
    options: [
      { id: 'jan-2027', label: 'Januari 2027', active: true },
      { id: 'mar-2027', label: 'Maret 2027', active: false },
    ],
  },
  q3: {
    num: '3',
    label: 'Magang sama siapa?',
    options: [
      { id: 'individu', label: 'Individu (1 Orang)', active: true },
      { id: 'tim', label: 'Tim', active: false },
    ],
  },
  totalSeatsAvailable: 10,
  totalSeatsCapacity: 10,
  cards: [
    {
      id: 'egov',
      namaBidang: 'Aplikasi Informatika & E-Government (EGOV)',
      status: 'Tersedia',
      sisa: 5,
      total: 5,
      percent: 100,
      deskripsi:
        'Pengembangan ekosistem digital, integrasi aplikasi SPBE, tata kelola data, dan layanan sistem pemerintahan berbasis elektronik.',
      jurusanList: [
        'Administrasi Perkantoran',
        'Desain Grafis / DKV',
        'Rekayasa Perangkat Lunak (RPL)',
        'Teknik Komputer dan Jaringan (TKJ)',
      ],
      ctaLabel: 'Daftar Sekarang →',
      disabled: false,
    },
    {
      id: 'iti',
      namaBidang: 'Infrastruktur Teknologi Informasi (ITI)',
      status: 'Penuh',
      sisa: 0,
      total: 0,
      percent: 0,
      deskripsi:
        'Pengelolaan jaringan intra pemerintah daerah, infrastruktur data center, server cloud, keamanan informasi siber, dan CSIRT Sleman.',
      jurusanList: ['Teknik Komputer dan Jaringan (TKJ)'],
      ctaLabel: 'Kuota Penuh',
      disabled: true,
    },
    {
      id: 'sekretariat',
      namaBidang: 'Sekretariat Dinas',
      status: 'Tersedia',
      sisa: 5,
      total: 5,
      percent: 100,
      deskripsi:
        'Pelayanan administrasi umum perkantoran, persuratan, tata kearsipan, manajemen rekod, kepegawaian, dan perbendaharaan dinas.',
      jurusanList: ['Administrasi Perkantoran'],
      ctaLabel: 'Daftar Sekarang →',
      disabled: false,
    },
  ] satisfies readonly LandingBidangCardData[],
  legends: [
    { label: 'Masih banyak', color: LANDING_TOKENS.success },
    { label: 'Tinggal sedikit', color: LANDING_TOKENS.warning },
    { label: 'Penuh', color: LANDING_TOKENS.mutedText },
  ] as const,
} as const;

export interface LandingTahapanStepData {
  readonly step: string;
  readonly title: string;
  readonly desc: string;
  readonly color: string;
  readonly checkpointY: number;
}

export const LANDING_TAHAPAN_DATA = {
  headingPrefix: 'Bingung cara mendaftarnya?, berikut adalah ',
  headingBold: 'Tahapan Pendaftaran Magang',
  summaryParagraphs: [
    {
      lead: 'Pertama',
      rest: 'calon peserta membuat akun, mengisi data pribadi, dan menunggu verifikasi akun oleh admin.',
    },
    {
      lead: 'Kedua',
      rest: 'calon peserta memilih bidang dan mengunggah berkas, lalu admin melakukan verifikasi dan seleksi. Hasilnya diumumkan di portal MAGKOM.',
    },
    {
      lead: 'Ketiga',
      rest: 'peserta melaksanakan magang, mengerjakan tugas, dan mengisi logbook sesuai durasi yang ditentukan.',
    },
    {
      lead: 'Keempat',
      rest: 'setelah magang selesai, peserta menyelesaikan program magang, mengunggah laporan akhir, dan dinyatakan lulus secara resmi.',
    },
  ] as const,
  pdfButtonText: 'Unduh Panduan PDF',
  steps: [
    {
      step: '01',
      title: 'BUAT AKUN & PROFIL',
      desc: 'Daftar akun peserta dengan email aktif, lengkapi identitas diri dan asal institusi pendidikan.',
      color: LANDING_TOKENS.step1,
      checkpointY: 105,
    },
    {
      step: '02',
      title: 'PILIH BIDANG & BERKAS',
      desc: 'Pilih bidang peminatan sesuai jurusan dan unggah seluruh dokumen persyaratan yang diminta.',
      color: LANDING_TOKENS.step2,
      checkpointY: 315,
    },
    {
      step: '03',
      title: 'PELAKSANAAN & LOGBOOK',
      desc: 'Jalani kegiatan magang secara luring, kerjakan tugas dari pembimbing, dan catat logbook harian.',
      color: LANDING_TOKENS.step3,
      checkpointY: 525,
    },
    {
      step: '04',
      title: 'SELESAI MAGANG',
      desc: 'Penyelesaian program magang, pengumpulan laporan akhir, dan pelepasan resmi peserta oleh dinas.',
      color: LANDING_TOKENS.step4,
      checkpointY: 735,
    },
  ] satisfies readonly LandingTahapanStepData[],
} as const;

export const LANDING_FAQ_DATA = {
  headingBold: 'Bingung?',
  headingRest: 'Berikut Beberapa Pertanyaan Yang Sering Ditanyakan',
  categories: [
    'Syarat dan Tata Cara Mendaftar',
    'Akun',
    'Kuis',
    'Benefit Magang',
    'Kewajiban Peserta Magang',
  ] as const,
} as const;

export const LANDING_FOOTER_DATA = {
  brandName: 'MAGKOM',
  brandSub: 'Portal Magang · Diskominfo Sleman',
  alamat:
    'Jl Parasamya (Komplek Kantor Bupati Sleman) Beran, Tridadi, Sleman, Yogyakarta 55511',
  telepon: '(0274) 868405',
  email: 'kominfo@slemankab.go.id',
  tautanTerkait: [
    'Kebijakan Privasi',
    'Situs Kominfo Sleman',
    'Sleman Digital',
  ] as const,
  mediaSosial: ['kominfo_sleman', 'diskominfosleman'] as const,
  akun: ['Masuk Peserta', 'Masuk Pembimbing', 'Masuk Admin'] as const,
  copyright:
    '© 2026 Dinas Komunikasi dan Informatika Kabupaten Sleman. Seluruh hak cipta dilindungi.',
} as const;
