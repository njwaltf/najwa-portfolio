# Portofolio Najwa Latifah

Website portofolio **Najwa Latifah — Product Designer (UI/UX)**. Berisi 18 proyek beserta halaman detailnya (mockup perangkat, UX case study, dan semua layar per alur), tentang saya, pengalaman, pendidikan, prestasi, volunteer, dan kontak. Dilengkapi smooth scroll dan animasi parallax.

**Teknologi:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis (smooth scroll) · font Plus Jakarta Sans (self-hosted).

---

## Menjalankan di komputer

Butuh **Node.js 20.9 atau lebih baru**.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Untuk mengecek versi produksi:

```bash
npm run build
npm start
```

## Deploy ke Vercel

**Cara 1 — lewat GitHub (disarankan)**

1. Buat repository baru di GitHub, lalu upload/push seluruh isi folder ini (folder `node_modules` dan `.next` tidak perlu, sudah diabaikan oleh `.gitignore`).
2. Masuk ke [vercel.com](https://vercel.com) → **Add New… → Project** → pilih repository tadi.
3. Vercel otomatis mendeteksi Next.js. Klik **Deploy**. Tidak perlu mengubah pengaturan apa pun.
4. Setiap kali kamu push perubahan ke GitHub, Vercel akan deploy ulang otomatis.

Kalau ingin memakai alamat lama `portofolio-najwa-latifah.vercel.app`, buka project lama di Vercel → **Settings → Git** lalu sambungkan ke repository baru ini, atau pindahkan domain tersebut ke project baru lewat **Settings → Domains**.

**Cara 2 — lewat terminal**

```bash
npx vercel        # deploy preview
npx vercel --prod # deploy produksi
```

## Mengubah konten

Semua teks ada di dua file, tidak perlu menyentuh komponen:

| File | Isi |
| --- | --- |
| `src/data/profile.ts` | Nama, kontak, ringkasan, statistik, keahlian, pengalaman, pendidikan, prestasi, volunteer, menu navigasi, dan `SITE_URL` |
| `src/data/projects.ts` | Daftar proyek: judul, kategori, deskripsi, fitur utama, warna tema, thumbnail, daftar layar (dengan `group`), dan `mockup` |
| `src/data/caseStudies.ts` | UX case study tiap proyek: masalah, tujuan, pengguna, alur, keputusan desain, palet, hasil |

- **Urutan proyek** di beranda = urutan di `PROJECTS` (sekarang web dan mobile berselang-seling).
- **Ganti CV:** timpa `public/Najwa-Latifah-CV.pdf` dengan file baru (nama file sama).
- **Ganti foto:** `public/images/najwa-cutout.png` (foto tanpa background, untuk hero) dan `public/images/najwa-portrait.jpg` (untuk bagian Tentang Saya).
- **Domain:** kalau alamat website berubah, ubah `SITE_URL` di `src/data/profile.ts` (dipakai untuk sitemap dan preview link).

### Menambah proyek baru

1. Buat folder `public/projects/<slug-proyek>/`.
2. Masukkan `thumb.jpg` (rasio 4:3, disarankan 2000×1500) dan gambar layar (`01-beranda.jpg`, dst.).
3. Tambahkan satu objek baru di `PROJECTS` (`src/data/projects.ts`). Contoh:

```ts
{
  slug: "nama-proyek",
  title: "Nama Proyek",
  platform: "mobile",                       // "web" atau "mobile"
  type: "Mobile App · UI/UX Design",
  tagline: "Subjudul singkat",
  description: "Deskripsi satu-dua kalimat.",
  features: ["Fitur 1", "Fitur 2", "Fitur 3"],
  theme: { bg: "#EEF5F1", ink: "#10241B", accent: "#1E6B4E" }, // warna halaman detail
  thumbnail: { src: "/projects/nama-proyek/thumb.jpg", width: 2000, height: 1500 },
  screens: [
    { src: "/projects/nama-proyek/01-beranda.jpg", width: 860, height: 1864, caption: "Beranda", kind: "mobile", group: "Aplikasi Pengguna" },
  ],
  mockup: [0],                              // indeks layar yang tampil di section Mockup Desain
}
```

Jenis layar (`kind`):

- `page` — halaman website panjang; di halaman detail isinya “bergulir” di dalam bingkai browser saat di-scroll.
- `web` — tangkapan layar website/dashboard biasa dalam bingkai browser.
- `mobile` — layar HP (rasio sekitar 430×932) dalam bingkai ponsel; layar yang lebih panjang ikut bergulir saat di-scroll.
- `mobilepage` — halaman website versi mobile yang panjang, ditampilkan di bingkai ponsel.
- `landscape` — layar HP mendatar, misalnya game AR.
- `card` — potongan UI kecil (kartu, komponen).

`group` mengelompokkan layar di galeri (misalnya "Aplikasi Kurir"). Lalu tambahkan case study-nya di `src/data/caseStudies.ts` dengan kunci `slug` yang sama; `screen` pada setiap keputusan desain diisi caption layar yang ingin ditampilkan di sampingnya.

Halaman detail `/proyek/<slug>` dibuat otomatis.

## Struktur folder

```
src/
  app/
    layout.tsx            # font, metadata SEO, smooth scroll, navbar
    page.tsx              # beranda
    proyek/[slug]/page.tsx# halaman detail proyek
    globals.css           # warna & gaya dasar (Tailwind)
    opengraph-image.jpg   # gambar preview saat link dibagikan
    sitemap.ts, robots.ts, icon.svg, not-found.tsx
  components/             # Hero, Marquee, Projects, About, Experience, Awards, Volunteer, Contact, Navbar
  components/project/     # ProjectHero, MockupShowcase, CaseStudy, Gallery (+ lightbox), Frames, NextProject
  data/                   # profile.ts, projects.ts, caseStudies.ts
public/
  projects/<slug>/        # thumbnail & layar setiap proyek
  images/                 # foto profil
  Najwa-Latifah-CV.pdf
```

## Catatan

- Animasi otomatis dimatikan untuk pengunjung yang mengaktifkan “kurangi gerakan” (*reduce motion*) di perangkatnya.
- Gambar dioptimalkan otomatis oleh Next.js (AVIF/WebP, ukuran sesuai layar) saat berjalan di Vercel.
