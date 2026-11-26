// Statistik Indonesia — dataset terverifikasi (BPS & Dukcapil Kemendagri).
// Ditulis tangan dari research/data-2026.md. Semua angka dalam file ini
// adalah angka resmi yang terverifikasi; jangan ubah tanpa sumber baru.
'use strict';

const DATA = {
  meta: {
    title: 'Statistik Indonesia',
    subtitle: 'Potret angka resmi Indonesia — penduduk, ekonomi, kerja, kemiskinan, dan pembangunan manusia.',
    updated: '26 November 2026',
    country: 'Indonesia',
  },

  // Kartu indikator utama di hero.
  hero: [
    { label: 'Penduduk', value: '287,2 jt', note: 'pertengahan 2026 (BPS, proyeksi)', change: '+0,97% dari 2025' },
    { label: 'Ekonomi tumbuh', value: '5,11%', note: 'tahun 2025 (BPS)', change: 'dari 5,03% pada 2024' },
    { label: 'Inflasi', value: '2,92%', note: 'tahun 2025 (BPS)', change: 'dalam target 2,5% ±1%' },
    { label: 'IPM', value: '76,59', note: 'tahun 2026 (BPS)', change: 'kategori Tinggi · +0,69 poin' },
  ],

  // Tren penduduk, pertengahan tahun (juta jiwa) — BPS proyeksi.
  populationTrend: [
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 },
    { year: 2025, value: 284.44 },
    { year: 2026, value: 287.2 },
  ],
  populationNotes: [
    'SUPAS 2025 (BPS, 5 Mei 2026): 284,67 juta jiwa; laju pertumbuhan 1,08% per tahun.',
    '55,65% penduduk tinggal di Pulau Jawa (SUPAS 2025).',
    'Dukcapil (administrasi): 288,32 juta jiwa per 31 Des 2025; 290,13 juta jiwa per 30 Jun 2026.',
    'Usia produktif 15–64 tahun: 201,06 juta jiwa (69,30%) per DKB Semester I 2026.',
  ],
  islandShare: [
    { island: 'Jawa', share: 55.55 },
    { island: 'Sumatra', share: 21.88 },
    { island: 'Lainnya', share: 22.57 },
  ],
  islandNote: 'Jawa dan Sumatra dari Dukcapil DKB Semester II 2025; "Lainnya" adalah sisa (Kalimantan, Sulawesi, Bali-Nusa Tenggara, Maluku & Papua).',

  // Ekonomi 2021-2025 (BPS).
  growth: [
    { year: 2021, growth: 3.70, inflation: 1.87 },
    { year: 2022, growth: 5.31, inflation: 5.51 },
    { year: 2023, growth: 5.05, inflation: 2.61 },
    { year: 2024, growth: 5.03, inflation: 1.57 },
    { year: 2025, growth: 5.11, inflation: 2.92 },
  ],
  gdp: {
    nominalUsd: 'US$1.396,30 miliar',
    pppUsd: 'US$4,10 triliun',
    note: 'Produk Domestik Bruto tahun 2025 (BPS).',
  },
  quarters2025: [
    { q: 'Q1', growth: 4.87 },
    { q: 'Q2', growth: 5.12 },
    { q: 'Q3', growth: 5.04 },
    { q: 'Q4', growth: 5.39 },
  ],
  sectorsQ4: [
    { sector: 'Industri pengolahan', share: 19.20 },
    { sector: 'Perdagangan', share: 13.24 },
    { sector: 'Pertanian, kehutanan & perikanan', share: 11.56 },
    { sector: 'Konstruksi', share: 10.16 },
    { sector: 'Pertambangan & penggalian', share: 8.93 },
  ],

  // Ketenagakerjaan (BPS).
  unemployment: [
    { year: 2021, tpt: 6.49 },
    { year: 2022, tpt: 5.86 },
    { year: 2023, tpt: 5.32 },
    { year: 2024, tpt: 4.91 },
    { year: 2025, tpt: 4.85 },
  ],
  labour: [
    { label: 'TPT November 2025', value: '4,74%', note: 'turun dari 4,85% (Agustus 2025)' },
    { label: 'TPAK Agustus 2025', value: '70,59%', note: 'tingkat partisipasi angkatan kerja' },
    { label: 'Penduduk bekerja', value: '147,91 jt', note: 'November 2025' },
    { label: 'Penganggur', value: '7,35 jt', note: 'dari angkatan kerja 155,27 juta' },
  ],

  // Kemiskinan (BPS, BRS 5 Feb 2026).
  poverty: [
    { period: 'Sep 2024', rate: 8.57 },
    { period: 'Mar 2025', rate: 8.47 },
    { period: 'Sep 2025', rate: 8.25 },
  ],
  povertyDetail: [
    { label: 'Penduduk miskin', value: '23,36 jt', note: 'September 2025 (turun 0,49 jt dari Maret 2025)' },
    { label: 'Perkotaan', value: '6,60%', note: 'September 2025' },
    { label: 'Perdesaan', value: '10,72%', note: 'September 2025' },
    { label: 'Garis Kemiskinan', value: 'Rp641.443', note: 'per kapita per bulan, Sep 2025' },
    { label: 'Gini ratio', value: '0,363', note: 'dari 0,375 (Maret 2025)' },
    { label: 'P1 / P2', value: '1,290 / 0,303', note: 'indeks kedalaman / keparahan, Sep 2025' },
  ],
  povertyNote: 'Penurunan terjadi di semua wilayah. Konsentrasi penduduk miskin masih di Pulau Jawa: 12,32 juta orang (52,75% dari total nasional).',

  // Indeks Pembangunan Manusia (BPS).
  hdi: [
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.90 },
    { year: 2026, value: 76.59 },
  ],
  hdiComponents: [
    { label: 'Umur Harapan Hidup', value: '74,68 thn', note: '2025: 74,47 tahun' },
    { label: 'Harapan Lama Sekolah', value: '13,34 thn', note: '2025: 13,30 tahun' },
    { label: 'Rata-rata Lama Sekolah', value: '9,16 thn', note: '2025: 9,07 tahun' },
    { label: 'Pengeluaran riil/kapita', value: 'Rp13,37 jt', note: 'per tahun, disesuaikan (2025: Rp12,80 jt)' },
  ],
  hdiTop: [
    { province: 'DKI Jakarta', value: 85.88 },
    { province: 'DI Yogyakarta', value: 83.43 },
    { province: 'Kepulauan Riau', value: 81.12 },
    { province: 'Kalimantan Timur', value: 80.09 },
    { province: 'Bali', value: 80.03 },
  ],
  hdiBottom: { province: 'Papua Pegunungan', value: 55.25 },

  // Penduduk per provinsi 2025 (ribu jiwa) — BPS, "Statistik Indonesia
  // 2026", Tabel 3. Empat provinsi tidak tampil pada kutipan tabel yang
  // dirujuk (Kalimantan Barat, Kalimantan Tengah, Nusa Tenggara Barat,
  // Nusa Tenggara Timur) dan sengaja tidak dicantumkan di sini.
  provinces: [
    { name: 'Jawa Barat', pop: 50759.0, density: 1370 },
    { name: 'Jawa Timur', pop: 42089.3, density: 876 },
    { name: 'Jawa Tengah', pop: 38233.9, density: 1113 },
    { name: 'Sumatera Utara', pop: 15785.8, density: 218 },
    { name: 'Banten', pop: 12537.4, density: 1341 },
    { name: 'DKI Jakarta', pop: 10678.0, density: 16155 },
    { name: 'Sulawesi Selatan', pop: 9563.1, density: 211 },
    { name: 'Lampung', pop: 9522.9, density: 284 },
    { name: 'Sumatera Selatan', pop: 8928.5, density: 103 },
    { name: 'Riau', pop: 6811.2, density: 76 },
    { name: 'Sumatera Barat', pop: 5914.3, density: 140 },
    { name: 'Aceh', pop: 5626.0, density: 99 },
    { name: 'Bali', pop: 4461.3, density: 798 },
    { name: 'Kalimantan Selatan', pop: 4323.3, density: 116 },
    { name: 'Kalimantan Timur', pop: 4267.6, density: 34 },
    { name: 'DI Yogyakarta', pop: 3781.5, density: 1193 },
    { name: 'Jambi', pop: 3768.5, density: 77 },
    { name: 'Sulawesi Tengah', pop: 3156.1, density: 51 },
    { name: 'Sulawesi Tenggara', pop: 2836.7, density: 78 },
    { name: 'Sulawesi Utara', pop: 2721.4, density: 188 },
    { name: 'Kepulauan Riau', pop: 2213.5, density: 268 },
    { name: 'Bengkulu', pop: 2138.0, density: 106 },
    { name: 'Maluku', pop: 1970.6, density: 43 },
    { name: 'Kep. Bangka Belitung', pop: 1550.8, density: 93 },
    { name: 'Sulawesi Barat', pop: 1525.3, density: 92 },
    { name: 'Papua Tengah', pop: 1492.3, density: 24 },
    { name: 'Papua Pegunungan', pop: 1484.9, density: 29 },
    { name: 'Maluku Utara', pop: 1373.8, density: 42 },
    { name: 'Gorontalo', pop: 1242.2, density: 103 },
    { name: 'Papua', pop: 1073.6, density: 13 },
    { name: 'Kalimantan Utara', pop: 749.4, density: 11 },
    { name: 'Papua Barat Daya', pop: 636.4, density: 16 },
    { name: 'Papua Barat', pop: 587.6, density: 10 },
    { name: 'Papua Selatan', pop: 549.7, density: 5 },
  ],
  provincesNote: 'Penduduk per provinsi 2025 (BPS, Statistik Indonesia 2026). Total nasional 284.438,8 ribu jiwa mencakup 38 provinsi; empat provinsi tidak tampil pada kutipan tabel yang dirujuk dan tidak dicantumkan.',

  sources: [
    { text: 'BPS — Hasil Survei Penduduk Antar Sensus (SUPAS) 2025, BRS No. 51/05/Th. XXIX, 5 Mei 2026', url: 'https://www.bps.go.id' },
    { text: 'BPS — Pertumbuhan Ekonomi Indonesia Triwulan IV-2025 & Tahun 2025, 5 Februari 2026', url: 'https://www.bps.go.id' },
    { text: 'BPS — Profil Kemiskinan di Indonesia September 2025, BRS No. 19/02/Th. XXIX, 5 Februari 2026', url: 'https://www.bps.go.id' },
    { text: 'BPS — Indeks Pembangunan Manusia (IPM) Indonesia Tahun 2026, 5 November 2026', url: 'https://www.bps.go.id' },
    { text: 'BPS — Statistik Indonesia 2026 (penduduk per provinsi 2025)', url: 'https://www.bps.go.id' },
    { text: 'Ditjen Dukcapil Kemendagri — Data Kependudukan Bersih Semester I 2026 (Rakornas, 3 Agustus 2026)', url: 'https://dukcapil.kemendagri.go.id' },
  ],
};

// Data tersedia untuk app.js melalui window.STATISTIK.
if (typeof window !== 'undefined') window.STATISTIK = DATA;

