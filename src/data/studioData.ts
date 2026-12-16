export type ProjectCategory = 'Semua' | 'Profil Usaha' | 'Toko Daring' | 'Aplikasi Web';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  metric: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  outcome: string;
  spanWide?: boolean;
}

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '12+',
    label: 'Tahun Berkarya',
    detail: 'Menangani klien lokal sejak 2014',
  },
  {
    value: '48',
    label: 'Proyek Selesai',
    detail: 'Dari usaha rintisan hingga korporasi',
  },
  {
    value: '0.8 dtk',
    label: 'Rata-rata Muat',
    detail: 'Diukur pada koneksi seluler 4G',
  },
  {
    value: '14 Hari',
    label: 'Estimasi Rilis',
    detail: 'Untuk situs profil usaha standar',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Desain Antarmuka & Identitas Web',
    description:
      'Kami menyusun struktur halaman yang jelas agar pengunjung langsung memahami layanan Anda dalam hitungan detik tanpa kebingungan navigasi.',
    outcome: 'Tata letak responsif untuk desktop dan ponsel dengan standar keterbacaan tinggi.',
    spanWide: true,
  },
  {
    number: '02.',
    title: 'Pengembangan Web Modern',
    description:
      'Kode bersih, ringan, dan terstruktur menggunakan arsitektur modern yang mudah dirawat serta cepat diakses dari jaringan apa pun.',
    outcome: 'Skor performa tinggi tanpa skrip pihak ketiga yang memberatkan.',
  },
  {
    number: '03.',
    title: 'Toko Daring & Katalog Produk',
    description:
      'Etalase digital dengan pencarian instan, filter kategori, dan alur pemesanan ringkas yang langsung terhubung ke saluran penjualan Anda.',
    outcome: 'Pengurangan langkah pemesanan dari 6 halaman menjadi 2 langkah inti.',
  },
  {
    number: '04.',
    title: 'Optimasi Kecepatan & Pemeliharaan',
    description:
      'Audit berkala untuk menjaga waktu muat di bawah satu detik, pembaruan keamanan, serta penyempurnaan konten sesuai perkembangan bisnis.',
    outcome: 'Pemantauan waktu aktif rutin dan dukungan teknis langsung.',
    spanWide: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kopi-origin',
    title: 'Etalase & Pemesanan Kopi Origin',
    client: 'Origin Coffee Roastery',
    category: 'Toko Daring',
    year: '2026',
    metric: '3.2x Konversi Pemesanan dalam 4 Bulan',
    summary:
      'Merancang ulang halaman produk dan alur langganan biji kopi sangrai agar pelanggan dapat memilih profil seduh dan berat kemasan dalam satu layar.',
    challenge:
      'Pelanggan sebelumnya sering berhenti di halaman keranjang karena pilihan gramasi dan jadwal pengiriman tersebar di banyak langkah.',
    solution:
      'Kami menyederhanakan katalog menjadi kartu produk ringkas dengan pemilih ukuran langsung serta ringkasan pengiriman yang transparan.',
    deliverables: ['Riset Alur Belanja', 'Desain Katalog Produk', 'Pengembangan Front-end'],
    imageUrl: '/src/assets/images/karya_kopi_senja_1797407404400.jpg',
    imageAlt: 'Tampilan situs toko daring kopi pada layar laptop di atas meja batu pucat',
  },
  {
    id: 'linea-arsitektur',
    title: 'Arsip Portofolio Studio Arsitektur',
    client: 'Linea Arsitektur Jakarta',
    category: 'Profil Usaha',
    year: '2025',
    metric: '+65% Pertanyaan Proyek Baru dalam 3 Bulan',
    summary:
      'Situs portofolio bergaya editorial yang menampilkan denah teknis dan dokumentasi bangunan dengan waktu muat gambar di bawah satu detik.',
    challenge:
      'Situs lama membutuhkan waktu lebih dari 6 detik untuk memuat foto resolusi tinggi, menyebabkan calon klien menutup halaman sebelum melihat karya.',
    solution:
      'Implementasi pemuatan gambar bertahap, grid arsip yang terstruktur berdasarkan tahun serta tipologi bangunan, dan formulir brief proyek langsung.',
    deliverables: ['Sistem Grid Editorial', 'Optimasi Aset Foto', 'Formulir Konsultasi'],
    imageUrl: '/src/assets/images/karya_arsitektur_ruang_1797407407755.jpg',
    imageAlt: 'Portofolio arsitektur minimalis ditampilkan pada monitor desktop di ruang studio',
  },
  {
    id: 'klinik-sentosa',
    title: 'Dasbor Jadwal & Antrean Klinik',
    client: 'Klinik Terpadu Sentosa',
    category: 'Aplikasi Web',
    year: '2026',
    metric: '42% Penurunan Waktu Tunggu Pendaftaran',
    summary:
      'Antarmuka web internal untuk resepsionis dan dokter dalam memantau jadwal kunjungan harian, status pasien, dan ketersediaan ruang praktik.',
    challenge:
      'Pencatatan jadwal sebelumnya dilakukan lewat lembar sebar terpisah yang kerap menimbulkan bentrok jam konsultasi antardokter.',
    solution:
      'Satu tampilan jadwal tabular dengan kolom waktu tetap, filter poli yang cepat, dan penanda status kunjungan yang jelas.',
    deliverables: ['Arsitektur Informasi', 'Antarmuka Jadwal Tabular', 'Uji Pakai Staf'],
    imageUrl: '/src/assets/images/karya_sistem_klinik_1797407407781.jpg',
    imageAlt: 'Dasbor jadwal klinik modern pada tablet di atas meja resepsionis kayu terang',
  },
];
