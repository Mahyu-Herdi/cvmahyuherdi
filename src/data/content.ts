export type ModuleKey =
  | 'qris'
  | 'barcode'
  | 'fnb'
  | 'docs'
  | 'po'
  | 'hutang'
  | 'finance'
  | 'kios'
  | 'security';

export interface ShowcaseModule {
  key: ModuleKey;
  index: string;
  shortTitle: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  steps: string[];
  previewTitle: string;
  rows: [string, string][];
  highlightValue: string;
  highlightLabel: string;
}

export const SHOWCASE_MODULES: ShowcaseModule[] = [
  {
    key: 'qris',
    index: '01',
    shortTitle: 'QRIS Auto-Lunas & Soundbox',
    kicker: 'Pembayaran Tanpa Potongan MDR',
    title: 'QRIS Dinamis Auto-Lunas & Suara Soundbox Bahasa Indonesia',
    subtitle: 'Tanpa MDR, cek notif otomatis & suara nominal',
    description:
      'Upload QRIS statis toko sekali saja—sistem mengunci nominal tagihan di QR Code setiap transaksi tanpa biaya MDR payment gateway dan dana langsung masuk ke rekening toko tanpa menunggu H+1. Saat transfer masuk ke HP toko, fitur auto-deteksi notifikasi (MacroDroid) langsung menandai transaksi LUNAS dan membunyikan nada chime beserta suara nominal Bahasa Indonesia.',
    steps: [
      'Upload QRIS statis milik toko (Bank, GoPay, DANA, atau merchant lain) sekali saja.',
      'Kasir checkout, QRIS Dinamis terbit otomatis dengan nominal terkunci tanpa MDR gateway.',
      'Notifikasi transfer masuk di HP toko terbaca otomatis dan status langsung berubah LUNAS.',
      'Perangkat membunyikan chime dan membacakan nominal uang masuk dalam Bahasa Indonesia.',
    ],
    previewTitle: 'Simulasi QRIS Auto-Lunas & Soundbox',
    rows: [
      ['Biaya MDR Gateway', 'Rp 0 (Langsung Rekening Toko, Tanpa H+1)'],
      ['Nominal Tagihan', 'Rp 145.000 (Terkunci di QR Dinamis)'],
      ['Deteksi Notif HP', 'MacroDroid Webhook -> Status: LUNAS'],
      ['Suara Soundbox', '"Pembayaran QRIS Rp 145.000 Diterima"'],
    ],
    highlightValue: 'Rp 0 MDR',
    highlightLabel: 'Langsung masuk rekening toko',
  },
  {
    key: 'barcode',
    index: '02',
    shortTitle: 'Global Barcode & 2 Harga',
    kicker: 'Kasir Cepat & Multi-Kondisi',
    title: 'Global Barcode Scanner, Voice Feedback & 2 Kondisi Harga',
    subtitle: 'Scan di mana saja, suara & 2 kondisi stok',
    description:
      'Scanner fisik USB atau Bluetooth dapat langsung memindai kapan saja di layar kasir tanpa perlu klik kolom input terlebih dahulu, ditambah dukungan kamera HP/laptop. Sistem mengucapkan nama barang lewat suara dan mendukung 2 Kondisi Harga per produk (Eceran vs Grosir, Panas vs Dingin, Gr vs Kg) lengkap dengan resep potong stok masing-masing.',
    steps: [
      'Scan langsung memakai scanner USB/Bluetooth di mana saja atau kamera HP/laptop.',
      'Sistem membacakan nama produk lewat suara sehingga kasir fokus melayani pelanggan.',
      'Pilih Kondisi 1 atau Kondisi 2 (Eceran/Grosir atau Panas/Dingin) sesuai barcode.',
      'Stok dan bahan baku terpotong otomatis mengikuti resep kondisi masing-masing.',
    ],
    previewTitle: 'Contoh Produk 2 Kondisi & Voice Barcode',
    rows: [
      ['Barcode #1 (Dingin)', '89910021 -> Suara: "Kopi Aren Dingin"'],
      ['Harga & Resep #1', 'Rp 18.000 · Potong Espresso + Susu + Es'],
      ['Barcode #2 (Botol 1L)', '89910022 -> Suara: "Kopi Aren 1 Liter"'],
      ['Harga & Resep #2', 'Rp 75.000 · Potong Resep 1L Mandiri'],
    ],
    highlightValue: '2 Kondisi',
    highlightLabel: 'Barcode & resep potong stok terpisah',
  },
  {
    key: 'fnb',
    index: '03',
    shortTitle: 'Meja & Dapur Delta Order',
    kicker: 'Operasional Resto, Kafe & Bar',
    title: 'Manajemen Meja Real-Time & Cetak Dapur Hanya Item Tambahan',
    subtitle: 'Tagihan meja aktif & cetak Delta Order',
    description:
      'Kelola Dine-In dan Takeaway dengan pantauan real-time Total Tagihan Belum Terbayar, Estimasi Modal (HPP) keluar, dan Potensi Laba Kotor tiap meja. Ketika tamu menambah menu di tengah makan, Printer Dapur atau Bar otomatis mencetak hanya item tambahan baru tanpa mencetak ulang pesanan lama.',
    steps: [
      'Pilih Meja/Lokasi (Dine-In atau Takeaway) dan pantau total tagihan serta estimasi HPP.',
      'Pesanan awal otomatis tercetak ke Printer Dapur dan Printer Bar sesuai kategori menu.',
      'Saat tamu tambah menu, sistem mencetak Delta Order: hanya item tambahan baru saja.',
      'Barista dan koki bekerja tenang tanpa mengulang pesanan yang sudah disajikan.',
    ],
    previewTitle: 'Pantauan Meja & Delta Order Dapur',
    rows: [
      ['Meja / Lokasi', 'Meja 08 (Dine-In) · Waiter: Dika'],
      ['Tagihan Meja', 'Belum Bayar: Rp 165.000 · Est. HPP: Rp 74.000'],
      ['Potensi Laba Kotor', 'Rp 91.000 (Terpantau Real-Time)'],
      ['Cetak Dapur (Update)', 'Item Baru: Kentang Goreng x2 (Delta)'],
    ],
    highlightValue: 'Delta Only',
    highlightLabel: 'Hanya item tambahan ke dapur/bar',
  },
  {
    key: 'docs',
    index: '04',
    shortTitle: 'Dokumen A4 & PO Supplier',
    kicker: 'ERP Mini & Administrasi Resmi',
    title: '6 Dokumen Bisnis A4 Resmi, Manajemen Supplier & Share WA',
    subtitle: 'Invoice, Surat Jalan, BAST, RAB Pagu & Supplier',
    description:
      'Terbitkan dokumen bisnis A4 resmi siap PDF, Cetak, dan Share WA langsung ke nomor pelanggan: Invoice lengkap Terbilang Rupiah, DP/Termin, PPN dan rekening; Surat Jalan & BAST; Terima Barang; serta Surat Pesanan & RAB Pagu Anggaran. Dilengkapi Manajemen Supplier dan PO Bahan Baku dengan stok otomatis.',
    steps: [
      'Buat Invoice, Surat Jalan, BAST, Terima Barang, Surat Pesanan, atau RAB Pagu Anggaran.',
      'Catat PO pembelian bahan ke Supplier lengkap dengan info rekening dan penerimaan stok.',
      'Bayar cicilan atau lunas ke Supplier disertai upload foto bukti transfer rapi.',
      'Kirim dokumen lewat Share WA langsung ke nomor pelanggan tanpa salah kirim.',
    ],
    previewTitle: 'Dokumen A4 & PO Supplier Terintegrasi',
    rows: [
      ['Invoice A4', 'Terbilang · DP/Termin · PPN 11% · Rekening'],
      ['Surat Jalan & BAST', 'Pengiriman & Berita Acara Serah Terima'],
      ['RAB & Surat Pesanan', 'Pagu Anggaran + Tanggal Pakai & Antar'],
      ['PO Supplier & Stok', 'Terima Barang (+Stok Otomatis) + Bukti TF'],
    ],
    highlightValue: '6 Format A4',
    highlightLabel: 'Siap PDF, cetak & Share WhatsApp',
  },
  {
    key: 'finance',
    index: '05',
    shortTitle: 'Akuntansi, Prive & ROI',
    kicker: 'Keuangan Bisnis Riil',
    title: 'Beban Tetap per Porsi, Prive Pemilik, Mutasi Stok & ROI',
    subtitle: 'Penyusutan aset, balik modal & PDF Menu',
    description:
      'Kalkulator Penyusutan Aset ditambah Biaya Operasional Bulanan dibagi target jual menghasilkan Beban Tetap per Porsi yang otomatis masuk HPP menu. Laporan keuangan memisahkan Kas Laci Riil, HPP Bahan, Catatan Prive Pemilik, Total Modal, hingga ROI balik modal.',
    steps: [
      'Hitung Penyusutan Alat + Biaya Ops Bulanan menjadi Beban Tetap per Porsi di HPP.',
      'Catat Prive Pemilik terpisah agar laporan laba operasional toko tetap akurat.',
      'Pantau Rekap Mutasi Stok (awal, masuk, keluar, nilai aset sisa) dan ekspor PDF.',
      'Evaluasi ROI balik modal, Snapshot Laba per transaksi, dan PDF Performa Menu.',
    ],
    previewTitle: 'Ringkasan Akuntansi Riil & ROI Toko',
    rows: [
      ['Beban Tetap / Porsi', 'Rp 1.450/porsi (Otomatis Masuk HPP)'],
      ['Kas Riil & Prive', 'Kas: Rp 14.850.000 · Prive: Rp 2.000.000'],
      ['Aset Stok Tersisa', 'Rp 18.420.000 (Export PDF Siap)'],
      ['Modal & Status ROI', 'Modal Rp 45 Jt · ROI: 68% Balik Modal'],
    ],
    highlightValue: '68% ROI',
    highlightLabel: 'Laba riil terpisah dari prive pemilik',
  },
  {
    key: 'kios',
    index: '06',
    shortTitle: 'Mode Kios & Poster Promo',
    kicker: 'Self-Order Tablet Depan Kasir',
    title: 'Mode Kios: Pelanggan Pesan Mandiri + Layar Poster Promo',
    subtitle: 'Pilih menu, metode bayar & Dine-In/Takeaway',
    description:
      'Ubah tablet di depan kasir menjadi layar pesan mandiri pelanggan. Tersedia slot upload poster promo, jadwal acara, atau menu baru yang tampil penuh sebelum pelanggan menyentuh layar. Begitu diklik, pelanggan memilih menu, quantity, metode pembayaran, serta Dine-In atau Takeaway dan order langsung masuk antrean kasir.',
    steps: [
      'Upload poster promo, info acara, atau menu baru ke slot poster Mode Kios.',
      'Saat layar idle, tablet menampilkan poster promosi secara penuh di depan kasir.',
      'Pelanggan tap layar lalu memilih menu, qty, metode bayar, dan Dine-In/Takeaway.',
      'Pesanan otomatis terkirim ke layar kasir utama untuk segera diproses.',
    ],
    previewTitle: 'Alur Mode Kios & Layar Poster Promo',
    rows: [
      ['Layar Awal (Idle)', 'Poster Promo / Acara / Menu Baru'],
      ['Pilihan Pelanggan', 'Menu · Quantity · Metode Pembayaran'],
      ['Tipe Layanan', 'Dine-In atau Takeaway'],
      ['Sinkron ke Kasir', 'Langsung Masuk Antrean Kasir Utama'],
    ],
    highlightValue: 'Self-Order',
    highlightLabel: 'Langsung terhubung ke meja kasir',
  },
];

