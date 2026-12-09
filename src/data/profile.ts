// Data diri — sumber: resume & LinkedIn. Ubah di sini, seluruh situs ikut berubah.

export const SITE_URL = "https://portofolio-najwa-latifah.vercel.app";

export const PROFILE = {
  name: "Najwa Latifah",
  firstName: "Najwa",
  role: "Product Designer (UI/UX)",
  location: "Jakarta Timur, Indonesia",
  email: "najwalatifa1812@gmail.com",
  phone: "+62 888-0969-2100",
  phoneHref: "tel:+6288809692100",
  linkedin: "linkedin.com/in/najwa-latifah-a1b6b7223",
  linkedinHref: "https://www.linkedin.com/in/najwa-latifah-a1b6b7223",
  cv: "/Najwa-Latifah-CV.pdf",
  summary:
    "Mahasiswa Pendidikan Teknik Informatika dan Komputer di Universitas Negeri Jakarta dengan pengalaman lebih dari 3 tahun di desain UI/UX dan pengembangan web. Terbiasa melakukan riset pengguna, usability testing, UI high-fidelity, dan design system untuk web, mobile, serta game. Latar belakang front-end membantu saya mendesain hal yang bisa dibangun oleh engineer.",
};

export const STATS = [
  { value: "18", label: "Proyek desain" },
  { value: "3+", label: "Tahun pengalaman" },
  { value: "8", label: "Prestasi lomba" },
  { value: "3,94", label: "IPK dari 4,00" },
];

export const SKILLS = [
  { group: "Product Design", items: ["UI Design", "UX Research", "User Testing", "Design System", "Game UI Design"] },
  { group: "Tools & Teknologi", items: ["Figma", "Adobe Illustrator", "Canva", "HTML5", "CSS", "Laravel", "MySQL", "PostgreSQL"] },
  { group: "Soft Skill", items: ["Kepemimpinan", "Komunikasi", "Manajemen Waktu", "Problem Solving"] },
  { group: "Bahasa", items: ["Indonesia (Native)", "Inggris (Intermediate, B1)"] },
];

export type Experience = {
  role: string;
  org: string;
  place: string;
  period: string;
  points: string[];
  links?: { label: string; href: string }[];
};

export const EXPERIENCE: Experience[] = [
  {
    role: "UI/UX Designer, R&D Media Pembelajaran AR",
    org: "Proyek Riset, Universitas Negeri Jakarta",
    place: "Jakarta",
    period: "Agu – Nov 2026",
    points: [
      "Mendesain UI/UX 2 game AR berbasis Unity: Metamorfosis Mahluk Hidup dan Tata Cara Penanggulangan Bencana Alam.",
      "Mendesain kartu game, kartu diorama, design system, dan konten dengan Figma, Adobe Illustrator, dan Canva.",
      "Menjalankan usability testing dan uji lapangan di SDN Palmeriam 01 dan SDN Tanah Tinggi 05.",
    ],
    links: [
      { label: "AR Metamorfosis", href: "/proyek/ar-metamorfosis-mahluk-hidup" },
      { label: "AR Bencana Alam", href: "/proyek/ar-bencana-alam" },
    ],
  },
  {
    role: "UI/UX Design Intern",
    org: "Pusat Teknologi Informasi dan Komunikasi, Universitas Negeri Jakarta",
    place: "Jakarta",
    period: "Agu 2025 – Sekarang",
    points: [
      "Ditugaskan di 4 proyek besar: SIAKAD (akademik), SIPEG (kepegawaian), E-SPPD (perjalanan dinas), dan SATU DATA.",
      "Mendesain antarmuka web untuk sistem-sistem tersebut dan me-redesign UI SIAKAD lama untuk memperbaiki masalah usability.",
      "Membangun komponen reusable dan design system, serta bekerja sama dengan tim menangani kendala dan permintaan pengguna.",
    ],
  },
  {
    role: "UI/UX Designer",
    org: "Freelance",
    place: "Remote",
    period: "Apr 2025 – Sekarang",
    points: ["Mendesain website, landing page, dan aplikasi mobile untuk klien, dimulai dari analisis kebutuhan pengguna."],
  },
  {
    role: "Web Developer Intern",
    org: "Tribesocial Asia",
    place: "Jakarta",
    period: "Jan – Mar & Jul – Sep 2023",
    points: ["Membangun CMS Laravel untuk landing page perusahaan dan klien, serta memperbaiki bug di CMS lama."],
  },
];

