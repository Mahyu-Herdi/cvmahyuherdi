import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Pause, Play, QrCode, RotateCcw } from 'lucide-react';

type SimView = 'login' | 'pos' | 'qris' | 'receipt';

interface CartEntry {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const PRODUCTS = [
  { id: 'kopi', name: 'Kopi Susu', price: 18000 },
  { id: 'roti', name: 'Roti Bakar', price: 15000 },
];

function formatRp(n: number) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

interface PosAutoSimulatorProps {
  onOpenDemo: () => void;
}

export function PosAutoSimulator({ onOpenDemo }: PosAutoSimulatorProps) {
  const [paused, setPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const [view, setView] = useState<SimView>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [qrisPaid, setQrisPaid] = useState(false);

  // Cursor state (percentage coordinates inside the sim body)
  const [cursor, setCursor] = useState<{ x: string; y: string; visible: boolean }>({
    x: '78%',
    y: '80%',
    visible: true,
  });
  const [pressing, setPressing] = useState(false);
  const [activeTarget, setActiveTarget] = useState<
    'none' | 'user' | 'pass' | 'loginBtn' | 'kopi' | 'roti' | 'payBtn'
  >('none');

  useEffect(() => {
    if (paused) return;

    const timers: number[] = [];
    const wait = (ms: number, fn: () => void) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };

    const runSequence = () => {
      // Reset to Login View
      setView('login');
      setUsername('');
      setPassword('');
      setCart([]);
      setQrisPaid(false);
      setActiveTarget('none');
      setPressing(false);
      setCursor({ x: '78%', y: '78%', visible: true });

      // Move cursor to Username & type "admin"
      wait(450, () => setCursor({ x: '50%', y: '37%', visible: true }));
      wait(1050, () => {
        setPressing(true);
        setActiveTarget('user');
      });
      wait(1220, () => setPressing(false));

      const userStr = 'admin';
      userStr.split('').forEach((_, i) => {
        wait(1320 + i * 95, () => setUsername(userStr.slice(0, i + 1)));
      });

      // Move cursor to Password & type dots
      wait(1950, () => setCursor({ x: '50%', y: '56%', visible: true }));
      wait(2500, () => {
        setPressing(true);
        setActiveTarget('pass');
      });
      wait(2660, () => setPressing(false));

      const passDots = '••••••';
      passDots.split('').forEach((_, i) => {
        wait(2750 + i * 85, () => setPassword(passDots.slice(0, i + 1)));
      });

      // Move cursor to "Masuk Kasir" & click
      wait(3400, () => setCursor({ x: '50%', y: '75%', visible: true }));
      wait(3950, () => {
        setPressing(true);
        setActiveTarget('loginBtn');
      });
      wait(4150, () => {
        setPressing(false);
        setActiveTarget('none');
        setView('pos');
      });

      // Click Kopi Susu
      wait(4850, () => setCursor({ x: '17%', y: '44%', visible: true }));
      wait(5450, () => {
        setPressing(true);
        setActiveTarget('kopi');
      });
      wait(5640, () => {
        setPressing(false);
        setActiveTarget('none');
        setCart([{ id: 'kopi', name: 'Kopi Susu', price: 18000, qty: 1 }]);
      });

      // Click Roti Bakar
      wait(6150, () => setCursor({ x: '42%', y: '44%', visible: true }));
      wait(6750, () => {
        setPressing(true);
        setActiveTarget('roti');
      });
      wait(6940, () => {
        setPressing(false);
        setActiveTarget('none');
        setCart([
          { id: 'kopi', name: 'Kopi Susu', price: 18000, qty: 1 },
          { id: 'roti', name: 'Roti Bakar', price: 15000, qty: 1 },
        ]);
      });

      // Click "Bayar QRIS"
      wait(7550, () => setCursor({ x: '80%', y: '84%', visible: true }));
      wait(8150, () => {
        setPressing(true);
        setActiveTarget('payBtn');
      });
      wait(8360, () => {
        setPressing(false);
        setActiveTarget('none');
        setCursor((c) => ({ ...c, visible: false }));
        setView('qris');
      });

      // QRIS detected LUNAS
      wait(9950, () => setQrisPaid(true));

      // Show Receipt overlay
      wait(10800, () => setView('receipt'));

      // Loop again seamlessly
      wait(13800, () => runSequence());
    };

    runSequence();

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [paused, cycleKey]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="flex flex-col">
      {/* Top Meta Bar */}
      <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <div className="flex min-w-0 items-center gap-1.5 font-mono-tabular">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[var(--accent-green)]" />
          <span className="truncate">demomesinkasir.erbea.id</span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPaused((p) => !p);
            }}
            aria-label={paused ? 'Putar animasi kasir' : 'Jeda animasi kasir'}
            title={paused ? 'Putar animasi' : 'Jeda animasi'}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--glass-border-soft)] bg-white/60 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] dark:bg-white/10"
          >
            {paused ? <Play className="h-3 w-3 fill-current" /> : <Pause className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPaused(false);
              setCycleKey((k) => k + 1);
            }}
            aria-label="Ulangi animasi kasir"
            title="Ulangi animasi"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--glass-border-soft)] bg-white/60 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] dark:bg-white/10"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Simulated Browser Screen */}
      <div
        role="button"
        tabIndex={0}
        onClick={onOpenDemo}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDemo();
          }
        }}
        aria-label="Buka demo mesin kasir ERBEA.ID"
        className="cursor-pointer overflow-hidden rounded-2xl border border-[var(--surface-sub-border)] bg-[var(--surface-stage)] shadow-inner"
      >
        {/* Browser Chrome Header */}
        <div className="flex items-center gap-2 border-b border-[var(--glass-border-soft)] bg-white/75 px-3 py-2 dark:bg-slate-900/80">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <div className="ml-1 flex-1 truncate rounded-md bg-black/5 px-2.5 py-0.5 font-mono-tabular text-[10px] text-[var(--text-muted)] dark:bg-white/10">
            https://demomesinkasir.erbea.id
          </div>
        </div>

        {/* Fixed-Height Animated Stage (Zero Layout Shift) */}
        <div className="relative h-[268px] w-full overflow-hidden select-none">
          {/* Animated Pointer Cursor */}
          <motion.div
            aria-hidden="true"
            animate={{
              left: cursor.x,
              top: cursor.y,
              opacity: cursor.visible ? 1 : 0,
              scale: pressing ? 0.84 : 1,
            }}
            transition={{
              left: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              top: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.2 },
              scale: { duration: 0.12 },
            }}
            className="pointer-events-none absolute z-30 -translate-x-1 -translate-y-1 drop-shadow-md"
          >
            {pressing && (
              <motion.span
                initial={{ scale: 0.4, opacity: 0.9 }}
                animate={{ scale: 2.1, opacity: 0 }}
                transition={{ duration: 0.38 }}
                className="absolute -left-2 -top-2 h-6 w-6 rounded-full bg-sky-500/45 dark:bg-amber-400/50"
              />
            )}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinejoin="round"
            >
              <path d="M4 3l7.2 17 2.4-6.4L20 11.2 4 3z" />
            </svg>
          </motion.div>

          <AnimatePresence mode="wait">
            {/* VIEW 0: LOGIN */}
            {view === 'login' && (
              <motion.div
                key="login"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-100/80 via-white/60 to-blue-100/70 p-4 dark:from-slate-900 dark:via-slate-800/80 dark:to-slate-950"
              >
                <div className="w-full max-w-[235px] rounded-2xl border border-white/80 bg-white/90 p-4 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-slate-900/90">
                  <div className="text-center text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
                    ERBEA.ID
                  </div>
                  <div className="mt-3 space-y-2.5">
                    <div>
                      <div className="mb-1 text-[9px] font-bold tracking-wider text-[var(--text-muted)]">
                        PENGGUNA
                      </div>
                      <div
                        className={`flex h-8 items-center rounded-lg border px-2.5 font-mono-tabular text-xs font-semibold text-[var(--text-primary)] transition-colors ${
                          activeTarget === 'user'
                            ? 'border-sky-500 bg-sky-50/70 dark:border-amber-400 dark:bg-amber-400/10'
                            : 'border-slate-200 bg-slate-50 dark:border-white/15 dark:bg-white/5'
                        }`}
                      >
                        <span>{username}</span>
                        {activeTarget === 'user' && (
                          <span className="ml-0.5 inline-block h-3.5 w-[1.5px] animate-pulse bg-sky-600 dark:bg-amber-400" />
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-[9px] font-bold tracking-wider text-[var(--text-muted)]">
                        KATA SANDI
                      </div>
                      <div
                        className={`flex h-8 items-center rounded-lg border px-2.5 font-mono-tabular text-xs font-bold tracking-widest text-[var(--text-primary)] transition-colors ${
                          activeTarget === 'pass'
                            ? 'border-sky-500 bg-sky-50/70 dark:border-amber-400 dark:bg-amber-400/10'
                            : 'border-slate-200 bg-slate-50 dark:border-white/15 dark:bg-white/5'
                        }`}
                      >
                        <span>{password}</span>
                        {activeTarget === 'pass' && (
                          <span className="ml-0.5 inline-block h-3.5 w-[1.5px] animate-pulse bg-sky-600 dark:bg-amber-400" />
                        )}
                      </div>
                    </div>
                    <div
                      className={`mt-1 flex h-8 w-full items-center justify-center rounded-lg text-[11px] font-bold text-white transition-transform ${
                        activeTarget === 'loginBtn' ? 'scale-95' : 'scale-100'
                      } bg-gradient-to-r from-sky-600 to-blue-600 dark:from-red-500 dark:to-red-600`}
                    >
                      Masuk Kasir
                    </div>
                  </div>
                  <p className="mt-2.5 text-center text-[8.5px] font-medium text-[var(--text-muted)]">
                    Lupa Sandi? OTP otomatis via email resmi
                  </p>
                </div>
              </motion.div>
            )}

            {/* VIEW 1: POS CASHIER */}
            {view === 'pos' && (
              <motion.div
                key="pos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid h-full grid-cols-12 bg-gradient-to-br from-sky-50/90 to-white/95 dark:from-slate-900 dark:to-slate-950"
              >
                {/* Left Products Grid */}
                <div className="col-span-7 flex flex-col p-3">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-[var(--text-primary)]">
                      Daftar Produk
                    </span>
                    <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                      Pure Online
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {PRODUCTS.map((p) => {
                      const inCart = cart.some((c) => c.id === p.id);
                      const isHit = activeTarget === p.id;
                      return (
                        <div
                          key={p.id}
                          className={`rounded-xl border p-2.5 transition-all duration-150 ${
                            isHit
                              ? 'scale-95 border-sky-500 bg-sky-100/90 shadow-sm dark:border-amber-400 dark:bg-amber-400/20'
                              : inCart
                                ? 'border-sky-400/60 bg-white shadow-sm dark:border-amber-400/40 dark:bg-slate-800/90'
                                : 'border-slate-200/80 bg-white/85 dark:border-white/10 dark:bg-white/5'
                          }`}
                        >
                          <div className="text-[10.5px] font-bold text-[var(--text-primary)]">
                            {p.name}
                          </div>
                          <div className="mt-0.5 font-mono-tabular text-[10px] font-semibold text-[var(--accent-blue-deep)]">
                            {formatRp(p.price)}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-auto rounded-lg bg-black/5 px-2.5 py-2 text-[9px] text-[var(--text-muted)] dark:bg-white/5">
                    Barcode scanner USB/Bluetooth &amp; suara aktif
                  </div>
                </div>

                {/* Right Active Cart */}
                <div className="col-span-5 flex flex-col justify-between border-l border-[var(--glass-border-soft)] bg-white/70 p-3 dark:bg-slate-900/75">
                  <div>
                    <div className="mb-2 text-[10.5px] font-extrabold text-[var(--text-primary)]">
                      Pesanan Aktif
                    </div>

                    {cart.length === 0 ? (
                      <div className="py-8 text-center text-[9.5px] text-[var(--text-muted)]">
                        Pilih produk di kiri
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {cart.map((c) => (
                          <motion.div
                            key={c.id}
                            initial={{ opacity: 0, x: 8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center justify-between gap-1 rounded-lg bg-sky-50/80 px-2 py-1.5 text-[9.5px] dark:bg-white/10"
                          >
                            <span className="truncate font-semibold text-[var(--text-primary)]">
                              {c.name} x{c.qty}
                            </span>
                            <span className="shrink-0 font-mono-tabular font-bold text-[var(--text-secondary)]">
                              {formatRp(c.price)}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="mb-2 space-y-1 border-t border-[var(--glass-border-soft)] pt-2 text-[10px]">
                      <div className="flex justify-between text-[var(--text-muted)]">
                        <span>Subtotal</span>
                        <span className="font-mono-tabular">{formatRp(total)}</span>
                      </div>
                      <div className="flex justify-between font-extrabold text-[var(--text-primary)]">
                        <span>Total</span>
                        <span className="font-mono-tabular">{formatRp(total)}</span>
                      </div>
                    </div>

                    <div
                      className={`flex h-8 w-full items-center justify-center rounded-lg text-[10.5px] font-bold transition-transform ${
                        activeTarget === 'payBtn' ? 'scale-95' : 'scale-100'
                      } bg-amber-400/90 text-slate-900 dark:bg-amber-400`}
                    >
                      Bayar QRIS
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* VIEW 2: QRIS DINAMIS */}
            {view === 'qris' && (
              <motion.div
                key="qris"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex h-full w-full items-center justify-center bg-slate-950/20 p-4 backdrop-blur-sm"
              >
                <div className="w-full max-w-[215px] rounded-2xl border border-white/80 bg-white/95 p-4 text-center shadow-xl dark:border-white/20 dark:bg-slate-900">
                  <div className="text-xs font-extrabold text-[var(--text-primary)]">
                    QRIS Dinamis
                  </div>
                  <div className="mt-0.5 font-mono-tabular text-[11px] font-semibold text-[var(--text-muted)]">
                    Total otomatis: {formatRp(total || 33000)}
                  </div>

                  <div className="relative mx-auto my-3 flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                    <QrCode className="h-20 w-20 text-slate-900" strokeWidth={1.6} />
                    {!qrisPaid && (
                      <motion.div
                        aria-hidden="true"
                        animate={{ y: [-38, 38, -38] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="pointer-events-none absolute inset-x-1 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10b981]"
                      />
                    )}
                  </div>

                  <div
                    className={`text-[10.5px] font-bold ${
                      qrisPaid
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {qrisPaid
                      ? 'LUNAS · Suara Soundbox Aktif'
                      : 'Menunggu Scan Pelanggan...'}
                  </div>
                </div>
              </motion.div>
            )}

            {/* VIEW 3: THERMAL RECEIPT */}
            {view === 'receipt' && (
              <motion.div
                key="receipt"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full w-full items-center justify-center bg-slate-950/20 p-3 backdrop-blur-sm"
              >
                <div className="w-full max-w-[215px] rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-center font-mono-tabular text-[10px] text-slate-800 shadow-xl">
                  <div className="text-xs font-extrabold tracking-tight text-slate-950">
                    ERBEA.ID
                  </div>
                  <div className="text-[8.5px] text-slate-500">
                    demomesinkasir.erbea.id
                  </div>
                  <div className="my-2 border-t border-dashed border-slate-300" />
                  <div className="flex justify-between">
                    <span>Kopi Susu x1</span>
                    <span>Rp 18.000</span>
                  </div>
                  <div className="mt-1 flex justify-between">
                    <span>Roti Bakar x1</span>
                    <span>Rp 15.000</span>
                  </div>
                  <div className="my-2 border-t border-dashed border-slate-300" />
                  <div className="flex justify-between font-extrabold text-slate-950">
                    <span>TOTAL</span>
                    <span>Rp 33.000</span>
                  </div>
                  <div className="mt-0.5 flex justify-between text-slate-600">
                    <span>METODE</span>
                    <span>QRIS LUNAS</span>
                  </div>
                  <div className="my-2 border-t border-dashed border-slate-300" />
                  <div className="text-[9.5px] font-extrabold text-emerald-600">
                    TRANSAKSI BERHASIL
                  </div>
                  <div className="mt-1 text-[8px] font-bold text-sky-700">
                    LACI KASIR TERBUKA · SHARE WA SIAP
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
