import { useState } from 'react';
import { ChevronDown, MessageCircle, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ_ITEMS } from '../data/content';

interface FaqAndFooterProps {
  onOpenDemo: () => void;
}

export function FaqAndFooter({ onOpenDemo }: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* FAQ ACCORDION */}
      <section id="faq" className="px-3 py-10 sm:px-6 sm:py-14">
        <div className="glass-shell mx-auto max-w-[1200px] rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
              Pertanyaan Umum
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Hal yang Sering Ditanyakan Calon Pengguna
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="glass-tile overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[var(--text-primary)] sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[var(--glass-border-soft)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROFIL DIREKTUR & DEVELOPER */}
      <section id="direktur" className="px-3 py-10 sm:px-6 sm:py-14">
        <div className="glass-shell mx-auto max-w-[1200px] rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-white/60 shadow-md sm:h-36 sm:w-36 dark:bg-white/10">
              {!imgError ? (
                <img
                  src="/foto.png"
                  alt="Mahyu Herdi, Direktur & Lead Developer ERBEA.ID"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-600 to-blue-700 text-2xl font-extrabold text-white">
                  MH
                </div>
              )}
            </div>

            <div className="flex-1">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
                Pimpinan &amp; Pengembang Langsung
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                Mahyu Herdi
              </h2>
              <p className="text-sm font-medium text-[var(--text-muted)]">
                Direktur &amp; Lead Developer · ERBEA.ID
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Sebagai Direktur sekaligus developer yang merancang dan mengembangkan langsung ERBEA.ID, saya memastikan sistem ini dibangun tangguh, efisien, dan siap pakai untuk usaha Anda tanpa birokrasi berbelit. Jika Anda membutuhkan konsultasi alur khusus, penyesuaian cabang, atau aktivasi toko hari ini, silakan hubungi saya secara langsung.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/6281294379909?text=Halo%20Bpk.%20Mahyu%20Herdi%20(Direktur%20%26%20Developer%20ERBEA.ID)%2C%20saya%20ingin%20konsultasi%20langsung%20untuk%20usaha%20saya."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-erbea-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Hubungi via WhatsApp</span>
                </a>
                <a
                  href="mailto:erbeawebird@gmail.com?subject=Konsultasi%20Langsung%20dengan%20Direktur%20%26%20Developer%20ERBEA.ID"
                  className="btn-erbea-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <Mail className="h-4 w-4" />
                  <span>erbeawebird@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION BANNER */}
      <section className="px-3 py-6 sm:px-6 sm:py-10">
        <div className="glass-shell mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 rounded-[28px] p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Siap Merapikan Kasir &amp; Administrasi Usaha Anda?
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Uji coba langsung sistemnya atau hubungi kami lewat WhatsApp untuk aktivasi toko Anda hari ini.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenDemo}
              className="btn-erbea-primary whitespace-nowrap rounded-xl px-6 py-3 text-sm font-semibold"
            >
              Buka Demo Kasir
            </button>
            <a
              href="https://wa.me/6281294379909?text=Halo%20Admin%20ERBEA.ID%2C%20saya%20siap%20aktivasi%20ERBEA.ID%20untuk%20usaha%20saya."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-erbea-secondary whitespace-nowrap rounded-xl px-6 py-3 text-sm font-semibold"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="px-3 pb-10 pt-4 sm:px-6">
        <div className="glass-tile mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 rounded-2xl px-6 py-5 text-xs text-[var(--text-muted)] md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Logo ERBEA.ID"
              width={24}
              height={24}
              referrerPolicy="no-referrer"
              className="h-6 w-6 rounded-md object-cover"
            />
            <span>
              <strong className="text-[var(--text-primary)]">ERBEA.ID</strong> — Kami percaya bisnis anda berkelas bersama kami
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="/panduan.html" className="hover:text-[var(--text-primary)]">
              Panduan UMKM
            </a>
            <a href="/tentang-kami.html" className="hover:text-[var(--text-primary)]">
              Tentang Kami
            </a>
            <a href="/kontak.html" className="hover:text-[var(--text-primary)]">
              Kontak
            </a>
            <a href="/kebijakan-privasi.html" className="hover:text-[var(--text-primary)]">
              Kebijakan Privasi
            </a>
            <a href="/ketentuan-layanan.html" className="hover:text-[var(--text-primary)]">
              Ketentuan Layanan
            </a>
            <a
              href="https://wa.me/6281294379909"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tabular hover:text-[var(--text-primary)]"
            >
              0812-9437-9909
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
