import { useEffect, useState, FormEvent } from 'react';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  writeBatch,
} from 'firebase/firestore';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { Star, MessageSquarePlus, LogOut, X } from 'lucide-react';
import { auth, db, googleProvider } from '../lib/firebase';

interface TestimonialDoc {
  id: string;
  name: string;
  title: string;
  message: string;
  rating: number;
  createdAt?: Timestamp;
}

interface TestimonialsSectionProps {
  onNotify: (title: string, desc: string, type?: 'success' | 'error') => void;
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'ER';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function formatDateId(ts?: Timestamp) {
  try {
    if (!ts || typeof ts.toDate !== 'function') return 'Baru saja';
    return ts.toDate().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function TestimonialsSection({ onNotify }: TestimonialsSectionProps) {
  const [reviews, setReviews] = useState<TestimonialDoc[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const q = query(
      collection(db, 'testimonials'),
      orderBy('createdAt', 'desc'),
      limit(12)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TestimonialDoc, 'id'>),
        }));
        setReviews(list);
      },
      (err) => {
        console.error('Review sync issue:', err);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setHasReviewed(false);
        setChecking(false);
        return;
      }
      setChecking(true);
      try {
        const snap = await getDoc(doc(db, 'testimonials', nextUser.uid));
        setHasReviewed(snap.exists());
        if (!snap.exists() && nextUser.displayName) {
          setName((prev) => prev || nextUser.displayName!.slice(0, 60));
        }
      } catch {
        setHasReviewed(false);
      } finally {
        setChecking(false);
      }
    });
    return () => unsub();
  }, []);

  const average = reviews.length
    ? reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / reviews.length
    : null;

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      onNotify('Berhasil Masuk', 'Akun Google terverifikasi. Silakan tulis ulasan Anda.');
    } catch {
      onNotify('Login Dibatalkan', 'Gagal menghubungkan akun Google. Silakan coba lagi.', 'error');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const trimmedName = name.trim();
    const trimmedTitle = title.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2 || trimmedTitle.length < 2 || trimmedMsg.length < 10) {
      onNotify(
        'Data Belum Lengkap',
        'Isi nama, usaha/jabatan, dan ulasan minimal 10 karakter.',
        'error'
      );
      return;
    }

    setSubmitting(true);
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'testimonials', user.uid), {
        authorUid: user.uid,
        name: trimmedName,
        title: trimmedTitle,
        message: trimmedMsg,
        rating,
        createdAt: serverTimestamp(),
      });
      if (user.email) {
        batch.set(doc(db, 'testimonial_emails', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: (user.displayName || trimmedName).slice(0, 100),
          createdAt: serverTimestamp(),
        });
      }
      await batch.commit();
      setHasReviewed(true);
      setFormOpen(false);
      setTitle('');
      setMessage('');
      onNotify('Ulasan Terkirim', 'Terima kasih! Ulasan Anda langsung tampil di halaman.');
    } catch {
      onNotify('Gagal Mengirim', 'Terjadi kendala saat menyimpan ulasan.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="testimoni" className="px-3 py-10 sm:px-6 sm:py-14">
      <div className="glass-shell mx-auto max-w-[1200px] rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
              Ulasan &amp; Rating Aplikasi
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Apa Kata Pengguna ERBEA.ID
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular text-2xl font-extrabold text-[var(--text-primary)]">
                {average !== null ? average.toFixed(1) : '—'}
              </span>
              <div className="text-xs text-[var(--text-muted)]">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        average !== null && i <= Math.round(average)
                          ? 'fill-current'
                          : 'opacity-30'
                      }`}
                    />
                  ))}
                </div>
                <span className="mt-0.5 block">
                  {reviews.length
                    ? `${reviews.length} Ulasan Klien`
                    : 'Belum ada ulasan'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFormOpen((prev) => !prev)}
              className="btn-erbea-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>Tulis Ulasan</span>
            </button>
          </div>
        </div>

        {/* Review Submission Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="glass-tile mb-6 rounded-[24px] p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Bagikan Pengalaman Anda
              </h3>
              <button
                type="button"
                aria-label="Tutup form ulasan"
                onClick={() => setFormOpen(false)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!user ? (
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[var(--text-secondary)]">
                  Masuk dengan akun Google untuk memastikan 1 ulasan asli per pengguna.
                </p>
                <button
                  type="button"
                  onClick={handleSignIn}
                  className="btn-erbea-primary whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  Masuk dengan Google
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--glass-border-soft)] pb-3 text-xs text-[var(--text-secondary)]">
                  <span>
                    Masuk sebagai <strong>{user.displayName || user.email}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => signOut(auth)}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Keluar</span>
                  </button>
                </div>

                {checking ? (
                  <p className="text-sm text-[var(--text-muted)]">
                    Memeriksa status ulasan akun Anda...
                  </p>
                ) : hasReviewed ? (
                  <p className="text-sm font-medium text-[var(--accent-green)]">
                    Terima kasih, ulasan dari akun Google Anda sudah tercatat sebelumnya.
                  </p>
                ) : (
                  <>
                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                        Rating
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            aria-label={`${star} bintang`}
                            className="p-1 text-amber-500 transition-transform hover:scale-110"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                star <= rating ? 'fill-current' : 'opacity-30'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama lengkap"
                        maxLength={60}
                        className="rounded-xl border border-[var(--glass-border-soft)] bg-white/85 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none dark:bg-slate-900/75"
                      />
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Jabatan / nama usaha"
                        maxLength={80}
                        className="rounded-xl border border-[var(--glass-border-soft)] bg-white/85 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none dark:bg-slate-900/75"
                      />
                    </div>

                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ceritakan pengalaman memakai ERBEA.ID (minimal 10 karakter)..."
                      rows={3}
                      maxLength={500}
                      className="w-full rounded-xl border border-[var(--glass-border-soft)] bg-white/85 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none dark:bg-slate-900/75"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                        {message.length} / 500
                      </span>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-erbea-primary rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-50"
                      >
                        {submitting ? 'Mengirim...' : 'Kirim Ulasan'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </form>
        )}

        {/* Reviews Grid */}
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.length === 0
            ? [1, 2, 3].map((slot) => (
                <article
                  key={slot}
                  className="glass-tile flex flex-col justify-between rounded-[22px] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <div className="flex gap-0.5 opacity-35">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="h-3.5 w-3.5" />
                        ))}
                      </div>
                      <span className="font-mono-tabular">Slot #{slot}</span>
                    </div>
                    <p className="mt-3 text-sm text-[var(--text-muted)]">
                      Ruang ulasan terbuka untuk klien ERBEA.ID. Klik &ldquo;Tulis Ulasan&rdquo; untuk berbagi pengalaman usaha Anda.
                    </p>
                  </div>
                  <div className="mt-5 text-xs font-semibold text-[var(--text-secondary)]">
                    Menunggu ulasan klien
                  </div>
                </article>
              ))
            : reviews.map((r) => (
                <article
                  key={r.id}
                  className="glass-tile flex flex-col justify-between rounded-[22px] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-0.5 text-amber-500">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i <= r.rating ? 'fill-current' : 'opacity-30'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                        {r.rating}.0 / 5.0
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      &ldquo;{r.message}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-blue)]/15 text-xs font-extrabold text-[var(--accent-blue-deep)]">
                      {getInitials(r.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[var(--text-primary)]">
                        {r.name}
                      </div>
                      <div className="truncate text-xs text-[var(--text-muted)]">
                        {r.title}
                        {r.createdAt ? ` · ${formatDateId(r.createdAt)}` : ''}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
