import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  QrCode,
  ScanBarcode,
  UtensilsCrossed,
  FileText,
  TrendingUp,
  Tablet,
  Check,
  ArrowRight,
} from 'lucide-react';
import { SHOWCASE_MODULES, type ModuleKey } from '../data/content';

const MODULE_ICONS: Record<ModuleKey, typeof QrCode> = {
  qris: QrCode,
  barcode: ScanBarcode,
  fnb: UtensilsCrossed,
  docs: FileText,
  po: FileText,
  hutang: FileText,
  finance: TrendingUp,
  kios: Tablet,
  security: FileText,
};

interface PinnedShowcaseProps {
  onOpenDemo: () => void;
}

export function PinnedShowcase({ onOpenDemo }: PinnedShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Track vertical progress through the entire pinned showcase section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 25%', 'end 75%'],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const mockupGlowY = useTransform(scrollYProgress, [0, 1], [-18, 24]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = SHOWCASE_MODULES.length;
    const idx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    setActiveIndex(idx);
  });

  const activeModule = SHOWCASE_MODULES[activeIndex] ?? SHOWCASE_MODULES[0];
  const ActiveIcon = MODULE_ICONS[activeModule.key];

  const handleJump = (idx: number) => {
    setActiveIndex(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="showcase-pin"
      className="relative px-3 py-12 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
              Eksplorasi Modul Interaktif
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
              Lihat Cara Kerja Tiap Modul Saat Anda Scroll
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Panel ringkasan tetap diam di sisi layar sementara poin detail tiap fitur bergantian mengikuti progres baca Anda.
          </p>
        </div>

        {/* Pinned Layout Container (NO overflow-hidden on ancestors so sticky works!) */}
        <div
          ref={containerRef}
          className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* LEFT: STICKY / PINNED MOCKUP CARD */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="glass-shell relative overflow-hidden rounded-[28px] p-5 sm:p-6">
              {/* Subtle internal depth accent shifted via scroll */}
              <motion.div
                aria-hidden="true"
                style={{ y: mockupGlowY }}
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-sky-400/25 to-blue-500/10 blur-2xl will-change-transform dark:from-amber-400/15 dark:to-red-500/10"
              />

              {/* Progress Rail */}
              <div className="relative mb-5 flex items-center justify-between gap-3">
                <span className="font-mono-tabular text-xs font-semibold text-[var(--text-muted)]">
                  Modul {activeModule.index} / 0{SHOWCASE_MODULES.length}
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                  <motion.div
                    style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 dark:from-amber-400 dark:to-red-500"
                  />
                </div>
              </div>

              {/* Dynamic Pinned Card Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.key}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[var(--accent-blue-deep)]">
                        {activeModule.kicker}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold leading-snug text-[var(--text-primary)] sm:text-xl">
                        {activeModule.previewTitle}
                      </h3>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-white/75 text-[var(--accent-blue-deep)] shadow-sm dark:bg-white/10">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Highlight KPI strip */}
                  <div className="mt-5 rounded-2xl border border-[var(--surface-sub-border)] bg-[var(--surface-sub)] px-4 py-3">
                    <div className="font-mono-tabular text-xl font-extrabold text-[var(--text-primary)]">
                      {activeModule.highlightValue}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {activeModule.highlightLabel}
                    </div>
                  </div>

                  {/* Mockup key-value rows */}
                  <dl className="mt-4 divide-y divide-[var(--glass-border-soft)] rounded-2xl border border-[var(--glass-border-soft)] bg-white/70 px-4 dark:bg-slate-900/60">
                    {activeModule.rows.map(([label, value]) => (
                      <div
                        key={label}
                        className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <dt className="shrink-0 text-xs font-medium text-[var(--text-muted)]">
                          {label}
                        </dt>
                        <dd className="text-xs font-semibold text-[var(--text-primary)] sm:text-right">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              </AnimatePresence>

              {/* Quick Module Selector Tabs */}
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--glass-border-soft)] pt-4">
                {SHOWCASE_MODULES.map((mod, idx) => (
                  <button
                    key={mod.key}
                    type="button"
                    onClick={() => handleJump(idx)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono-tabular text-[11px] font-semibold transition-colors ${
                      idx === activeIndex
                        ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                        : 'bg-black/5 text-[var(--text-secondary)] hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20'
                    }`}
                  >
                    {mod.index}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onOpenDemo}
                className="btn-erbea-primary mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <span>Coba Modul di Demo Toko</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* RIGHT: SCROLLING FEATURE DETAIL POINTS */}
          <div className="space-y-5 lg:col-span-7 lg:space-y-12 lg:py-4">
            {SHOWCASE_MODULES.map((mod, idx) => {
              const Icon = MODULE_ICONS[mod.key];
              const isActive = idx === activeIndex;

              return (
                <motion.article
                  key={mod.key}
                  ref={(el) => {
                    stepRefs.current[idx] = el as HTMLDivElement | null;
                  }}
                  initial={{ opacity: 0.45, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveIndex(idx)}
                  className={`glass-tile cursor-pointer rounded-[24px] p-6 transition-all sm:p-7 ${
                    isActive
                      ? 'ring-2 ring-[var(--accent-blue)]/45'
                      : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span className="font-mono-tabular font-bold text-[var(--accent-blue-deep)]">
                          {mod.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.kicker}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-[var(--text-primary)]">
                        {mod.title}
                      </h3>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-blue)]/10 text-[var(--accent-blue-deep)]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {mod.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[var(--glass-border-soft)] pt-4">
                    {mod.steps.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-green)]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
