import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  Coffee,
  Truck,
  Users,
  Check,
  Play,
} from 'lucide-react';
import { SEGMENTS } from '../data/content';

const SEGMENT_ICONS = {
  retail: ShoppingBag,
  fnb: Coffee,
  logistics: Truck,
  coop: Users,
};

interface SegmentsAndPackagesProps {
  onOpenDemo: () => void;
}

export function SegmentsAndPackages({ onOpenDemo }: SegmentsAndPackagesProps) {
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <>
      {/* VIDEO PANDUAN INLINE */}
      <section id="video-panduan" className="px-3 py-10 sm:px-6 sm:py-14">
        <div className="glass-shell mx-auto max-w-[1200px] rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
                Video Panduan Operasional
              </p>
              <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Panduan Lengkap Alur Kasir &amp; Pengaturan Toko
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Cocok ditonton oleh pemilik usaha maupun staf kasir baru sebelum mencoba demo interaktif atau mengoperasikan toko harian.
              </p>

              <ul className="mt-5 space-y-2.5">
                {[
                  'Pengenalan tampilan utama kasir, katalog produk, dan transaksi cepat.',
                  'Langkah mengelola stok, metode pembayaran, dan laporan harian.',
                  'Putar langsung di halaman ini tanpa keluar aplikasi.',
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-green)]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setVideoPlaying(true)}
                  className="btn-erbea-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Putar Video</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="btn-erbea-secondary rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  Coba Demo Toko
                </button>
              </div>
            </div>

            <div className="glass-tile overflow-hidden rounded-[24px] p-3 lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900">
                {videoPlaying ? (
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/DsfNxHHmDrw?autoplay=1&rel=0"
                    title="Video Panduan Cara Mengoperasikan ERBEA.ID"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setVideoPlaying(true)}
                    aria-label="Putar video panduan cara mengoperasikan ERBEA.ID"
                    className="group relative flex h-full w-full items-center justify-center"
                  >
                    <img
                      src="https://i.ytimg.com/vi/DsfNxHHmDrw/hqdefault.jpg"
                      alt="Preview Video Panduan ERBEA.ID"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/45 transition-colors group-hover:bg-slate-950/35">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg transition-transform duration-200 group-hover:scale-110">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                      <span className="mt-3 text-sm font-semibold text-white">
                        Klik untuk Putar Video Panduan
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEGMEN USAHA */}
      <section id="segmen" className="px-3 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
              Semua Alur Saling Terhubung
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Satu Sistem Terintegrasi untuk Berbagai Jenis Usaha
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEGMENTS.map((seg, i) => {
              const Icon = SEGMENT_ICONS[seg.icon];
              return (
                <motion.article
                  key={seg.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="glass-tile rounded-[24px] p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-blue)]/10 text-[var(--accent-blue-deep)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[var(--text-primary)]">
                    {seg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {seg.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PAKET PENAWARAN */}
      <section id="paket" className="px-3 py-10 sm:px-6 sm:py-14">
        <div className="glass-shell mx-auto max-w-[1200px] rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
                Tanpa Fitur yang Dikunci
              </p>
              <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Satu Sistem Utuh — Semua Fitur Terbuka Sejak Hari Pertama
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Tidak ada pembatasan modul per paket. Seluruh fitur aktif penuh sesuai kebutuhan usaha Anda.
            </p>
          </div>

          <div className="mb-6 grid gap-4 md:grid-cols-3">
            {[
              {
                step: 'Langkah 01',
                title: 'Uji Coba Demo Mandiri',
                desc: 'Coba alur kasir langsung lewat demo interaktif dengan nama toko pilihan Anda.',
              },
              {
                step: 'Langkah 02',
                title: 'Aktivasi Subdomain Full Fitur',
                desc: 'Tim kami siapkan alamat toko pribadi Anda (tokoanda.erbea.id) dengan seluruh modul terbuka.',
              },
              {
                step: 'Langkah 03',
                title: 'Manfaatkan Sesuai Alur Usaha',
                desc: 'Atur akun Admin & Kasir, HPP, QRIS, lalu pakai fitur apa saja yang dibutuhkan tim Anda.',
              },
            ].map((s) => (
              <div key={s.step} className="glass-tile rounded-[22px] p-5">
                <div className="font-mono-tabular text-xs font-bold text-[var(--accent-blue-deep)]">
                  {s.step}
                </div>
                <h3 className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <article className="glass-tile flex flex-col justify-between rounded-[24px] p-6 ring-2 ring-[var(--accent-blue)]/40 sm:p-7">
              <div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                  Akses Penuh Mandiri (Full Fitur)
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Semua fitur terbuka untuk Minimarket, Restoran, Gudang Logistik, Jasa, Koperasi &amp; Yayasan.
                </p>
                <div className="mt-4 font-mono-tabular text-lg font-extrabold text-[var(--accent-blue-deep)]">
                  100% Fitur Aktif · Siap Pakai
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {[
                    'QRIS Dinamis Auto-Lunas + Soundbox Bahasa Indonesia tanpa MDR, Global Barcode Suara & 2 Kondisi Harga.',
                    'ERP Mini: PO 14 Hari, Meja Berjalan, Supplier + bukti tf, 6 Dokumen A4 resmi.',
                    'Akuntansi Riil: Beban Tetap/Porsi, Prive, Mutasi Stok, Kasbon Net Fisik, ROI & PDF Performa Menu.',
                    'Mode Kios Self-Order lengkap slot upload poster promo.',
                    'Anti-Kecurangan Soft-Delete Kasir, Printer Web Bluetooth 4 Template + Cash Drawer Pin 2/5 & PWA White-Label.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-green)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="https://wa.me/6281294379909?text=Halo%20ERBEA.ID%2C%20saya%20tertarik%20aktivasi%20ERBEA.ID%20Akses%20Penuh%20Mandiri.%20Boleh%20minta%20info%20harganya%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-erbea-amber mt-6 flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold"
              >
                Aktivasi Akses Penuh via WhatsApp
              </a>
            </article>

            <article className="glass-tile flex flex-col justify-between rounded-[24px] p-6 sm:p-7">
              <div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                  Akses Penuh + Setup &amp; Kop Lembaga
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Semua fitur tetap lengkap 100%, ditambah bantuan penyesuaian identitas dokumen &amp; pendampingan tim.
                </p>
                <div className="mt-4 font-mono-tabular text-lg font-extrabold text-[var(--text-primary)]">
                  Full Fitur + Pendampingan Khusus
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {[
                    'Seluruh fitur sistem sama lengkapnya tanpa pengurangan modul.',
                    'Penyesuaian kop surat, format Invoice, Surat Jalan, Surat Pesanan & RAB lembaga.',
                    'Setup awal subdomain privat tanpa ketergantungan platform pihak ketiga.',
                    'Sesi onboarding agar tim Admin & Kasir mahir memaksimalkan semua fitur.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-green)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="https://wa.me/6281294379909?text=Halo%20ERBEA.ID%2C%20saya%20ingin%20tanya%20Akses%20Penuh%20%2B%20Setup%20dan%20Kop%20Lembaga%20untuk%20usaha%2Flembaga%20kami."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-erbea-secondary mt-6 flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Konsultasi Setup Lembaga
              </a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
