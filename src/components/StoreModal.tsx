import { useState, FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight, ExternalLink } from 'lucide-react';

interface StoreModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (title: string, desc: string, type?: 'success' | 'error') => void;
}

export function StoreModal({ open, onClose, onNotify }: StoreModalProps) {
  const [subdomain, setSubdomain] = useState('demo');
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const sanitize = (raw: string) =>
    raw
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = sanitize(subdomain);
    if (cleaned.length < 2) {
      onNotify(
        'Nama Subdomain Tidak Valid',
        'Masukkan minimal 2 huruf atau angka tanpa spasi.',
        'error'
      );
      return;
    }
    const url = `https://${cleaned}.erbea.id`;
    setSubdomain(cleaned);
    setReadyUrl(url);
    onNotify('Tautan Demo Siap', `Silakan buka ${cleaned}.erbea.id untuk mencoba sistem.`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="storeModalTitle"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass-shell w-full max-w-md rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="storeModalTitle"
                  className="text-xl font-bold text-[var(--text-primary)]"
                >
                  Buka Demo Mesin Kasir
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Masukkan nama unik toko atau usaha Anda untuk membuka subdomain demo ERBEA.ID.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                className="btn-erbea-secondary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="storeNameInput"
                  className="mb-2 block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  Nama Subdomain Toko
                </label>
                <div className="flex overflow-hidden rounded-xl border border-[var(--glass-border-soft)] bg-white/85 dark:bg-slate-900/80">
                  <input
                    id="storeNameInput"
                    type="text"
                    value={subdomain}
                    onChange={(e) => {
                      setSubdomain(e.target.value);
                      setReadyUrl(null);
                    }}
                    placeholder="kedaikita"
                    autoComplete="off"
                    className="w-full bg-transparent px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
                  />
                  <span className="flex shrink-0 items-center border-l border-[var(--glass-border-soft)] bg-black/5 px-3 font-mono-tabular text-xs font-semibold text-[var(--text-secondary)] dark:bg-white/5">
                    .erbea.id
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                  Contoh: warungberkah, kedaikopi, martabakraja
                </p>
              </div>

              {readyUrl && (
                <div className="rounded-2xl border border-[var(--accent-blue)]/30 bg-[var(--accent-blue)]/10 p-3.5">
                  <div className="mb-2 text-xs font-semibold text-[var(--text-primary)]">
                    Tautan Demo Siap Dibuka:
                  </div>
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-erbea-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                  >
                    <span>Lanjut ke {sanitize(subdomain)}.erbea.id</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-erbea-secondary rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-erbea-primary inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  <span>Siapkan Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