export const EDUCATION = [
  {
    school: "Universitas Negeri Jakarta",
    degree: "S1 Pendidikan Teknik Informatika dan Komputer",
    period: "2024 – Sekarang",
    note: "Perkiraan lulus 2028",
    score: "IPK 3,94 / 4,00",
  },
  {
    school: "SMK Negeri 40 Jakarta",
    degree: "Rekayasa Perangkat Lunak",
    period: "2021 – 2024",
    note: "Sekolah Menengah Kejuruan",
    score: "Nilai akhir 87,87 / 100",
  },
];

export type Award = { rank: string; place: 1 | 2 | 3; title: string; org: string; date: string; extra?: string };

export const AWARDS: Award[] = [
  {
    rank: "Juara 1",
    place: 1,
    extra: "Peserta Terbaik",
    title: "Workshop UI/UX Design “From Insight to Interface: Web Design Workflow with Design Thinking in Figma”",
    org: "BEMP Ilmu Komputer UNJ",
    date: "Agu 2025",
  },
  { rank: "Juara 2", place: 2, extra: "Karya Desain Terbaik", title: "UI/UX Design Academy 3.0", org: "Webinar UI/UX Design Academy", date: "2025" },
  { rank: "Juara 1", place: 1, title: "LKS IT Software Solution for Business, Jakarta Timur", org: "Lomba Kompetensi Siswa SMK", date: "Agu 2023" },
  {
    rank: "Juara 1",
    place: 1,
    extra: "Presentasi Terbaik",
    title: "Cloud Computing Club Competition C4 AWS SMK, DKI Jakarta",
    org: "Amazon Web Services (AWS)",
    date: "Mar 2023",
  },
  { rank: "Juara 2", place: 2, title: "Jakbee Digital Business Plan, DKI Jakarta", org: "BAZNAS (BAZIS) Provinsi DKI Jakarta", date: "Des 2022" },
  { rank: "Juara 3", place: 3, title: "Jakbee Digital Business Plan, Jakarta Timur", org: "BAZNAS (BAZIS) Provinsi DKI Jakarta", date: "Des 2022" },
  { rank: "Juara 3", place: 3, title: "LKS IT Software Solution for Business, Jakarta Timur", org: "Lomba Kompetensi Siswa SMK", date: "Mei 2022" },
  { rank: "Juara 3", place: 3, title: "IT Expo Web Development", org: "Universitas Negeri Jakarta", date: "Nov 2021" },
];

export const VOLUNTEER = [
  {
    role: "Head of UI/UX Design Competition Division",
    org: "INACOMP 2.0",
    period: "Jun – Jul 2026",
    desc: "Memimpin divisi lomba UI/UX Design dan mengoordinasikan jalannya kompetisi.",
  },
  {
    role: "Ketua Pelaksana (Director of Event Management)",
    org: "Sekolah Prestasi 2025",
    period: "Agu – Okt 2025",
    desc: "Memimpin kepanitiaan dan pelaksanaan acara Sekolah Prestasi 2025.",
  },
  {
    role: "Competitive Programming Committee & Landing Page Designer",
    org: "INACOMP 1.0 2025",
    period: "Jul – Agu 2025",
    desc: "Ikut merencanakan dan menjalankan lomba competitive programming, serta mendesain landing page acara.",
  },
  {
    role: "Tech Expertise",
    org: "Google Developer Group On Campus UNJ",
    period: "Des 2024 – Sep 2025",
    desc: "Menjadi pemateri study jam “Web Backend with PHP”.",
  },
];

export const NAV = [
  { label: "Proyek", href: "/#proyek" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Pengalaman", href: "/#pengalaman" },
  { label: "Prestasi", href: "/#prestasi" },
  { label: "Kontak", href: "/#kontak" },
];