export interface GalleryShowcaseItem {
  id: string;
  category: string;
  number: string;
  title: string;
  description: string;
  metric: string;
  href: string;
  accent: 'blue' | 'amber' | 'green' | 'red';
  image?: string;
}

export const GALLERY_ITEMS: GalleryShowcaseItem[] = [
  {
    id: 'art-qris',
    category: 'Pembayaran',
    number: '01',
    title: 'QRIS Dinamis Tanpa MDR & Soundbox Suara',
    description:
      'Panduan menyulap QRIS statis milik usaha menjadi QRIS Dinamis Auto-Lunas tanpa potongan MDR, dana langsung ke rekening toko, dan suara konfirmasi Bahasa Indonesia.',
    metric: 'Rp 0 Biaya MDR Gateway',
    href: '/artikel-qris-tanpa-mdr.html',
    accent: 'blue',
  },
  {
    id: 'art-hpp',
    category: 'Akuntansi Riil',
    number: '02',
    title: 'Cara Menghitung HPP & Beban Tetap per Porsi',
    description:
      'Rumus praktis memasukkan penyusutan alat usaha, sewa, listrik, dan gaji ke dalam Beban Tetap per Porsi agar harga jual menu tidak salah hitung.',
    metric: 'HPP Otomatis per Menu',
    href: '/artikel-hpp-beban-tetap.html',
    accent: 'amber',
  },
  {
    id: 'art-prive',
    category: 'Keuangan & ROI',
    number: '03',
    title: 'Memisahkan Prive Pemilik & Menghitung ROI',
    description:
      'Strategi menjaga kas operasional tetap sehat dengan mencatat penarikan pribadi terpisah dari beban usaha sekaligus memantau progres balik modal.',
    metric: 'Kas Riil & Balik Modal',
    href: '/artikel-pisah-prive-roi.html',
    accent: 'green',
  },
  {
    id: 'art-po',
    category: 'ERP Mini & B2B',
    number: '04',
    title: 'Pre-Order 14 Hari & 6 Dokumen Resmi A4',
    description:
      'Menangani pesanan terjadwal hingga dua minggu, DP bertahap, manajemen supplier, hingga cetak Invoice PPN, Surat Jalan, BAST, dan RAB Pagu Anggaran.',
    metric: '6 Template A4 Resmi',
    href: '/artikel-po-dokumen-a4.html',
    accent: 'blue',
  },
  {
    id: 'art-audit',
    category: 'Keamanan Kasir',
    number: '05',
    title: 'Audit Soft-Delete Anti-Kecurangan Kasir',
    description:
      'Menutup celah penghapusan nota diam-diam dengan jejak "Dihapus Kasir" lengkap nama petugas dan jam kejadian, restore satu klik, dan pengembalian stok otomatis.',
    metric: 'Jejak Audit Lengkap',
    href: '/artikel-audit-anti-kecurangan.html',
    accent: 'red',
  },
  {
    id: 'art-bt',
    category: 'Hardware & Kios',
    number: '06',
    title: 'Printer Thermal Web Bluetooth & Mode Kios',
    description:
      'Mencetak struk 58mm/80mm langsung dari browser tanpa aplikasi berbayar, auto cash drawer kick (Pin 2/5), serta layar self-order pelanggan dengan poster promo.',
    metric: 'Web Bluetooth 58/80mm',
    href: '/artikel-printer-bluetooth-kios.html',
    accent: 'amber',
  },
  {
    id: 'guide-all',
    category: 'Pusat Edukasi',
    number: '07',
    title: 'Panduan Lengkap Operasional UMKM Digital',
    description:
      'Kumpulan dokumentasi langkah demi langkah mulai dari penyiapan subdomain toko, input produk 2 kondisi harga, hingga instalasi PWA White-Label.',
    metric: 'Akses Gratis & Terbuka',
    href: '/panduan.html',
    accent: 'green',
  },
];

