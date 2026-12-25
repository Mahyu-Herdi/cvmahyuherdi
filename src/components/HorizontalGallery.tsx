import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight, MoveRight } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryShowcaseItem } from '../data/content';

function getAccentGradient(accent: GalleryShowcaseItem['accent']) {
  switch (accent) {
    case 'blue':
      return 'from-sky-500/20 via-blue-500/10 to-transparent dark:from-sky-400/15 dark:via-blue-500/10';
    case 'amber':
      return 'from-amber-400/25 via-orange-400/10 to-transparent dark:from-amber-400/20 dark:via-yellow-500/10';
    case 'green':
      return 'from-emerald-400/25 via-teal-400/10 to-transparent dark:from-emerald-400/18 dark:via-teal-500/10';
    case 'red':
      return 'from-rose-400/25 via-red-400/10 to-transparent dark:from-red-500/20 dark:via-rose-500/10';
  }
}

export function HorizontalGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  // Measure horizontal track overflow dynamically for pixel-accurate scroll translation
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const overflow =
        trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxTranslate(overflow > 0 ? overflow : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.45,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);
  const barScaleX = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  return (
    <section id="galeri" className="relative py-12 sm:py-16">
      {/* Desktop & Tablet: Vertical Scroll Drives Horizontal Sliding Track */}
      <div
        ref={sectionRef}
        className="relative hidden md:block"
        style={{ height: `${Math.max(180, GALLERY_ITEMS.length * 36)}vh` }}
      >
        <div className="sticky top-20 flex min-h-[calc(100vh-5.5rem)] flex-col justify-center overflow-hidden px-6 py-8">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
                  Galeri Panduan &amp; Studi Kasus UMKM
                </p>
                <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-[var(--text-primary)] lg:text-4xl">
                  Koleksi Alur Bisnis &amp; Panduan Operasional
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-3 text-xs font-medium text-[var(--text-muted)]">
                <span>Scroll ke bawah untuk menggeser</span>
                <MoveRight className="h-4 w-4 text-[var(--accent-blue-deep)]" />
              </div>
            </div>

            {/* Viewport mask for sliding cards */}
            <div ref={viewportRef} className="overflow-visible">
              <motion.div
                ref={trackRef}
                style={{ x }}
                className="flex w-max gap-6 pr-12 will-change-transform"
              >
                {GALLERY_ITEMS.map((item) => (
                  <GalleryCard key={item.id} item={item} />
                ))}
              </motion.div>
            </div>

            {/* Subtle scroll progress bar */}
            <div className="mt-8 flex items-center gap-4">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <motion.div
                  style={{ scaleX: barScaleX, transformOrigin: '0% 50%' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 dark:from-amber-400 dark:to-red-500"
                />
              </div>
              <a
                href="/panduan.html"
                className="shrink-0 whitespace-nowrap text-xs font-semibold text-[var(--accent-blue-deep)] hover:underline"
              >
                Lihat Semua Panduan
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Clean Native Touch Horizontal Carousel (Zero Body Overflow) */}
      <div className="px-3 md:hidden">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-5 px-1">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
              Galeri Panduan &amp; Studi Kasus UMKM
            </p>
            <h2 className="mt-1.5 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Koleksi Alur Bisnis &amp; Panduan Operasional
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Geser ke samping untuk melihat panduan lainnya.
            </p>
          </div>

          <div className="no-scrollbar -mx-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3 pb-4">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="w-[84vw] max-w-[320px] shrink-0 snap-start"
              >
                <GalleryCard item={item} compact />
              </div>
            ))}
          </div>

          <div className="mt-2 px-1">
            <a
              href="/panduan.html"
              className="btn-erbea-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              <span>Lihat Semua Panduan</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryCard({
  item,
  compact = false,
}: {
  item: GalleryShowcaseItem;
  compact?: boolean;
}) {
  return (
    <a
      href={item.href}
      className={`glass-tile group relative flex flex-col justify-between overflow-hidden rounded-[26px] transition-transform duration-200 hover:-translate-y-1 ${
        compact ? 'h-full min-h-[270px] p-5' : 'h-[330px] w-[360px] shrink-0 p-7'
      }`}
    >
      {/* Ambient top gradient wash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${getAccentGradient(
          item.accent
        )}`}
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span>
            <strong className="font-mono-tabular font-bold text-[var(--text-primary)]">
              {item.number}
            </strong>
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            <span>{item.category}</span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-blue-deep)]" />
        </div>

        <h3 className="mt-4 text-xl font-extrabold leading-snug text-[var(--text-primary)]">
          {item.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.description}
        </p>
      </div>

      <div className="relative mt-6 flex items-center justify-between border-t border-[var(--glass-border-soft)] pt-4">
        <span className="font-mono-tabular text-xs font-bold text-[var(--accent-blue-deep)]">
          {item.metric}
        </span>
        <span className="text-xs font-semibold text-[var(--text-primary)] group-hover:underline">
          Baca Panduan
        </span>
      </div>
    </a>
  );
}
