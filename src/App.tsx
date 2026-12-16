import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Menu, X } from 'lucide-react';
import {
  PROJECTS,
  SERVICES,
  STUDIO_METRICS,
  type ProjectCategory,
  type ProjectItem,
} from './data/studioData';
import { ResilientImage } from './components/ResilientImage';
import { ProjectModal } from './components/ProjectModal';

const CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Profil Usaha',
  'Toko Daring',
  'Aplikasi Web',
];

interface FormState {
  nama: string;
  email: string;
  jenisProyek: string;
  pesan: string;
}

interface FormErrors {
  nama?: string;
  email?: string;
  pesan?: string;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('Semua');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState<FormState>({
    nama: '',
    email: '',
    jenisProyek: 'Profil Usaha',
    pesan: '',
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === selectedCategory);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDiscussFromModal = (projectTitle: string) => {
    setActiveProject(null);
    setFormData((prev) => ({
      ...prev,
      pesan: `Saya tertarik membuat situs dengan pendekatan serupa proyek "${projectTitle}".`,
    }));
    scrollToSection('kontak');
  };

  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};
    if (!formData.nama.trim()) {
      errors.nama = 'Nama lengkap wajib diisi.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = 'Alamat email wajib diisi.';
    } else if (!emailPattern.test(formData.email.trim())) {
      errors.email = 'Format email belum valid (contoh: nama@perusahaan.com).';
    }
    if (formData.pesan.trim().length < 10) {
      errors.pesan = 'Tuliskan ringkasan kebutuhan Anda minimal 10 karakter.';
    }
    return errors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
    setSubmittedName(formData.nama.trim());
  };

  const handleResetForm = () => {
    setSubmittedName(null);
    setFormData({
      nama: '',
      email: '',
      jenisProyek: 'Profil Usaha',
      pesan: '',
    });
    setFormErrors({});
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation Bar — strict 3-zone contract */}
      <header className="sticky top-0 z-40 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#beranda"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Karsa Studio
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#layanan"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Layanan
            </a>
            <a
              href="#karya"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Karya
            </a>
            <a
              href="#tentang"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tentang
            </a>
            <a
              href="#kontak"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kontak
            </a>
          </nav>

          {/* Zone 3: 1 primary action (with mobile drawer trigger on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('kontak')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Diskusi Proyek
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-200/70 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2">
            <a
              href="#layanan"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Layanan
            </a>
            <a
              href="#karya"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Karya
            </a>
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Tentang
            </a>
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Kontak
            </a>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('kontak')}
                className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Diskusi Proyek
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="beranda" className="pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs font-medium text-slate-500">
                  Studio Desain &amp; Pengembangan Web · Jakarta &amp; Bandung
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-slate-900 text-balance max-w-xl">
                  Kami merancang situs web yang cepat, rapi, dan mudah digunakan.
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                  Membantu usaha kecil, studio kreatif, dan tim produk membangun
                  kehadiran digital yang jernih tanpa kerumitan teknis yang tidak
                  perlu.
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('kontak')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Mulai Konsultasi</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href="#karya"
                    className="inline-flex items-center py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Lihat Karya Pilihan
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[260px] lg:min-h-[380px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src="/src/assets/images/hero_karsa_studio_1797407407313.jpg"
                    alt="Ruang kerja minimalis Karsa Studio dengan meja kayu terang dan pencahayaan alami"
                    fallbackTitle="Ruang Kerja Karsa Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4-column KPI strip below hero split */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-slate-800">
                    {metric.label}
                  </p>
                  <p className="text-xs text-slate-500">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Layanan / Capabilities — Asymmetric Bento */}
        <section
          id="layanan"
          className="py-16 sm:py-24 bg-white border-y border-slate-200"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-medium text-blue-700">Layanan Kami</p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                Fokus pada hal mendasar yang membuat situs Anda bekerja dengan baik
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Setiap proyek dikerjakan secara bertahap dengan komunikasi
                langsung bersama perancang dan pengembangnya.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <article
                  key={service.number}
                  className={`${
                    service.spanWide ? 'md:col-span-2' : 'md:col-span-1'
                  } bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-3">
                    <span className="font-display text-sm font-semibold text-slate-500 tabular-nums">
                      {service.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                  <p className="pt-4 border-t border-slate-200 text-xs font-medium text-slate-700">
                    Hasil: {service.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Karya Pilihan / Case Studies */}
        <section id="karya" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-medium text-blue-700">
                  Karya Pilihan
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                  Hasil kerja nyata dengan dampak terukur
                </h2>
              </div>

              {/* Interactive segmented filter control */}
              <div
                role="group"
                aria-label="Filter kategori proyek"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="block w-full text-left overflow-hidden aspect-4/3 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <ResilientImage
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </button>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-left hover:text-blue-700 transition-colors"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-600">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-800 tabular-nums">
                      {project.metric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-medium text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Lihat Ringkasan
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tentang & Testimoni (Claim-to-Proof Adjacency) */}
        <section
          id="tentang"
          className="py-16 sm:py-24 bg-white border-y border-slate-200"
        >
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-blue-700">
                Tentang Karsa Studio
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                Sederhana bukan berarti seadanya
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Sejak 2014, tim kecil kami di Jakarta dan Bandung membantu bisnis
                lokal mengganti situs web yang lambat dan membingungkan menjadi
                halaman yang terstruktur, cepat dibuka di ponsel, dan mudah
                dikelola sendiri.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Kami memilih solusi yang tepat guna—tanpa fitur berlebih yang
                jarang dipakai—agar biaya pengembangan tetap hemat dan jadwal
                rilis tepat waktu.
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                <blockquote className="text-base sm:text-lg leading-relaxed text-slate-800">
                  “Sebelum diperbarui, calon klien arsitektur kami sering
                  kesulitan membuka galeri proyek dari ponsel karena lambat.
                  Setelah struktur halaman disederhanakan oleh Karsa Studio,
                  waktu muat turun di bawah satu detik dan pertanyaan proyek
                  baru meningkat 65% dalam tiga bulan pertama.”
                </blockquote>
                <figcaption className="pt-4 border-t border-slate-200 space-y-0.5">
                  <div className="text-sm font-semibold text-slate-900">
                    Raka Pradipta
                  </div>
                  <div className="text-xs text-slate-500">
                    Pendiri &amp; Arsitek Utama, Linea Arsitektur Jakarta
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Kontak / Lead Capture Form */}
        <section id="kontak" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium text-blue-700">
                  Hubungi Kami
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                  Ceritakan kebutuhan situs Anda
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Kirimkan gambaran singkat mengenai usaha dan tujuan situs yang
                  ingin dibuat. Kami akan membalas dengan estimasi jadwal dan
                  biaya dalam satu hari kerja.
                </p>
                <div className="pt-4 space-y-2 text-sm text-slate-600">
                  <p>
                    <span className="font-medium text-slate-900">Email: </span>
                    halo@karsastudio.id
                  </p>
                  <p>
                    <span className="font-medium text-slate-900">Jam Kerja: </span>
                    Senin – Jumat, 09.00 – 17.30 WIB
                  </p>
                  <p>
                    <span className="font-medium text-slate-900">Alamat: </span>
                    Jl. Kemang Timur No. 24, Jakarta Selatan
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                  {submittedName ? (
                    <div className="py-8 space-y-4">
                      <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-base">
                        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        <span>Pesan Terkirim</span>
                      </div>
                      <p className="text-base leading-relaxed text-slate-700">
                        Terima kasih, <span className="font-semibold">{submittedName}</span>.
                        Catatan proyek Anda untuk kategori{' '}
                        <span className="font-semibold">{formData.jenisProyek}</span>{' '}
                        telah kami terima. Kami akan menghubungi Anda melalui{' '}
                        <span className="font-semibold">{formData.email}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                      >
                        Kirim Pesan Lainnya
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="nama"
                            className="block text-sm font-medium text-slate-800"
                          >
                            Nama Lengkap
                          </label>
                          <input
                            id="nama"
                            name="nama"
                            type="text"
                            value={formData.nama}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                nama: e.target.value,
                              }));
                              if (formErrors.nama) {
                                setFormErrors((prev) => ({
                                  ...prev,
                                  nama: undefined,
                                }));
                              }
                            }}
                            placeholder="Contoh: Nadia Larasati"
                            className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                          />
                          {formErrors.nama && (
                            <p className="text-xs text-red-600" role="alert">
                              {formErrors.nama}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-slate-800"
                          >
                            Alamat Email
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }));
                              if (formErrors.email) {
                                setFormErrors((prev) => ({
                                  ...prev,
                                  email: undefined,
                                }));
                              }
                            }}
                            placeholder="nama@usahaanda.com"
                            className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                          />
                          {formErrors.email && (
                            <p className="text-xs text-red-600" role="alert">
                              {formErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="jenisProyek"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Jenis Kebutuhan
                        </label>
                        <select
                          id="jenisProyek"
                          name="jenisProyek"
                          value={formData.jenisProyek}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              jenisProyek: e.target.value,
                            }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                        >
                          <option value="Profil Usaha">
                            Situs Profil Usaha
                          </option>
                          <option value="Toko Daring">
                            Toko Daring &amp; Katalog Produk
                          </option>
                          <option value="Aplikasi Web">
                            Dasbor atau Aplikasi Web
                          </option>
                          <option value="Perawatan Situs">
                            Audit &amp; Perawatan Situs
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="pesan"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Ringkasan Proyek
                        </label>
                        <textarea
                          id="pesan"
                          name="pesan"
                          rows={4}
                          value={formData.pesan}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              pesan: e.target.value,
                            }));
                            if (formErrors.pesan) {
                              setFormErrors((prev) => ({
                                ...prev,
                                pesan: undefined,
                              }));
                            }
                          }}
                          placeholder="Ceritakan singkat usaha Anda dan target waktu peluncuran..."
                          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                        />
                        {formErrors.pesan && (
                          <p className="text-xs text-red-600" role="alert">
                            {formErrors.pesan}
                          </p>
                        )}
                      </div>

                      <div className="pt-1 flex items-center justify-between gap-4">
                        <p className="text-xs text-slate-500">
                          Respon maksimal 1 hari kerja.
                        </p>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                        >
                          Kirim Permintaan
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="font-display font-semibold text-slate-900">
              Karsa Studio
            </span>
            <span aria-hidden="true">·</span>
            <span>Jakarta &amp; Bandung</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500">
            <a href="#layanan" className="hover:text-slate-900 transition-colors">
              Layanan
            </a>
            <a href="#karya" className="hover:text-slate-900 transition-colors">
              Karya
            </a>
            <a href="#tentang" className="hover:text-slate-900 transition-colors">
              Tentang
            </a>
            <a href="#kontak" className="hover:text-slate-900 transition-colors">
              Kontak
            </a>
            <span>© 2026 Karsa Studio</span>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onDiscussProject={handleDiscussFromModal}
      />
    </div>
  );
}
