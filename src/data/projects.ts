// Data proyek. Urutan di sini = urutan tampil di beranda (web & mobile berselang-seling).
// Gambar ada di /public/projects/<slug>/. Case study ada di caseStudies.ts.

export type ScreenKind = "page" | "web" | "mobile" | "landscape" | "card" | "mobilepage";

export type Screen = {
  src: string;
  width: number;
  height: number;
  caption: string;
  kind: ScreenKind;
  /** Nama kelompok/alur di galeri, mis. "Aplikasi Kurir". */
  group: string;
};

export type Project = {
  slug: string;
  title: string;
  platform: "web" | "mobile";
  type: string;
  tagline: string;
  description: string;
  features: string[];
  theme: { bg: string; ink: string; accent: string };
  thumbnail: { src: string; width: number; height: number };
  screens: Screen[];
  /** Indeks layar (di `screens`) yang dipakai di komposisi mockup. */
  mockup: number[];
  moodboard?: { src: string; width: number; height: number };
  context?: string;
  role?: string;
  year?: string;
  tools?: string[];
};

export const PROJECTS: Project[] = [
{
  "slug": "yayasan-madinatul-ilmi",
  "title": "Yayasan Madinatul Ilmi",
  "platform": "web",
  "type": "Website · Lembaga Pendidikan",
  "tagline": "",
  "description": "Website lembaga pendidikan Islam terpadu dengan profil yayasan, cabang SMKI dan SMPI, serta berita kegiatan.",
  "features": [
    "Profil & Akreditasi",
    "Cabang SMKI & SMPI",
    "Berita & Testimoni"
  ],
  "theme": {
    "bg": "#0B4F18",
    "ink": "#FFFFFF",
    "accent": "#F5B731"
  },
  "thumbnail": {
    "src": "/projects/yayasan-madinatul-ilmi/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/yayasan-madinatul-ilmi/01-beranda.jpg",
      "width": 1440,
      "height": 7195,
      "caption": "Beranda",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/yayasan-madinatul-ilmi/02-cabang-smk.jpg",
      "width": 1440,
      "height": 4533,
      "caption": "Cabang SMK",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/yayasan-madinatul-ilmi/03-cabang-smp.jpg",
      "width": 1440,
      "height": 4533,
      "caption": "Cabang SMP",
      "kind": "page",
      "group": "Halaman Website"
    }
  ],
  "mockup": [
    0,
    1
  ]
},
{
  "slug": "smart-traceability-mbg",
  "title": "Smart Traceability MBG",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "",
  "description": "Pelacakan distribusi Makan Bergizi Gratis, dari pengiriman ompreng oleh SPPG sampai verifikasi menu di sekolah.",
  "features": [
    "Scan Barcode Ompreng",
    "Foto Bukti Pengiriman",
    "Verifikasi Menu"
  ],
  "theme": {
    "bg": "#EEF5F1",
    "ink": "#10241B",
    "accent": "#1E6B4E"
  },
  "thumbnail": {
    "src": "/projects/smart-traceability-mbg/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/smart-traceability-mbg/01-pilih-peran.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Pilih Peran",
      "kind": "mobile",
      "group": "Pilih Peran"
    },
    {
      "src": "/projects/smart-traceability-mbg/02-login-sppg.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Login SPPG",
      "kind": "mobile",
      "group": "Petugas SPPG"
    },
    {
      "src": "/projects/smart-traceability-mbg/03-validasi-login.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Validasi Login",
      "kind": "mobile",
      "group": "Petugas SPPG"
    },
    {
      "src": "/projects/smart-traceability-mbg/04-pilih-sekolah.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Pilih Sekolah",
      "kind": "mobile",
      "group": "Petugas SPPG"
    },
    {
      "src": "/projects/smart-traceability-mbg/05-siapkan-kamera.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Siapkan Kamera",
      "kind": "mobile",
      "group": "Petugas SPPG"
    },
    {
      "src": "/projects/smart-traceability-mbg/06-kode-ompreng-valid.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Kode Ompreng Valid",
      "kind": "mobile",
      "group": "Petugas SPPG"
    },
    {
      "src": "/projects/smart-traceability-mbg/07-foto-bukti-pengiriman.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Foto Bukti Pengiriman",
      "kind": "mobile",
      "group": "Petugas SPPG"
    },
    {
      "src": "/projects/smart-traceability-mbg/08-jumlah-ompreng.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Jumlah Ompreng",
      "kind": "mobile",
      "group": "Petugas SPPG"
    },
    {
      "src": "/projects/smart-traceability-mbg/09-login-guru.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Login Guru",
      "kind": "mobile",
      "group": "Guru / Wali Kelas"
    },
    {
      "src": "/projects/smart-traceability-mbg/10-presensi-masih-kosong.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Presensi Masih Kosong",
      "kind": "mobile",
      "group": "Guru / Wali Kelas"
    },
    {
      "src": "/projects/smart-traceability-mbg/11-daftar-hasil-scan.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Daftar Hasil Scan",
      "kind": "mobile",
      "group": "Guru / Wali Kelas"
    },
    {
      "src": "/projects/smart-traceability-mbg/12-verifikasi-menu-kelas.jpg",
      "width": 860,
      "height": 3644,
      "caption": "Verifikasi Menu Kelas",
      "kind": "mobile",
      "group": "Guru / Wali Kelas"
    },
    {
      "src": "/projects/smart-traceability-mbg/13-menu-kelas-foto-bukti.jpg",
      "width": 860,
      "height": 4090,
      "caption": "Menu Kelas & Foto Bukti",
      "kind": "mobile",
      "group": "Guru / Wali Kelas"
    },
    {
      "src": "/projects/smart-traceability-mbg/14-verifikasi-mandiri.jpg",
      "width": 860,
      "height": 1998,
      "caption": "Verifikasi Mandiri",
      "kind": "mobile",
      "group": "Siswa"
    },
    {
      "src": "/projects/smart-traceability-mbg/15-verifikasi-identitas.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Verifikasi Identitas",
      "kind": "mobile",
      "group": "Siswa"
    },
    {
      "src": "/projects/smart-traceability-mbg/16-verifikasi-menu.jpg",
      "width": 860,
      "height": 3644,
      "caption": "Verifikasi Menu",
      "kind": "mobile",
      "group": "Siswa"
    },
    {
      "src": "/projects/smart-traceability-mbg/17-menu-foto-bukti.jpg",
      "width": 860,
      "height": 3644,
      "caption": "Menu & Foto Bukti",
      "kind": "mobile",
      "group": "Siswa"
    }
  ],
  "mockup": [
    0,
    3,
    5,
    7,
    11
  ]
},
{
  "slug": "agel-langgeng",
  "title": "Agel Langgeng Company",
  "platform": "web",
  "type": "Website · Company Profile",
  "tagline": "",
  "description": "Website profil produsen permen dan biskuit sejak 1991, lengkap dengan katalog brand, jaringan distribusi, dan penghargaan.",
  "features": [
    "Katalog Brand & Produk",
    "Distribusi Global",
    "Awards & Sertifikat"
  ],
  "theme": {
    "bg": "#A0172A",
    "ink": "#FFFFFF",
    "accent": "#FFD0D5"
  },
  "thumbnail": {
    "src": "/projects/agel-langgeng/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/agel-langgeng/01-beranda.jpg",
      "width": 1440,
      "height": 4173,
      "caption": "Beranda",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/agel-langgeng/02-about-us.jpg",
      "width": 1440,
      "height": 5766,
      "caption": "About Us",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/agel-langgeng/03-our-brands.jpg",
      "width": 1440,
      "height": 2343,
      "caption": "Our Brands",
      "kind": "page",
      "group": "Halaman Website"
    }
  ],
  "mockup": [
    0,
    1
  ]
},
{
  "slug": "ar-metamorfosis-mahluk-hidup",
  "title": "AR Metamorfosis Mahluk Hidup",
  "platform": "mobile",
  "type": "AR Game · Media Pembelajaran",
  "tagline": "Game AR untuk siswa SD",
  "description": "Kenali siklus hidup kupu-kupu, katak, semut, dan lalat lewat AR, materi, dan kuis.",
  "features": [
    "Mode Game AR",
    "Kuis Interaktif",
    "Materi Pembelajaran"
  ],
  "theme": {
    "bg": "#2B98E8",
    "ink": "#FFFFFF",
    "accent": "#FFCF4A"
  },
  "thumbnail": {
    "src": "/projects/ar-metamorfosis-mahluk-hidup/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/01-splash-screen.jpg",
      "width": 932,
      "height": 430,
      "caption": "Splash Screen",
      "kind": "landscape",
      "group": "Menu & Tutorial"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/02-pilih-mode.jpg",
      "width": 932,
      "height": 430,
      "caption": "Pilih Mode",
      "kind": "landscape",
      "group": "Menu & Tutorial"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/03-tutorial-bermain.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Tutorial Bermain",
      "kind": "landscape",
      "group": "Menu & Tutorial"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/04-tutorial-mode-ar.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Tutorial Mode AR",
      "kind": "landscape",
      "group": "Menu & Tutorial"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/05-scan-barcode-kartu.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Scan Barcode Kartu",
      "kind": "landscape",
      "group": "Mode Game AR"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/06-info-mahluk-hidup.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Info Mahluk Hidup",
      "kind": "landscape",
      "group": "Mode Game AR"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/07-keluar-game.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Keluar Game",
      "kind": "landscape",
      "group": "Mode Game AR"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/08-pilih-topik-materi.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Pilih Topik Materi",
      "kind": "landscape",
      "group": "Materi & Kuis"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/09-materi-kupu-kupu.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Materi Kupu-Kupu",
      "kind": "landscape",
      "group": "Materi & Kuis"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/10-kuis-jawaban-salah.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Kuis: Jawaban Salah",
      "kind": "landscape",
      "group": "Materi & Kuis"
    },
    {
      "src": "/projects/ar-metamorfosis-mahluk-hidup/11-hasil-kuis.jpg",
      "width": 1398,
      "height": 645,
      "caption": "Hasil Kuis",
      "kind": "landscape",
      "group": "Materi & Kuis"
    }
  ],
  "mockup": [
    0,
    5,
    9
  ],
  "context": "Bagian dari proyek riset R&D Media Pembelajaran AR di Universitas Negeri Jakarta. Saya mendesain UI/UX game AR berbasis Unity, termasuk kartu game, kartu diorama, design system, dan kontennya, lalu menjalankan usability testing dan uji lapangan di SDN Palmeriam 01 dan SDN Tanah Tinggi 05.",
  "role": "UI/UX Designer",
  "year": "2026",
  "tools": [
    "Figma",
    "Adobe Illustrator",
    "Canva"
  ]
},
{
  "slug": "rubisold",
  "title": "Rubisold",
  "platform": "web",
  "type": "Website · Bank Sampah",
  "tagline": "",
  "description": "Website edukasi bank sampah untuk memantau data timbunan sampah, cek harga jual sampah, dan membaca tips daur ulang.",
  "features": [
    "Pantau Data Sampah",
    "Harga Jual Sampah",
    "Artikel & Tips Daur Ulang"
  ],
  "theme": {
    "bg": "#EAF6FD",
    "ink": "#1E2A22",
    "accent": "#1F8F36"
  },
  "thumbnail": {
    "src": "/projects/rubisold/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/rubisold/01-beranda.jpg",
      "width": 1440,
      "height": 6945,
      "caption": "Beranda",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/rubisold/02-informasi.jpg",
      "width": 1440,
      "height": 4804,
      "caption": "Informasi",
      "kind": "page",
      "group": "Halaman Website"
    }
  ],
  "mockup": [
    0,
    1
  ]
},
{
  "slug": "ar-bencana-alam",
  "title": "AR Penanggulangan Bencana Alam",
  "platform": "mobile",
  "type": "AR Game · Media Pembelajaran",
  "tagline": "Game AR untuk siswa SD",
  "description": "Belajar mitigasi gempa bumi, tsunami, dan gunung meletus lewat AR, materi, dan kuis.",
  "features": [
    "Mode Game AR",
    "Kuis Interaktif",
    "Materi Pembelajaran"
  ],
  "theme": {
    "bg": "#5FB8EA",
    "ink": "#FFFFFF",
    "accent": "#FFE08A"
  },
  "thumbnail": {
    "src": "/projects/ar-bencana-alam/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/ar-bencana-alam/01-splash-screen.jpg",
      "width": 932,
      "height": 430,
      "caption": "Splash Screen",
      "kind": "landscape",
      "group": "Menu"
    },
    {
      "src": "/projects/ar-bencana-alam/02-pilih-mode.jpg",
      "width": 932,
      "height": 430,
      "caption": "Pilih Mode",
      "kind": "landscape",
      "group": "Menu"
    },
    {
      "src": "/projects/ar-bencana-alam/03-mode-game-ar.jpg",
      "width": 932,
      "height": 430,
      "caption": "Mode Game AR",
      "kind": "landscape",
      "group": "Mode Game AR"
    },
    {
      "src": "/projects/ar-bencana-alam/04-pengaturan-game.jpg",
      "width": 932,
      "height": 430,
      "caption": "Pengaturan Game",
      "kind": "landscape",
      "group": "Mode Game AR"
    },
    {
      "src": "/projects/ar-bencana-alam/05-info-game-ar.jpg",
      "width": 932,
      "height": 430,
      "caption": "Info Game AR",
      "kind": "landscape",
      "group": "Mode Game AR"
    },
    {
      "src": "/projects/ar-bencana-alam/06-materi.jpg",
      "width": 932,
      "height": 430,
      "caption": "Materi",
      "kind": "landscape",
      "group": "Materi & Kuis"
    },
    {
      "src": "/projects/ar-bencana-alam/07-pilih-kuis.jpg",
      "width": 932,
      "height": 430,
      "caption": "Pilih Kuis",
      "kind": "landscape",
      "group": "Materi & Kuis"
    },
    {
      "src": "/projects/ar-bencana-alam/08-kuis.jpg",
      "width": 932,
      "height": 430,
      "caption": "Kuis",
      "kind": "landscape",
      "group": "Materi & Kuis"
    },
    {
      "src": "/projects/ar-bencana-alam/09-kuis-berikutnya.jpg",
      "width": 932,
      "height": 430,
      "caption": "Kuis Berikutnya",
      "kind": "landscape",
      "group": "Materi & Kuis"
    },
    {
      "src": "/projects/ar-bencana-alam/10-hasil-kuis.jpg",
      "width": 932,
      "height": 430,
      "caption": "Hasil Kuis",
      "kind": "landscape",
      "group": "Materi & Kuis"
    }
  ],
  "mockup": [
    0,
    4,
    7
  ],
  "context": "Bagian dari proyek riset R&D Media Pembelajaran AR di Universitas Negeri Jakarta. Saya mendesain UI/UX game AR berbasis Unity, termasuk kartu game, kartu diorama, design system, dan kontennya, lalu menjalankan usability testing dan uji lapangan di SDN Palmeriam 01 dan SDN Tanah Tinggi 05.",
  "role": "UI/UX Designer",
  "year": "2026",
  "tools": [
    "Figma",
    "Adobe Illustrator",
    "Canva"
  ]
},
{
  "slug": "redesign-gatesnfences",
  "title": "Redesign GatesNFences",
  "platform": "web",
  "type": "Website Redesign · E-Commerce",
  "tagline": "Custom Gates & Ornamental Fencing",
  "description": "Redesign toko online gerbang dan pagar custom, dari pencarian produk hingga detail produk dengan rating dan ulasan.",
  "features": [
    "Pencarian & Filter Produk",
    "Rating & Ulasan",
    "Quick Buy & Konsultasi"
  ],
  "theme": {
    "bg": "#F6E4E6",
    "ink": "#2A1A1D",
    "accent": "#9B1C2E"
  },
  "thumbnail": {
    "src": "/projects/redesign-gatesnfences/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/redesign-gatesnfences/01-beranda.jpg",
      "width": 1440,
      "height": 5085,
      "caption": "Beranda",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-gatesnfences/02-katalog-produk.jpg",
      "width": 1440,
      "height": 3310,
      "caption": "Katalog Produk",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-gatesnfences/03-detail-produk.jpg",
      "width": 1440,
      "height": 2441,
      "caption": "Detail Produk",
      "kind": "page",
      "group": "Halaman Website"
    }
  ],
  "mockup": [
    0,
    2
  ],
  "moodboard": {
    "src": "/projects/redesign-gatesnfences/moodboard.jpg",
    "width": 1800,
    "height": 1280
  }
},
{
  "slug": "cleva",
  "title": "Cleva",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "Bank Sampah Digital",
  "description": "Tukar sampah jadi Cleve Cash: pesan jemput sampah, pantau SmartBin, dan belanja barang daur ulang.",
  "features": [
    "Pesan Jemput Sampah",
    "Cleve Cash",
    "Cleve Shop"
  ],
  "theme": {
    "bg": "#1463F0",
    "ink": "#FFFFFF",
    "accent": "#FFFFFF"
  },
  "thumbnail": {
    "src": "/projects/cleva/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/cleva/01-splash-screen.jpg",
      "width": 430,
      "height": 932,
      "caption": "Splash Screen",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/02-onboarding.jpg",
      "width": 430,
      "height": 932,
      "caption": "Onboarding",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/03-masuk.jpg",
      "width": 430,
      "height": 932,
      "caption": "Masuk",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/04-beranda.jpg",
      "width": 430,
      "height": 942,
      "caption": "Beranda",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/05-monitor-smartbin.jpg",
      "width": 430,
      "height": 1182,
      "caption": "Monitor SmartBin",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/06-pesan-jemput-sampah.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pesan Jemput Sampah",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/07-scan-qr-smartbin.jpg",
      "width": 430,
      "height": 932,
      "caption": "Scan QR SmartBin",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/08-mencari-driver.jpg",
      "width": 430,
      "height": 932,
      "caption": "Mencari Driver",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/09-lacak-pesanan.jpg",
      "width": 430,
      "height": 932,
      "caption": "Lacak Pesanan",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/10-chat-driver.jpg",
      "width": 430,
      "height": 932,
      "caption": "Chat Driver",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/11-transaksi-berhasil.jpg",
      "width": 430,
      "height": 932,
      "caption": "Transaksi Berhasil",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/12-cleve-shop.jpg",
      "width": 430,
      "height": 932,
      "caption": "Cleve Shop",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/13-detail-produk.jpg",
      "width": 430,
      "height": 932,
      "caption": "Detail Produk",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/14-tukar-voucher.jpg",
      "width": 430,
      "height": 932,
      "caption": "Tukar Voucher",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/15-mystery-ball.jpg",
      "width": 430,
      "height": 932,
      "caption": "Mystery Ball",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/16-donasi.jpg",
      "width": 430,
      "height": 1103,
      "caption": "Donasi",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/17-profil.jpg",
      "width": 430,
      "height": 937,
      "caption": "Profil",
      "kind": "mobile",
      "group": "Aplikasi Pengguna"
    },
    {
      "src": "/projects/cleva/18-daftar-kurir.jpg",
      "width": 430,
      "height": 959,
      "caption": "Daftar Kurir",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/19-pendaftaran-selesai.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pendaftaran Selesai",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/20-beranda-kurir.jpg",
      "width": 430,
      "height": 932,
      "caption": "Beranda Kurir",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/21-pesanan-masuk.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pesanan Masuk",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/22-navigasi-ke-lokasi.jpg",
      "width": 430,
      "height": 932,
      "caption": "Navigasi ke Lokasi",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/23-konfirmasi-terima-sampah.jpg",
      "width": 430,
      "height": 932,
      "caption": "Konfirmasi Terima Sampah",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/24-orderan-selesai.jpg",
      "width": 430,
      "height": 932,
      "caption": "Orderan Selesai",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/25-pemasukan-pengeluaran.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pemasukan & Pengeluaran",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/26-aktivitas-pengantaran.jpg",
      "width": 430,
      "height": 932,
      "caption": "Aktivitas Pengantaran",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/cleva/27-panggilan-pelanggan.jpg",
      "width": 430,
      "height": 932,
      "caption": "Panggilan Pelanggan",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    }
  ],
  "mockup": [
    3,
    4,
    8,
    11,
    19
  ]
},
{
  "slug": "byd-arista-kalimalang",
  "title": "BYD Arista Kalimalang",
  "platform": "web",
  "type": "Website · Dealer Mobil Listrik",
  "tagline": "",
  "description": "Website dealer resmi untuk konsultasi, pemesanan, simulasi kredit, dan booking test drive mobil listrik.",
  "features": [
    "Katalog & Pencarian Mobil",
    "Booking Test Drive",
    "Konsultasi via WhatsApp"
  ],
  "theme": {
    "bg": "#14171D",
    "ink": "#FFFFFF",
    "accent": "#9AA3B2"
  },
  "thumbnail": {
    "src": "/projects/byd-arista-kalimalang/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/byd-arista-kalimalang/01-beranda.jpg",
      "width": 1440,
      "height": 6508,
      "caption": "Beranda",
      "kind": "page",
      "group": "Desktop"
    },
    {
      "src": "/projects/byd-arista-kalimalang/02-katalog-mobil.jpg",
      "width": 1440,
      "height": 2531,
      "caption": "Katalog Mobil",
      "kind": "page",
      "group": "Desktop"
    },
    {
      "src": "/projects/byd-arista-kalimalang/03-hasil-pencarian-kosong.jpg",
      "width": 1440,
      "height": 2631,
      "caption": "Hasil Pencarian Kosong",
      "kind": "page",
      "group": "Desktop"
    },
    {
      "src": "/projects/byd-arista-kalimalang/04-detail-mobil.jpg",
      "width": 1440,
      "height": 1625,
      "caption": "Detail Mobil",
      "kind": "page",
      "group": "Desktop"
    },
    {
      "src": "/projects/byd-arista-kalimalang/05-beranda-versi-mobile.jpg",
      "width": 600,
      "height": 7701,
      "caption": "Beranda Versi Mobile",
      "kind": "mobilepage",
      "group": "Mobile"
    }
  ],
  "mockup": [
    0,
    4
  ]
},
{
  "slug": "desia",
  "title": "Desia",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "Pendamping Pasien Demensia",
  "description": "Pantau kondisi, emosi, posisi tubuh, jadwal harian, hingga lokasi pasien demensia dari satu aplikasi.",
  "features": [
    "Status & Emosi Pasien",
    "Pengenalan Wajah",
    "Lacak Lokasi"
  ],
  "theme": {
    "bg": "#1C2738",
    "ink": "#FFFFFF",
    "accent": "#5FD6C9"
  },
  "thumbnail": {
    "src": "/projects/desia/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/desia/01-splash-screen.jpg",
      "width": 430,
      "height": 932,
      "caption": "Splash Screen",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/desia/02-onboarding.jpg",
      "width": 430,
      "height": 932,
      "caption": "Onboarding",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/desia/03-buat-akun.jpg",
      "width": 430,
      "height": 932,
      "caption": "Buat Akun",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/desia/04-kenalkan-pasien.jpg",
      "width": 430,
      "height": 932,
      "caption": "Kenalkan Pasien",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/05-data-pasien.jpg",
      "width": 430,
      "height": 932,
      "caption": "Data Pasien",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/06-kontak-darurat.jpg",
      "width": 430,
      "height": 932,
      "caption": "Kontak Darurat",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/07-integrasikan-rompi.jpg",
      "width": 430,
      "height": 932,
      "caption": "Integrasikan Rompi",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/08-scan-qr-rompi.jpg",
      "width": 430,
      "height": 932,
      "caption": "Scan QR Rompi",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/09-deteksi-wajah-sekitar.jpg",
      "width": 430,
      "height": 932,
      "caption": "Deteksi Wajah Sekitar",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/10-kenalkan-wajah-sekitar.jpg",
      "width": 430,
      "height": 932,
      "caption": "Kenalkan Wajah Sekitar",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/11-scan-wajah.jpg",
      "width": 430,
      "height": 932,
      "caption": "Scan Wajah",
      "kind": "mobile",
      "group": "Pendaftaran Pasien"
    },
    {
      "src": "/projects/desia/12-beranda.jpg",
      "width": 430,
      "height": 932,
      "caption": "Beranda",
      "kind": "mobile",
      "group": "Pemantauan & Peringatan"
    },
    {
      "src": "/projects/desia/13-lokasi-pasien.jpg",
      "width": 430,
      "height": 932,
      "caption": "Lokasi Pasien",
      "kind": "mobile",
      "group": "Pemantauan & Peringatan"
    },
    {
      "src": "/projects/desia/14-text-to-speech.jpg",
      "width": 430,
      "height": 932,
      "caption": "Text to Speech",
      "kind": "mobile",
      "group": "Pemantauan & Peringatan"
    },
    {
      "src": "/projects/desia/15-peringatan-risiko-jatuh.jpg",
      "width": 430,
      "height": 932,
      "caption": "Peringatan Risiko Jatuh",
      "kind": "mobile",
      "group": "Pemantauan & Peringatan"
    },
    {
      "src": "/projects/desia/16-peringatan-jantung-abnormal.jpg",
      "width": 430,
      "height": 932,
      "caption": "Peringatan Jantung Abnormal",
      "kind": "mobile",
      "group": "Pemantauan & Peringatan"
    },
    {
      "src": "/projects/desia/17-peringatan-lokasi-jauh.jpg",
      "width": 430,
      "height": 932,
      "caption": "Peringatan Lokasi Jauh",
      "kind": "mobile",
      "group": "Pemantauan & Peringatan"
    }
  ],
  "mockup": [
    6,
    11,
    12,
    14,
    13
  ]
},
{
  "slug": "novara-weather",
  "title": "Novara Weather",
  "platform": "web",
  "type": "Web Dashboard · UI/UX Design",
  "tagline": "",
  "description": "Dashboard cuaca dengan prakiraan per jam, statistik suhu, kualitas udara, dan lokasi tersimpan.",
  "features": [
    "Prakiraan per Jam",
    "Statistik Suhu",
    "Lokasi Tersimpan"
  ],
  "theme": {
    "bg": "#E6EBF2",
    "ink": "#13294B",
    "accent": "#5A6B85"
  },
  "thumbnail": {
    "src": "/projects/novara-weather/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/novara-weather/01-dashboard.jpg",
      "width": 1800,
      "height": 1325,
      "caption": "Dashboard",
      "kind": "web",
      "group": "Dashboard"
    },
    {
      "src": "/projects/novara-weather/02-lokasi-tersimpan.jpg",
      "width": 1800,
      "height": 1325,
      "caption": "Lokasi Tersimpan",
      "kind": "web",
      "group": "Lokasi"
    },
    {
      "src": "/projects/novara-weather/03-mencari-lokasi.jpg",
      "width": 1800,
      "height": 1325,
      "caption": "Mencari Lokasi",
      "kind": "web",
      "group": "Lokasi"
    },
    {
      "src": "/projects/novara-weather/04-lokasi-tidak-ditemukan.jpg",
      "width": 1800,
      "height": 1325,
      "caption": "Lokasi Tidak Ditemukan",
      "kind": "web",
      "group": "Lokasi"
    }
  ],
  "mockup": [
    0,
    1
  ],
  "moodboard": {
    "src": "/projects/novara-weather/moodboard.jpg",
    "width": 1800,
    "height": 1280
  }
},
{
  "slug": "intera",
  "title": "INTERA",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "Platform Belajar Interaktif",
  "description": "Belajar lewat video dengan transkrip otomatis, ringkasan AI, dan diskusi kelompok bersama teman.",
  "features": [
    "Transkrip Otomatis",
    "Ringkasan AI",
    "Diskusi Kelompok"
  ],
  "theme": {
    "bg": "#D2EEFB",
    "ink": "#0B3A57",
    "accent": "#1584C6"
  },
  "thumbnail": {
    "src": "/projects/intera/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/intera/01-splash-screen.jpg",
      "width": 430,
      "height": 932,
      "caption": "Splash Screen",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/intera/02-platform-belajar-inklusif.jpg",
      "width": 430,
      "height": 932,
      "caption": "Platform Belajar Inklusif",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/intera/03-komunikasi-lebih-mudah.jpg",
      "width": 430,
      "height": 932,
      "caption": "Komunikasi Lebih Mudah",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/intera/04-daftar-akun.jpg",
      "width": 430,
      "height": 932,
      "caption": "Daftar Akun",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/intera/05-kode-verifikasi.jpg",
      "width": 430,
      "height": 932,
      "caption": "Kode Verifikasi",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/intera/06-beranda.jpg",
      "width": 430,
      "height": 932,
      "caption": "Beranda",
      "kind": "mobile",
      "group": "Belajar dari Video"
    },
    {
      "src": "/projects/intera/07-upload-video.jpg",
      "width": 430,
      "height": 932,
      "caption": "Upload Video",
      "kind": "mobile",
      "group": "Belajar dari Video"
    },
    {
      "src": "/projects/intera/08-memproses-video.jpg",
      "width": 430,
      "height": 932,
      "caption": "Memproses Video",
      "kind": "mobile",
      "group": "Belajar dari Video"
    },
    {
      "src": "/projects/intera/09-video-transkrip.jpg",
      "width": 430,
      "height": 1357,
      "caption": "Video & Transkrip",
      "kind": "mobile",
      "group": "Belajar dari Video"
    },
    {
      "src": "/projects/intera/10-ringkasan-video.jpg",
      "width": 430,
      "height": 936,
      "caption": "Ringkasan Video",
      "kind": "mobile",
      "group": "Belajar dari Video"
    },
    {
      "src": "/projects/intera/11-ringkasan-ai.jpg",
      "width": 430,
      "height": 932,
      "caption": "Ringkasan AI",
      "kind": "mobile",
      "group": "Belajar dari Video"
    },
    {
      "src": "/projects/intera/12-kelas-live.jpg",
      "width": 430,
      "height": 932,
      "caption": "Kelas Live",
      "kind": "mobile",
      "group": "Belajar & Komunikasi Bersama"
    },
    {
      "src": "/projects/intera/13-transkrip-kelas.jpg",
      "width": 430,
      "height": 932,
      "caption": "Transkrip Kelas",
      "kind": "mobile",
      "group": "Belajar & Komunikasi Bersama"
    },
    {
      "src": "/projects/intera/14-diskusi-kelompok.jpg",
      "width": 430,
      "height": 932,
      "caption": "Diskusi Kelompok",
      "kind": "mobile",
      "group": "Belajar & Komunikasi Bersama"
    },
    {
      "src": "/projects/intera/15-komunikasi-manual.jpg",
      "width": 430,
      "height": 932,
      "caption": "Komunikasi Manual",
      "kind": "mobile",
      "group": "Belajar & Komunikasi Bersama"
    },
    {
      "src": "/projects/intera/16-penerjemah-bahasa-isyarat.jpg",
      "width": 430,
      "height": 932,
      "caption": "Penerjemah Bahasa Isyarat",
      "kind": "mobile",
      "group": "Belajar & Komunikasi Bersama"
    },
    {
      "src": "/projects/intera/17-rekam-gestur.jpg",
      "width": 430,
      "height": 932,
      "caption": "Rekam Gestur",
      "kind": "mobile",
      "group": "Belajar & Komunikasi Bersama"
    }
  ],
  "mockup": [
    5,
    8,
    10,
    13,
    15
  ]
},
{
  "slug": "redesign-apollo",
  "title": "Redesign Apollo Global Interactive",
  "platform": "web",
  "type": "Website Redesign · Corporate",
  "tagline": "",
  "description": "Redesign website korporat perusahaan otomotif terintegrasi: dealership, auto rental, auto service, dan used car.",
  "features": [
    "Profil, Visi & Misi",
    "Investor Relations",
    "Berita & Insight"
  ],
  "theme": {
    "bg": "#DCE7FA",
    "ink": "#1C2B4A",
    "accent": "#2F5CB8"
  },
  "thumbnail": {
    "src": "/projects/redesign-apollo/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/redesign-apollo/01-beranda.jpg",
      "width": 1440,
      "height": 5693,
      "caption": "Beranda",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-apollo/02-about-us.jpg",
      "width": 1440,
      "height": 5198,
      "caption": "About Us",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-apollo/03-our-services.jpg",
      "width": 1440,
      "height": 4258,
      "caption": "Our Services",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-apollo/04-investor-relations.jpg",
      "width": 1440,
      "height": 4704,
      "caption": "Investor Relations",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-apollo/05-news.jpg",
      "width": 1440,
      "height": 3812,
      "caption": "News",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-apollo/06-detail-berita.jpg",
      "width": 1440,
      "height": 2511,
      "caption": "Detail Berita",
      "kind": "page",
      "group": "Halaman Website"
    },
    {
      "src": "/projects/redesign-apollo/07-detail-csr.jpg",
      "width": 1440,
      "height": 2624,
      "caption": "Detail CSR",
      "kind": "page",
      "group": "Halaman Website"
    }
  ],
  "mockup": [
    0,
    3
  ]
},
{
  "slug": "kampuskita",
  "title": "KampusKita",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "Pesan Makan di Kantin Kampus",
  "description": "Pesan makanan dari kantin kampus tanpa antre, ikuti flash sale, dan lacak pesanan sampai tiba.",
  "features": [
    "Flash Sale",
    "Lacak Kurir",
    "Dashboard Admin"
  ],
  "theme": {
    "bg": "#145E3D",
    "ink": "#FFFFFF",
    "accent": "#A8E0C4"
  },
  "thumbnail": {
    "src": "/projects/kampuskita/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/kampuskita/01-onboarding.jpg",
      "width": 430,
      "height": 932,
      "caption": "Onboarding",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/02-masuk.jpg",
      "width": 430,
      "height": 932,
      "caption": "Masuk",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/03-kode-otp.jpg",
      "width": 430,
      "height": 932,
      "caption": "Kode OTP",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/04-beranda.jpg",
      "width": 430,
      "height": 1570,
      "caption": "Beranda",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/05-promo.jpg",
      "width": 430,
      "height": 1042,
      "caption": "Promo",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/06-tempat-makan.jpg",
      "width": 430,
      "height": 2326,
      "caption": "Tempat Makan",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/07-detail-restoran.jpg",
      "width": 430,
      "height": 959,
      "caption": "Detail Restoran",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/08-pencarian.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pencarian",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/09-cek-bangku-kantin.jpg",
      "width": 430,
      "height": 932,
      "caption": "Cek Bangku Kantin",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/10-denah-bangku.jpg",
      "width": 430,
      "height": 932,
      "caption": "Denah Bangku",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/11-map-kampus.jpg",
      "width": 430,
      "height": 1011,
      "caption": "Map Kampus",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/12-navigasi.jpg",
      "width": 430,
      "height": 932,
      "caption": "Navigasi",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/13-komunitas.jpg",
      "width": 430,
      "height": 932,
      "caption": "Komunitas",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/14-chat-komunitas.jpg",
      "width": 430,
      "height": 932,
      "caption": "Chat Komunitas",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/15-detail-produk.jpg",
      "width": 430,
      "height": 1324,
      "caption": "Detail Produk",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/16-profil.jpg",
      "width": 430,
      "height": 1018,
      "caption": "Profil",
      "kind": "mobile",
      "group": "Aplikasi Mahasiswa"
    },
    {
      "src": "/projects/kampuskita/17-onboarding-restoran.jpg",
      "width": 430,
      "height": 932,
      "caption": "Onboarding Restoran",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/18-daftarkan-usaha.jpg",
      "width": 430,
      "height": 1096,
      "caption": "Daftarkan Usaha",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/19-pendaftaran-selesai.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pendaftaran Selesai",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/20-beranda-restoran.jpg",
      "width": 430,
      "height": 1210,
      "caption": "Beranda Restoran",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/21-kelola-menu.jpg",
      "width": 430,
      "height": 932,
      "caption": "Kelola Menu",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/22-sub-menu.jpg",
      "width": 430,
      "height": 932,
      "caption": "Sub Menu",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/23-tambah-varian.jpg",
      "width": 430,
      "height": 932,
      "caption": "Tambah Varian",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/24-pesanan-masuk.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pesanan Masuk",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/25-pesanan-diproses.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pesanan Diproses",
      "kind": "mobile",
      "group": "Aplikasi Restoran"
    },
    {
      "src": "/projects/kampuskita/26-onboarding-kurir.jpg",
      "width": 430,
      "height": 932,
      "caption": "Onboarding Kurir",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/kampuskita/27-aktivitas-pengantaran.jpg",
      "width": 430,
      "height": 932,
      "caption": "Aktivitas Pengantaran",
      "kind": "mobile",
      "group": "Aplikasi Kurir"
    },
    {
      "src": "/projects/kampuskita/28-dashboard-admin.jpg",
      "width": 430,
      "height": 1088,
      "caption": "Dashboard Admin",
      "kind": "mobile",
      "group": "Aplikasi Admin"
    },
    {
      "src": "/projects/kampuskita/29-kelola-komunitas.jpg",
      "width": 430,
      "height": 1088,
      "caption": "Kelola Komunitas",
      "kind": "mobile",
      "group": "Aplikasi Admin"
    }
  ],
  "mockup": [
    3,
    8,
    6,
    19,
    27
  ]
},
{
  "slug": "devstack-lms",
  "title": "DevStack LMS",
  "platform": "web",
  "type": "Web Dashboard · LMS E-Learning",
  "tagline": "",
  "description": "Dashboard e-learning untuk memantau kelas, waktu belajar, poin kemajuan, dan papan peringkat.",
  "features": [
    "Progres & Poin Belajar",
    "Papan Peringkat",
    "To Do List Tugas"
  ],
  "theme": {
    "bg": "#EDF2FA",
    "ink": "#1B2540",
    "accent": "#134E99"
  },
  "thumbnail": {
    "src": "/projects/devstack-lms/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/devstack-lms/01-dashboard.jpg",
      "width": 1440,
      "height": 1024,
      "caption": "Dashboard",
      "kind": "web",
      "group": "Dashboard"
    },
    {
      "src": "/projects/devstack-lms/02-kartu-poin-kemajuan.jpg",
      "width": 289,
      "height": 306,
      "caption": "Kartu Poin Kemajuan",
      "kind": "card",
      "group": "Dashboard"
    }
  ],
  "mockup": [
    0,
    1
  ]
},
{
  "slug": "livra",
  "title": "Livra",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "Gaya Hidup Minim Limbah",
  "description": "Kurangi limbah belanja lewat scan produk, tantangan mingguan, dan Pohon Kebaikan bersama komunitas.",
  "features": [
    "Scan Belanjaan",
    "Tantangan Mingguan",
    "Komunitas & Barter"
  ],
  "theme": {
    "bg": "#FFD7A8",
    "ink": "#1F3346",
    "accent": "#B85300"
  },
  "thumbnail": {
    "src": "/projects/livra/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/livra/01-splash-screen.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Splash Screen",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/livra/02-onboarding.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Onboarding",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/livra/03-scan-lacak-dampak.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Scan & Lacak Dampak",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/livra/04-masuk.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Masuk",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/livra/05-beranda.jpg",
      "width": 860,
      "height": 3234,
      "caption": "Beranda",
      "kind": "mobile",
      "group": "Scan & Rak Penyimpanan"
    },
    {
      "src": "/projects/livra/06-scan-tanggal-kedaluwarsa.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Scan Tanggal Kedaluwarsa",
      "kind": "mobile",
      "group": "Scan & Rak Penyimpanan"
    },
    {
      "src": "/projects/livra/07-scan-belanjaan.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Scan Belanjaan",
      "kind": "mobile",
      "group": "Scan & Rak Penyimpanan"
    },
    {
      "src": "/projects/livra/08-potensi-berat-limbah.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Potensi Berat Limbah",
      "kind": "mobile",
      "group": "Scan & Rak Penyimpanan"
    },
    {
      "src": "/projects/livra/09-pohon-naik-level.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Pohon Naik Level",
      "kind": "mobile",
      "group": "Scan & Rak Penyimpanan"
    },
    {
      "src": "/projects/livra/10-rak-penyimpanan.jpg",
      "width": 860,
      "height": 2904,
      "caption": "Rak Penyimpanan",
      "kind": "mobile",
      "group": "Scan & Rak Penyimpanan"
    },
    {
      "src": "/projects/livra/11-detail-produk.jpg",
      "width": 860,
      "height": 2228,
      "caption": "Detail Produk",
      "kind": "mobile",
      "group": "Scan & Rak Penyimpanan"
    },
    {
      "src": "/projects/livra/12-pohon-kebaikan.jpg",
      "width": 860,
      "height": 3320,
      "caption": "Pohon Kebaikan",
      "kind": "mobile",
      "group": "Komunitas & Gamifikasi"
    },
    {
      "src": "/projects/livra/13-komunitas.jpg",
      "width": 860,
      "height": 2440,
      "caption": "Komunitas",
      "kind": "mobile",
      "group": "Komunitas & Gamifikasi"
    },
    {
      "src": "/projects/livra/14-barter.jpg",
      "width": 860,
      "height": 2958,
      "caption": "Barter",
      "kind": "mobile",
      "group": "Komunitas & Gamifikasi"
    },
    {
      "src": "/projects/livra/15-chat.jpg",
      "width": 860,
      "height": 1864,
      "caption": "Chat",
      "kind": "mobile",
      "group": "Komunitas & Gamifikasi"
    },
    {
      "src": "/projects/livra/16-resep-anti-sisa.jpg",
      "width": 860,
      "height": 3164,
      "caption": "Resep Anti-Sisa",
      "kind": "mobile",
      "group": "Konten & Profil"
    },
    {
      "src": "/projects/livra/17-detail-resep.jpg",
      "width": 860,
      "height": 3148,
      "caption": "Detail Resep",
      "kind": "mobile",
      "group": "Konten & Profil"
    },
    {
      "src": "/projects/livra/18-livra-news.jpg",
      "width": 860,
      "height": 3624,
      "caption": "Livra News",
      "kind": "mobile",
      "group": "Konten & Profil"
    },
    {
      "src": "/projects/livra/19-profil.jpg",
      "width": 860,
      "height": 2970,
      "caption": "Profil",
      "kind": "mobile",
      "group": "Konten & Profil"
    }
  ],
  "mockup": [
    4,
    6,
    9,
    11,
    15
  ]
},
{
  "slug": "likesdm",
  "title": "LiKesDM",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "Pendamping Penderita Diabetes",
  "description": "Bantu penderita diabetes mengatur pola makan, jadwal minum obat, dan aktivitas fisik setiap hari.",
  "features": [
    "Jadwal Minum Obat",
    "Pola Makan & Kalori",
    "Catatan Aktivitas"
  ],
  "theme": {
    "bg": "#E2F1EB",
    "ink": "#15332C",
    "accent": "#2F7D63"
  },
  "thumbnail": {
    "src": "/projects/likesdm/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/likesdm/01-splash-screen.jpg",
      "width": 430,
      "height": 932,
      "caption": "Splash Screen",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/likesdm/02-masuk.jpg",
      "width": 430,
      "height": 932,
      "caption": "Masuk",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/likesdm/03-data-fisik.jpg",
      "width": 430,
      "height": 932,
      "caption": "Data Fisik",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/likesdm/04-onboarding-selesai.jpg",
      "width": 430,
      "height": 932,
      "caption": "Onboarding Selesai",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/likesdm/05-beranda.jpg",
      "width": 430,
      "height": 932,
      "caption": "Beranda",
      "kind": "mobile",
      "group": "Onboarding & Akun"
    },
    {
      "src": "/projects/likesdm/06-rekam-kesehatan.jpg",
      "width": 430,
      "height": 932,
      "caption": "Rekam Kesehatan",
      "kind": "mobile",
      "group": "Rekam Kesehatan"
    },
    {
      "src": "/projects/likesdm/07-riwayat-gula-darah.jpg",
      "width": 430,
      "height": 932,
      "caption": "Riwayat Gula Darah",
      "kind": "mobile",
      "group": "Rekam Kesehatan"
    },
    {
      "src": "/projects/likesdm/08-catat-gula-darah.jpg",
      "width": 430,
      "height": 932,
      "caption": "Catat Gula Darah",
      "kind": "mobile",
      "group": "Rekam Kesehatan"
    },
    {
      "src": "/projects/likesdm/09-riwayat-hba1c.jpg",
      "width": 430,
      "height": 1156,
      "caption": "Riwayat HbA1c",
      "kind": "mobile",
      "group": "Rekam Kesehatan"
    },
    {
      "src": "/projects/likesdm/10-riwayat-tekanan-darah.jpg",
      "width": 430,
      "height": 1156,
      "caption": "Riwayat Tekanan Darah",
      "kind": "mobile",
      "group": "Rekam Kesehatan"
    },
    {
      "src": "/projects/likesdm/11-jadwal-obat.jpg",
      "width": 430,
      "height": 932,
      "caption": "Jadwal Obat",
      "kind": "mobile",
      "group": "Obat"
    },
    {
      "src": "/projects/likesdm/12-grafik-kepatuhan-obat.jpg",
      "width": 454,
      "height": 932,
      "caption": "Grafik Kepatuhan Obat",
      "kind": "mobile",
      "group": "Obat"
    },
    {
      "src": "/projects/likesdm/13-detail-obat.jpg",
      "width": 430,
      "height": 1274,
      "caption": "Detail Obat",
      "kind": "mobile",
      "group": "Obat"
    },
    {
      "src": "/projects/likesdm/14-pola-makan.jpg",
      "width": 430,
      "height": 932,
      "caption": "Pola Makan",
      "kind": "mobile",
      "group": "Makanan & Resep"
    },
    {
      "src": "/projects/likesdm/15-riwayat-makanan.jpg",
      "width": 430,
      "height": 1037,
      "caption": "Riwayat Makanan",
      "kind": "mobile",
      "group": "Makanan & Resep"
    },
    {
      "src": "/projects/likesdm/16-catat-porsi-makanan.jpg",
      "width": 430,
      "height": 932,
      "caption": "Catat Porsi Makanan",
      "kind": "mobile",
      "group": "Makanan & Resep"
    },
    {
      "src": "/projects/likesdm/17-resep-makanan.jpg",
      "width": 430,
      "height": 932,
      "caption": "Resep Makanan",
      "kind": "mobile",
      "group": "Makanan & Resep"
    },
    {
      "src": "/projects/likesdm/18-detail-resep.jpg",
      "width": 430,
      "height": 1528,
      "caption": "Detail Resep",
      "kind": "mobile",
      "group": "Makanan & Resep"
    },
    {
      "src": "/projects/likesdm/19-catatan-aktivitas.jpg",
      "width": 430,
      "height": 932,
      "caption": "Catatan Aktivitas",
      "kind": "mobile",
      "group": "Aktivitas & Info"
    },
    {
      "src": "/projects/likesdm/20-info-kesehatan.jpg",
      "width": 430,
      "height": 932,
      "caption": "Info Kesehatan",
      "kind": "mobile",
      "group": "Aktivitas & Info"
    }
  ],
  "mockup": [
    4,
    5,
    10,
    13,
    16
  ]
},
{
  "slug": "warung-wibu",
  "title": "Warung Wibu",
  "platform": "mobile",
  "type": "Mobile App · UI/UX Design",
  "tagline": "Sewa & Beli Kostum Cosplay",
  "description": "Marketplace kostum cosplay dengan reservasi sewa per tanggal, flash sale, dan checkout yang ringkas.",
  "features": [
    "Reservasi Sewa",
    "Midnight Flashsale",
    "Checkout Cepat"
  ],
  "theme": {
    "bg": "#0D0D0D",
    "ink": "#FFFFFF",
    "accent": "#9A9A9A"
  },
  "thumbnail": {
    "src": "/projects/warung-wibu/thumb.jpg",
    "width": 2000,
    "height": 1500
  },
  "screens": [
    {
      "src": "/projects/warung-wibu/01-landing-page.jpg",
      "width": 428,
      "height": 926,
      "caption": "Landing Page",
      "kind": "mobile",
      "group": "Akun"
    },
    {
      "src": "/projects/warung-wibu/02-masuk.jpg",
      "width": 428,
      "height": 926,
      "caption": "Masuk",
      "kind": "mobile",
      "group": "Akun"
    },
    {
      "src": "/projects/warung-wibu/03-beranda.jpg",
      "width": 428,
      "height": 926,
      "caption": "Beranda",
      "kind": "mobile",
      "group": "Belanja & Sewa"
    },
    {
      "src": "/projects/warung-wibu/04-pencarian.jpg",
      "width": 428,
      "height": 926,
      "caption": "Pencarian",
      "kind": "mobile",
      "group": "Belanja & Sewa"
    },
    {
      "src": "/projects/warung-wibu/05-toko.jpg",
      "width": 428,
      "height": 1226,
      "caption": "Toko",
      "kind": "mobile",
      "group": "Belanja & Sewa"
    },
    {
      "src": "/projects/warung-wibu/06-flash-sale.jpg",
      "width": 428,
      "height": 926,
      "caption": "Flash Sale",
      "kind": "mobile",
      "group": "Belanja & Sewa"
    },
    {
      "src": "/projects/warung-wibu/07-detail-produk.jpg",
      "width": 428,
      "height": 926,
      "caption": "Detail Produk",
      "kind": "mobile",
      "group": "Belanja & Sewa"
    },
    {
      "src": "/projects/warung-wibu/08-beli-sekarang.jpg",
      "width": 428,
      "height": 926,
      "caption": "Beli Sekarang",
      "kind": "mobile",
      "group": "Belanja & Sewa"
    },
    {
      "src": "/projects/warung-wibu/09-pembayaran-berhasil.jpg",
      "width": 428,
      "height": 926,
      "caption": "Pembayaran Berhasil",
      "kind": "mobile",
      "group": "Belanja & Sewa"
    },
    {
      "src": "/projects/warung-wibu/10-komunitas.jpg",
      "width": 428,
      "height": 926,
      "caption": "Komunitas",
      "kind": "mobile",
      "group": "Komunitas & Profil"
    },
    {
      "src": "/projects/warung-wibu/11-artikel.jpg",
      "width": 428,
      "height": 926,
      "caption": "Artikel",
      "kind": "mobile",
      "group": "Komunitas & Profil"
    },
    {
      "src": "/projects/warung-wibu/12-profil.jpg",
      "width": 428,
      "height": 926,
      "caption": "Profil",
      "kind": "mobile",
      "group": "Komunitas & Profil"
    }
  ],
  "mockup": [
    0,
    2,
    6,
    5,
    9
  ]
}
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const platformLabel = (p: Project["platform"]) => (p === "web" ? "Website" : "Aplikasi Mobile");
