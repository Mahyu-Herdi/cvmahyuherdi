import { useMemo, useState } from 'react';
import { Search, ArrowRight, X } from 'lucide-react';
import { SMART_SEARCH_ENTRIES } from '../data/content';

export function SmartSearchSection() {
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SMART_SEARCH_ENTRIES.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.desc.toLowerCase().includes(q) ||
        entry.keywords.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="pencarian" className="px-3 py-4 sm:px-6 sm:py-6">
      <div className="glass-shell mx-auto max-w-[1200px] rounded-[28px] p-5 sm:p-7">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
            Pencarian Pintar &amp; Navigasi Cepat
          </p>
          <h2 className="mt-1.5 text-lg font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Cari Fitur, Alur Sistem, atau Kontak Langsung
          </h2>

          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ketik contoh: qris, barcode, invoice, kios, atau direktur..."
              className="w-full rounded-2xl border border-[var(--glass-border-soft)] bg-white/85 py-3 pl-11 pr-10 text-sm text-[var(--text-primary)] outline-none transition-shadow placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-[var(--accent-blue)]/40 dark:bg-slate-900/75"
            />
            {query && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {query.trim().length > 0 && (
            <div className="mt-4 text-left">
              {matches.length === 0 ? (
                <p className="rounded-xl bg-black/5 px-4 py-3 text-center text-xs text-[var(--text-muted)] dark:bg-white/5">
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci seperti qris, invoice, atau barcode.
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {matches.map((entry) => (
                    <a
                      key={entry.title}
                      href={entry.href}
                      className="glass-tile group flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition-transform hover:-translate-y-0.5"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium text-[var(--accent-blue-deep)]">
                          {entry.category}
                        </div>
                        <div className="truncate text-sm font-bold text-[var(--text-primary)]">
                          {entry.title}
                        </div>
                        <div className="truncate text-xs text-[var(--text-muted)]">
                          {entry.desc}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-blue-deep)]" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
