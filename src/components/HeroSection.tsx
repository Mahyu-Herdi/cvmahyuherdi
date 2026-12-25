import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  Play,
  ArrowRight,
  Monitor,
  FileText,
  Sun,
  Moon,
  Laptop,
} from 'lucide-react';
import type { ThemeMode } from './TopBar';
import { PosAutoSimulator } from './PosAutoSimulator';

interface HeroSectionProps {
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  onOpenDemo: () => void;
}

export function HeroSection({
  themeMode,
  onChangeTheme,
  onOpenDemo,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [heroTab, setHeroTab] = useState<'live' | 'docs'>('live');

  // Scroll-linked Parallax depths (compositor-only transform & opacity)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.4,
  });

  // Background layer moves slower downward creating depth
  const bgShapeY = useTransform(smoothProgress, [0, 1], [0, 96]);
  const bgShapeScale = useTransform(smoothProgress, [0, 1], [1, 1.06]);

  // Midground floating accent ring shifts diagonally
  const midAccentY = useTransform(smoothProgress, [0, 1], [0, 62]);
  const midAccentX = useTransform(smoothProgress, [0, 1], [0, -28]);

  // Foreground copy & simulator card lift at distinct speeds
  const copyY = useTransform(smoothProgress, [0, 1], [0, -26]);
  const simulatorY = useTransform(smoothProgress, [0, 1], [0, -54]);
  const simulatorScale = useTransform(smoothProgress, [0, 1], [1, 0.97]);
  const heroFade = useTransform(smoothProgress, [0.7, 1], [1, 0.72]);

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative px-3 pt-4 pb-10 sm:px-6 sm:pt-6 sm:pb-14"
    >
      <div className="relative mx-auto max-w-[1200px]">
        {/* Parallax Background Decorative Glass Layer */}
        <motion.div
          aria-hidden="true"
          style={{ y: bgShapeY, scale: bgShapeScale }}
          className="pointer-events-none absolute -top-6 left-6 right-6 -z-10 h-[92%] rounded-[40px] border border-sky-300/35 bg-gradient-to-br from-white/40 via-sky-100/25 to-blue-200/20 blur-[1px] will-change-transform dark:border-white/10 dark:from-slate-800/30 dark:via-slate-900/20 dark:to-amber-500/5"
        />

        {/* Parallax Midground Orbital Element */}
        <motion.div
          aria-hidden="true"
          style={{ y: midAccentY, x: midAccentX }}
          className="pointer-events-none absolute -right-4 top-20 -z-10 hidden h-56 w-56 rounded-full border border-sky-400/25 bg-gradient-to-tr from-sky-200/35 to-white/10 backdrop-blur-md will-change-transform lg:block dark:border-amber-400/15 dark:from-amber-400/10 dark:to-transparent"
        />

        <motion.main
          style={{ opacity: heroFade }}
          className="glass-shell relative overflow-hidden rounded-[28px] p-4 sm:rounded-[32px] sm:p-6 lg:p-8"
        >
          {/* Hero Window Toolbar: Segmented Mode Switch + Theme Switcher */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border-soft)] pb-4">
            <div
              role="tablist"
              aria-label="Mode Tampilan Hero"
              className="flex items-center gap-1 rounded-xl bg-black/5 p-1 dark:bg-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'live'}
                onClick={() => setHeroTab('live')}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  heroTab === 'live'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-100 dark:text-slate-950'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Monitor className="h-4 w-4" />
                <span>Simulasi Kasir</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'docs'}
                onClick={() => setHeroTab('docs')}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  heroTab === 'docs'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-100 dark:text-slate-950'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Dokumen B2B</span>
              </button>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <div
                role="group"
                aria-label="Pilih tema tampilan"
                className="flex items-center gap-1 rounded-xl bg-black/5 p-1 dark:bg-white/10"
              >
                {([
                  { mode: 'auto' as ThemeMode, label: 'Auto', Icon: Laptop },
                  { mode: 'light' as ThemeMode, label: 'Terang', Icon: Sun },
                  { mode: 'dark' as ThemeMode, label: 'Gelap', Icon: Moon },
                ]).map(({ mode, label, Icon }) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={themeMode === mode}
                    onClick={() => onChangeTheme(mode)}
                    className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                      themeMode === mode
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-100 dark:text-slate-950'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2-Column Hero Grid with Differential Parallax */}
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Foreground Copy Column */}
            <motion.div
              style={{ y: copyY }}
              className="glass-tile flex flex-col justify-between rounded-[24px] p-6 will-change-transform sm:p-8 lg:col-span-7"
            >
              <div>
                <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent-blue-deep)]">
                  <span>ERBEA.ID</span>
                  <span aria-hidden="true" className="mx-2 opacity-50">
                    ·
                  </span>
                  <span>Kami percaya bisnis anda berkelas bersama kami</span>
                </p>

                <h1
                  className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-[var(--text-primary)]"
                >
                  {heroTab === 'live'
                    ? 'Mesin Kasir POS Enterprise & ERP Mini untuk Bisnis Serius'
                    : '6 Dokumen Bisnis A4 Resmi, PO Supplier & Audit Anti-Fraud'}
                </h1>

                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {heroTab === 'live' ? (
                    <>
                      Dirancang untuk Minimarket, Restoran &amp; Kafe, Gudang Logistik, hingga Koperasi &amp; Yayasan. Lengkap dari{' '}
                      <strong className="font-semibold text-[var(--text-primary)]">
                        QRIS Dinamis Auto-Lunas &amp; Soundbox Bahasa Indonesia
                      </strong>
                      , Mode Kios Self-Order, Global Barcode Suara, Akuntansi ROI &amp; Beban Tetap per Porsi, hingga Printer Web Bluetooth tanpa aplikasi berbayar.
                    </>
                  ) : (
                    <>
                      Terbitkan{' '}
                      <strong className="font-semibold text-[var(--text-primary)]">
                        Invoice A4 (Terbilang, DP/Termin, PPN)
                      </strong>
                      , Surat Jalan, BAST, Terima Barang, Surat Pesanan &amp; RAB Pagu Anggaran langsung ke WhatsApp pelanggan. Terintegrasi dengan Manajemen Supplier, PO 14 hari, dan Audit Soft-Delete anti-hapus diam-diam.
                    </>
                  )}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="btn-erbea-primary inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-semibold"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Coba Demo Toko Anda</span>
                </button>
                <a
                  href="https://wa.me/6281294379909?text=Halo%20Admin%20ERBEA.ID%2C%20saya%20tertarik%20konsultasi%20dan%20pemesanan%20sistem%20usaha%20ERBEA.ID."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-erbea-secondary inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-semibold"
                >
                  <span>Konsultasi WhatsApp</span>
                </a>
              </div>
            </motion.div>

            {/* Animated Auto-Playing POS Simulator Column (moves faster on scroll for Parallax depth) */}
            <motion.div
              style={{ y: simulatorY, scale: simulatorScale }}
              className="glass-tile flex flex-col justify-between rounded-[24px] p-5 will-change-transform sm:p-6 lg:col-span-5"
            >
              <PosAutoSimulator onOpenDemo={onOpenDemo} />

              <button
                type="button"
                onClick={onOpenDemo}
                className="mt-4 flex w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[var(--accent-blue-deep)] transition-opacity hover:opacity-80"
              >
                <span>Ketuk area ini untuk uji coba dengan nama toko Anda</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </motion.div>
          </div>

          {/* 3-Column Value Strip below Hero Split */}
          <div className="mt-6 grid gap-4 border-t border-[var(--glass-border-soft)] pt-5 sm:grid-cols-3">
            <div>
              <div className="font-mono-tabular text-sm font-bold text-[var(--text-primary)]">
                QRIS Auto-Lunas
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Rp 0 biaya MDR gateway, notifikasi HP otomatis &amp; suara Soundbox Indonesia.
              </p>
            </div>
            <div>
              <div className="font-mono-tabular text-sm font-bold text-[var(--text-primary)]">
                ERP Mini &amp; 6 A4
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                PO 14 hari, meja berjalan, supplier, Invoice, BAST, Surat Jalan &amp; RAB Pagu.
              </p>
            </div>
            <div>
              <div className="font-mono-tabular text-sm font-bold text-[var(--text-primary)]">
                Akuntansi &amp; Anti-Fraud
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Beban Tetap/Porsi, ROI, Soft-Delete kasir &amp; Printer Web Bluetooth.
              </p>
            </div>
          </div>
        </motion.main>
      </div>
    </section>
  );
}
