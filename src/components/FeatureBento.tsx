import { motion } from 'framer-motion';
import {
  FileText,
  QrCode,
  CalendarClock,
  BarChart3,
  ScanBarcode,
  ShieldCheck,
} from 'lucide-react';

const BENTO_FEATURES = [
  {
    num: '01',
    title: 'ERP Mini: 6 Dokumen Bisnis A4, Supplier & Share WA',
    desc: 'Invoice (Terbilang Rupiah, DP/Termin, PPN & rekening), Surat Jalan, BAST, Terima Barang, Surat Pesanan & RAB Pagu Anggaran. Terintegrasi dengan Manajemen Supplier & PO Bahan Baku.',
    Icon: FileText,
    span: 'md:col-span-2',
  },
  {
    num: '02',
    title: 'QRIS Dinamis Auto-Lunas & Soundbox',
    desc: 'Upload QRIS statis sekali saja—nominal terkunci tanpa biaya MDR payment gateway, dana langsung ke rekening toko, lengkap deteksi notif HP otomatis & suara Bahasa Indonesia.',
    Icon: QrCode,
    span: 'md:col-span-1',
  },
  {
    num: '03',
    title: 'PO Terjadwal 14 Hari & Kasbon Cicilan',
    desc: 'Diskon terpisah per tanggal PO, manajemen Meja Dine-In/Takeaway real-time, serta Buku Kasbon dengan upload bukti transfer & kontrol stok tertahan vs Net Fisik.',
    Icon: CalendarClock,
    span: 'md:col-span-1',
  },
  {
    num: '04',
    title: 'Akuntansi Bisnis Riil: Beban Tetap, Prive & ROI',
    desc: 'Hitung penyusutan alat + biaya bulanan menjadi Beban Tetap per Porsi di HPP menu. Pisahkan Kas Laci Riil, Prive Pemilik, Mutasi Stok, hingga progres ROI balik modal.',
    Icon: BarChart3,
    span: 'md:col-span-2',
  },
  {
    num: '05',
    title: 'Global Barcode Suara & 2 Kondisi Harga',
    desc: 'Scan USB/Bluetooth/Kamera di mana saja tanpa klik input, feedback suara nama barang, dan 2 Kondisi Harga mandiri (Eceran/Grosir, Panas/Dingin, Gr/Kg).',
    Icon: ScanBarcode,
    span: 'md:col-span-1',
  },
  {
    num: '06',
    title: 'Audit Soft-Delete Anti-Fraud & Web Bluetooth',
    desc: 'Hapus transaksi oleh kasir terekam lengkap nama & jam, bisa Restore & balik stok otomatis. Printer thermal 58/80mm via Web Bluetooth, Cash Drawer Kick & PWA White-Label.',
    Icon: ShieldCheck,
    span: 'md:col-span-2',
  },
];

export function FeatureBento() {
  return (
    <section id="fitur" className="px-3 py-10 sm:px-6 sm:py-14">
      <div className="glass-shell mx-auto max-w-[1200px] rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent-blue-deep)]">
              Fitur Unggulan
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Dirancang untuk Kecepatan Kasir &amp; Kerapian Administrasi
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Setiap modul bekerja langsung dari browser PC, tablet, maupun HP tanpa instalasi rumit.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {BENTO_FEATURES.map(({ num, title, desc, Icon, span }, i) => (
            <motion.article
              key={num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.35,
                delay: i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`glass-tile flex flex-col justify-between rounded-[24px] p-6 transition-transform duration-200 hover:-translate-y-0.5 ${span}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tabular text-xs font-bold text-[var(--accent-blue-deep)]">
                    {num}
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[var(--text-primary)]">
                    {title}
                  </h3>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-blue)]/10 text-[var(--accent-blue-deep)]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