export interface SegmentItem {
  id: string;
  title: string;
  description: string;
  icon: 'retail' | 'fnb' | 'logistics' | 'coop';
}

export const SEGMENTS: SegmentItem[] = [
  {
    id: 'retail',
    title: 'Minimarket & Retail',
    description:
      'Global Barcode Scanner USB/Bluetooth & kamera dengan suara penyebut barang, 2 kondisi harga (Eceran/Grosir, Gr/Kg), QRIS Soundbox auto-lunas tanpa MDR, hingga PO Supplier otomatis tambah stok.',
    icon: 'retail',
  },
  {
    id: 'fnb',
    title: 'Restoran, Kafe & Bar (FnB)',
    description:
      'Meja Berjalan, Mode Kios & Dapur Delta Order: pelanggan pesan mandiri lewat tablet lengkap slot poster promo, cetak dapur hanya item tambahan baru, 2 kondisi (Panas/Dingin) + resep, dan Beban Tetap per Porsi.',
    icon: 'fnb',
  },
  {
    id: 'logistics',
    title: 'Gudang Logistik & Jasa',
    description:
      'ERP Mini lengkap: PO terjadwal 14 hari, Manajemen Supplier, 6 dokumen A4 (Invoice Terbilang/PPN, Surat Jalan, BAST, Terima Barang, SP, RAB Pagu Anggaran), serta 4 Template Struk industri.',
    icon: 'logistics',
  },
  {
    id: 'coop',
    title: 'Koperasi & Yayasan',
    description:
      'Transparan & anti-kecurangan dengan Audit Soft-Delete kasir, Prive terpisah, Rekap Mutasi Stok, Kontrol Net Fisik Stok vs Kasbon, hingga laporan ROI balik modal di PWA White-Label lembaga sendiri.',
    icon: 'coop',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Apakah harus membeli mesin kasir atau barcode scanner khusus?',
    answer:
      'Tidak wajib. ERBEA.ID berjalan langsung lewat browser di laptop, PC, tablet, maupun HP dengan kamera untuk scan barcode. Jika toko sudah memakai scanner fisik USB/Bluetooth, sistem mendukung Global Barcode Scanner lengkap dengan suara penyebut nama produk, serta Printer Thermal 58mm/80mm via Web Bluetooth tanpa aplikasi berbayar.',
  },
  {
    question: 'Bagaimana sistem laporan keuangan, Beban Tetap per Porsi, Prive, dan ROI bekerja?',
    answer:
      'Kalkulator Penyusutan Aset & Beban Tetap per Porsi membagi penyusutan alat ditambah biaya operasional bulanan terhadap target penjualan agar otomatis masuk HPP menu. Sistem memisahkan Kas Laci Riil, HPP Bahan Terjual, Catatan Prive Pemilik, Total Modal (Aset + Bahan), hingga ROI balik modal, dilengkapi Rekap Mutasi Stok detail serta ekspor grafik & PDF.',
  },
  {
    question: 'Apakah uang QRIS ditampung dulu? Bagaimana cara kerja Auto-Lunas & Soundbox suara?',
    answer:
      'Tidak ditampung dan tanpa biaya MDR payment gateway. Cukup upload QRIS statis milik usaha Anda sekali saja—sistem mengunci nominal tagihan di QR Code dan dana langsung masuk ke rekening toko tanpa menunggu H+1. Saat transfer masuk ke HP toko, fitur Auto-Deteksi Notifikasi (MacroDroid) menandai transaksi LUNAS dan membacakan nominal dalam Bahasa Indonesia.',
  },
  {
    question: 'Bagaimana cara ERBEA.ID mencegah kecurangan kasir yang menghapus transaksi diam-diam?',
    answer:
      'Dilengkapi Audit Soft-Delete Anti-Hapus Diam-Diam. Jika akun Kasir menghapus transaksi atau kasbon, data tidak langsung lenyap melainkan berubah status menjadi "Dihapus Kasir" lengkap dengan nama kasir dan jam penghapusan. Admin dapat memfilter log ini, memulihkan (Restore), atau menghapus permanen dengan pengembalian stok & kas otomatis.',
  },
  {
    question: 'Apakah cetak struk Bluetooth & buka laci kasir butuh aplikasi berbayar?',
    answer:
      'Tidak perlu aplikasi berbayar. ERBEA.ID mendukung printer thermal 58mm/80mm langsung dari browser via Web Bluetooth dengan 4 Template Struk Industri (Retail, F&B/Resto, Gudang, Jasa) dan perintah Auto Cash Drawer Kick (Pin 2 / Pin 5).',
  },
  {
    question: 'Apakah mesin kasir ERBEA.ID berjalan offline atau harus pure online?',
    answer:
      'Sistem berjalan Pure Online Real-Time (memerlukan koneksi internet aktif dan belum mendukung mode offline). Arsitektur ini menjaga seluruh transaksi, stok, dan laporan antar perangkat selalu sinkron terpusat tanpa bentrok cache lokal, dengan kompresi data yang ringan sehingga hemat kuota.',
  },
  {
    question: 'Bagaimana cara kerja Mode Kios dan slot upload poster promo di depan kasir?',
    answer:
      'Pada Mode Kios, tablet di depan kasir menampilkan poster promo, acara, atau menu baru yang Anda upload sebelum pelanggan menyentuh layar. Saat pelanggan mulai memesan, mereka bisa langsung memilih menu, quantity, metode pembayaran, tipe pesanan, serta Dine-In atau Takeaway secara mandiri—dan pesanan otomatis masuk ke layar kasir.',
  },
  {
    question: 'Bagaimana cara mencoba demo dengan nama toko saya sendiri?',
    answer:
      'Klik tombol "Coba Demo" di bagian atas halaman, masukkan nama subdomain usaha Anda (contoh: kedaikopi), lalu buka alamat demo toko untuk langsung mencoba seluruh fitur secara gratis.',
  },
];

