import { useState } from 'react';
import { Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export type ThemeMode = 'auto' | 'light' | 'dark';

interface TopBarProps {
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  onOpenDemo: () => void;
}

const NAV_LINKS = [
  { href: '#fitur', label: 'Fitur' },
  { href: '#showcase-pin', label: 'Showcase' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#paket', label: 'Paket' },
  { href: '#direktur', label: 'Kontak' },
];

export function TopBar({ themeMode, onChangeTheme, onOpenDemo }: TopBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-[1200px]">
        <header className="glass-topbar flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 sm:gap-8 sm:px-6 sm:py-3">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#beranda"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-extrabold tracking-tight text-[var(--text-primary)]"
          >
            <img
              src="/logo.png"
              alt="Logo ERBEA.ID"
              width={28}
              height={28}
              referrerPolicy="no-referrer"
              className="h-7 w-7 shrink-0 rounded-lg object-cover"
            />
            <span>ERBEA.ID</span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenDemo}
              className="btn-erbea-primary shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Coba Demo
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={drawerOpen}
              className="btn-erbea-secondary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl md:hidden"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>

        <AnimatePresence>
          {drawerOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Navigasi Seluler"
              className="glass-shell mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-white/40 dark:hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/panduan.html"
                onClick={() => setDrawerOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/40 dark:hover:bg-white/10"
              >
                Panduan Bisnis UMKM
              </a>
              <div className="mt-2 flex items-center justify-between border-t border-[var(--glass-border-soft)] px-2 pt-3">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Tema Tampilan
                </span>
                <div className="flex items-center gap-1 rounded-lg bg-black/5 p-1 dark:bg-white/10">
                  {([
                    { mode: 'auto' as ThemeMode, label: 'Auto', Icon: Monitor },
                    { mode: 'light' as ThemeMode, label: 'Terang', Icon: Sun },
                    { mode: 'dark' as ThemeMode, label: 'Gelap', Icon: Moon },
                  ]).map(({ mode, label, Icon }) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onChangeTheme(mode)}
                      className={`flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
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
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