export interface SearchEntry {
  title: string;
  desc: string;
  href: string;
  category: string;
  keywords: string;
}

export const SMART_SEARCH_ENTRIES: SearchEntry[] = [
  {
    title: 'QRIS Dinamis Auto-Lunas & Soundbox',
    desc: 'Tanpa MDR payment gateway, deteksi notifikasi otomatis & suara Bahasa Indonesia.',
    href: '#showcase-pin',
    category: 'Fitur',
    keywords: 'qris soundbox suara mdr notif macrodroid transfer lunas',
  },
  {
    title: 'Global Barcode Scanner & 2 Kondisi Harga',
    desc: 'Scan USB/Bluetooth/Kamera di mana saja dengan voice feedback & resep mandiri.',
    href: '#showcase-pin',
    category: 'Fitur',
    keywords: 'barcode scan suara grosir eceran panas dingin gram kg',
  },
  {
    title: 'Meja Berjalan & Printer Dapur Delta Order',
    desc: 'Tagihan meja Dine-In/Takeaway real-time dan cetak dapur hanya item tambahan.',
    href: '#showcase-pin',
    category: 'Resto',
    keywords: 'meja dapur resto kafe bar delta order dine in takeaway',
  },
  {
    title: '6 Dokumen A4 & PO Supplier',
    desc: 'Invoice PPN/Terbilang, Surat Jalan, BAST, Terima Barang, SP & RAB Pagu.',
    href: '#showcase-pin',
    category: 'ERP Mini',
    keywords: 'invoice a4 surat jalan bast rab pagu supplier po pdf wa',
  },
  {
    title: 'Akuntansi Riil, Prive & ROI',
    desc: 'Penyusutan aset, Beban Tetap per Porsi, Mutasi Stok & progres balik modal.',
    href: '#showcase-pin',
    category: 'Keuangan',
    keywords: 'akuntansi hpp beban tetap prive roi balik modal mutasi stok',
  },
  {
    title: 'Mode Kios & Poster Promo',
    desc: 'Self-order di tablet depan kasir dengan slot upload poster promo & acara.',
    href: '#showcase-pin',
    category: 'Kios',
    keywords: 'kios kiosk self order poster promo tablet',
  },
  {
    title: 'Galeri Panduan & Artikel UMKM',
    desc: 'Koleksi panduan operasional QRIS, HPP, Prive, Audit & Printer Bluetooth.',
    href: '#galeri',
    category: 'Galeri',
    keywords: 'galeri artikel panduan edukasi blog tutorial',
  },
  {
    title: 'Direktur & Lead Developer (Mahyu Herdi)',
    desc: 'Konsultasi alur khusus, aktivasi toko, atau hubungi langsung via WhatsApp.',
    href: '#direktur',
    category: 'Kontak',
    keywords: 'mahyu herdi direktur developer whatsapp kontak email owner',
  },
  {
    title: 'Paket Akses Penuh (Semua Fitur Aktif)',
    desc: 'Tidak ada modul dikunci. Seluruh fitur aktif penuh sejak hari pertama.',
    href: '#paket',
    category: 'Paket',
    keywords: 'paket harga langganan aktivasi full fitur biaya',
  },
];
