// UX case study tiap proyek. Ditulis dari layar desain yang ada.
// `screen` pada keputusan desain = caption layar di projects.ts (gambarnya ikut tampil).
// Silakan sesuaikan isi (terutama bagian riset/proses) dengan pengalamanmu saat mengerjakan proyeknya.

export type CaseStudy = {
  problem: string;
  goals: string[];
  users: { name: string; need: string }[];
  flows: { name: string; steps: string[] }[];
  decisions: { title: string; desc: string; screen: string }[];
  palette?: { name: string; hex: string; role: string }[];
  keywords?: string[];
  outcome: string;
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "yayasan-madinatul-ilmi": {
    problem:
      "Satu yayasan menaungi lebih dari satu jenjang sekolah, yaitu SMK dan SMP. Calon orang tua dan siswa butuh jalur yang jelas untuk mengenal yayasan, lalu masuk ke informasi cabang yang mereka minati.",
    goals: [
      "Menampilkan profil dan akreditasi yayasan secara meyakinkan di layar pertama",
      "Memisahkan informasi SMK dan SMP ke halaman cabang masing-masing",
      "Menyajikan berita dan testimoni untuk membangun kepercayaan",
    ],
    users: [
      { name: "Calon orang tua siswa", need: "Mengenal yayasan, akreditasi, dan pilihan sekolah sebelum mendaftarkan anak." },
      { name: "Calon siswa", need: "Melihat jurusan dan kegiatan ekstrakurikuler yang tersedia." },
      { name: "Alumni & masyarakat", need: "Mengikuti berita dan prestasi terbaru yayasan." },
    ],
    flows: [{ name: "Menjelajahi sekolah", steps: ["Beranda", "Profil & akreditasi", "Pilih cabang SMK / SMP", "Jurusan & ekstrakurikuler", "Berita & testimoni"] }],
    decisions: [
      {
        title: "Hijau dan emas sebagai identitas",
        desc: "Hijau tua dan aksen emas dipakai konsisten di header, tombol, dan judul, agar website terasa resmi dan sesuai identitas lembaga pendidikan Islam.",
        screen: "Beranda",
      },
      {
        title: "Halaman khusus per cabang",
        desc: "SMK dan SMP punya halaman sendiri dengan struktur yang sama: profil, jurusan atau ekstrakurikuler, lalu kegiatan. Pengunjung yang berpindah cabang tidak perlu mempelajari tata letak baru.",
        screen: "Cabang SMK",
      },
      {
        title: "Bukti sosial setelah informasi utama",
        desc: "Berita prestasi dan testimoni ditempatkan di bagian akhir halaman, sebagai penguat keputusan setelah pengunjung mengenal sekolahnya.",
        screen: "Cabang SMP",
      },
    ],
    outcome:
      "Website 3 halaman (beranda dan 2 halaman cabang) dengan struktur konten yang seragam. Pola halaman cabang bisa dipakai ulang jika yayasan membuka jenjang baru.",
  },

  "smart-traceability-mbg": {
    problem:
      "Distribusi Makan Bergizi Gratis melibatkan banyak pihak: dapur SPPG yang mengirim ompreng, sekolah yang menerima, dan siswa yang makan. Tanpa pencatatan di setiap titik, sulit memastikan jumlah ompreng dan menu yang diterima sesuai dengan yang dikirim.",
    goals: [
      "Mencatat pengiriman ompreng dengan scan barcode, bukan input manual",
      "Menyertakan foto sebagai bukti di setiap tahap",
      "Membuat verifikasi menu cukup cepat untuk dilakukan guru dan siswa setiap hari",
    ],
    users: [
      { name: "Petugas SPPG", need: "Mencatat sekolah tujuan, jumlah ompreng, dan bukti pengiriman dengan cepat di lapangan." },
      { name: "Guru / wali kelas", need: "Memeriksa presensi hasil scan dan memverifikasi menu yang diterima kelasnya." },
      { name: "Siswa", need: "Memverifikasi makan siang secara mandiri dengan langkah yang sederhana." },
    ],
    flows: [
      { name: "Petugas SPPG", steps: ["Login SPPG", "Pilih sekolah", "Scan barcode ompreng", "Foto bukti pengiriman", "Isi jumlah ompreng"] },
      { name: "Guru", steps: ["Login guru", "Daftar hasil scan", "Centang menu kelas", "Ambil foto bukti"] },
      { name: "Siswa", steps: ["Pilih peran siswa", "Verifikasi identitas", "Centang menu", "Ambil foto ompreng"] },
    ],
    decisions: [
      {
        title: "Satu aplikasi, tiga peran",
        desc: "Layar pertama langsung menanyakan peran pengguna: Petugas SPPG, Siswa, atau Guru/Wali Kelas. Setiap peran lalu masuk ke alurnya sendiri tanpa menu yang tidak relevan.",
        screen: "Pilih Peran",
      },
      {
        title: "Indikator langkah di setiap form",
        desc: "Alur petugas dipecah menjadi 4 langkah dengan penanda “Langkah 1 dari 4”, sehingga petugas tahu posisi dan sisa pekerjaannya.",
        screen: "Pilih Sekolah",
      },
      {
        title: "Konfirmasi hasil scan",
        desc: "Setelah barcode terbaca, aplikasi menampilkan kode dan nama sekolah untuk dicek sebelum lanjut. Salah scan bisa langsung diulang.",
        screen: "Kode Ompreng Valid",
      },
      {
        title: "Checklist menu per kelompok makanan",
        desc: "Menu dikelompokkan menjadi karbohidrat, lauk pendamping, dan buah, dengan penghitung item yang sudah dicentang agar tidak ada yang terlewat.",
        screen: "Verifikasi Menu Kelas",
      },
    ],
    outcome:
      "17 layar untuk 3 peran pengguna, dari login sampai verifikasi menu. Setiap tahap distribusi meninggalkan jejak berupa hasil scan dan foto, sehingga data pengiriman dan penerimaan bisa dicocokkan.",
  },

  "agel-langgeng": {
    problem:
      "Agel Langgeng adalah produsen permen dan biskuit sejak 1991 dengan banyak brand dan jaringan distribusi. Calon mitra dan pembeli perlu melihat skala perusahaan dan ragam produknya dengan cepat.",
    goals: [
      "Menampilkan rekam jejak perusahaan sejak 1991",
      "Menyajikan katalog brand dan produk yang mudah dijelajahi",
      "Menonjolkan jaringan distribusi, penghargaan, dan sertifikat sebagai bukti kualitas",
    ],
    users: [
      { name: "Calon mitra distributor", need: "Menilai skala produksi, jangkauan distribusi, dan legalitas perusahaan." },
      { name: "Pembeli & retailer", need: "Mencari brand dan varian produk yang tersedia." },
    ],
    flows: [{ name: "Mengenal perusahaan", steps: ["Beranda", "About Us: sejarah & nilai", "Our Brands: katalog", "Distribusi & sertifikat"] }],
    decisions: [
      {
        title: "Merah sebagai warna brand",
        desc: "Merah dari identitas Agel dipakai di hero dan elemen penting, dipadukan dengan latar terang agar foto produk tetap menonjol.",
        screen: "Beranda",
      },
      {
        title: "About Us sebagai cerita perusahaan",
        desc: "Sejarah, nilai, dan pencapaian dikumpulkan di satu halaman yang dibaca berurutan dari atas ke bawah.",
        screen: "About Us",
      },
      {
        title: "Katalog per brand",
        desc: "Produk dikelompokkan per brand, sehingga pengunjung mengenali lini produk sebelum melihat variannya.",
        screen: "Our Brands",
      },
    ],
    outcome:
      "Website company profile 3 halaman (beranda, About Us, dan Our Brands) yang menempatkan bukti skala dan kualitas perusahaan di jalur baca utama pengunjung.",
  },

  "ar-metamorfosis-mahluk-hidup": {
    problem:
      "Siklus hidup hewan seperti kupu-kupu dan katak sulit dibayangkan siswa SD hanya dari gambar di buku. Media belajar perlu membuat proses metamorfosis terlihat nyata, tetapi tetap mudah dipakai anak tanpa banyak teks.",
    goals: [
      "Menghadirkan model 3D mahluk hidup lewat AR dari kartu fisik",
      "Menyediakan materi dan kuis dalam satu aplikasi",
      "Membuat navigasi yang bisa dipahami anak SD tanpa pendampingan terus-menerus",
    ],
    users: [
      { name: "Siswa SD", need: "Belajar siklus hidup kupu-kupu, katak, semut, dan lalat dengan cara yang menyenangkan." },
      { name: "Guru", need: "Memakai aplikasi sebagai media pembelajaran di kelas, lengkap dengan materi dan kuis." },
    ],
    flows: [
      { name: "Bermain & belajar", steps: ["Splash screen", "Pilih mode: Game AR, Kuis, Materi", "Scan barcode kartu", "Lihat model 3D & info", "Kerjakan kuis", "Lihat skor"] },
    ],
    decisions: [
      {
        title: "Tiga mode dengan ikon besar",
        desc: "Game AR, Kuis, dan Materi tampil sebagai tiga kartu bergambar dengan tombol besar, agar anak bisa memilih tanpa membaca panjang.",
        screen: "Pilih Mode",
      },
      {
        title: "Kartu fisik sebagai pemicu AR",
        desc: "Model 3D muncul saat barcode kartu dipindai. Panel info di samping model menjelaskan fakta singkat tentang mahluk hidup tersebut.",
        screen: "Info Mahluk Hidup",
      },
      {
        title: "Umpan balik langsung di kuis",
        desc: "Jawaban salah ditandai merah, progres soal dan bintang terlihat di bawah, lalu hasil akhir tampil sebagai skor berbintang.",
        screen: "Kuis: Jawaban Salah",
      },
      {
        title: "Tutorial sebelum bermain",
        desc: "Layar tutorial menjelaskan cara memakai setiap mode, sehingga siswa bisa memulai sendiri.",
        screen: "Tutorial Bermain",
      },
    ],
    outcome:
      "11 layar game yang sudah melalui usability testing dan uji lapangan di SDN Palmeriam 01 dan SDN Tanah Tinggi 05, sebagai bagian dari proyek riset R&D Media Pembelajaran AR Universitas Negeri Jakarta.",
  },

  rubisold: {
    problem:
      "Banyak warga belum tahu bahwa sampah bisa dijual ke bank sampah, berapa harganya, dan cara mengelolanya. Informasi itu juga jarang tersedia di satu tempat.",
    goals: [
      "Mengajak warga menabung sampah lewat pesan yang jelas di beranda",
      "Menampilkan data timbunan sampah dan harga jual sampah",
      "Menyediakan artikel dan tips daur ulang",
    ],
    users: [
      { name: "Warga / nasabah bank sampah", need: "Mengetahui jenis sampah yang diterima dan harga jualnya." },
      { name: "Pengelola bank sampah", need: "Menyampaikan data dan edukasi pengelolaan sampah kepada warga." },
    ],
    flows: [{ name: "Dari tahu sampai menabung", steps: ["Beranda", "Pantau data sampah", "Cek harga jual sampah", "Baca tips daur ulang"] }],
    decisions: [
      {
        title: "Hijau dan ilustrasi yang ramah",
        desc: "Palet hijau dan ilustrasi karakter membuat topik sampah terasa positif dan mudah didekati.",
        screen: "Beranda",
      },
      {
        title: "Informasi di halaman sendiri",
        desc: "Data, harga, dan artikel dikumpulkan di halaman Informasi, agar beranda tetap fokus pada ajakan.",
        screen: "Informasi",
      },
    ],
    outcome: "Website 2 halaman yang menggabungkan ajakan, data, dan edukasi bank sampah.",
  },

  "ar-bencana-alam": {
    problem:
      "Siswa SD perlu memahami langkah penyelamatan saat gempa bumi, tsunami, dan gunung meletus. Namun materi mitigasi bencana sering terasa abstrak, bahkan menakutkan bagi anak.",
    goals: [
      "Mengenalkan jenis bencana lewat model 3D AR",
      "Mengajarkan tata cara penyelamatan lewat materi bertahap",
      "Menguji pemahaman lewat kuis bertingkat",
    ],
    users: [
      { name: "Siswa SD", need: "Memahami apa yang harus dilakukan saat bencana dengan cara yang tidak menakutkan." },
      { name: "Guru", need: "Membawakan materi mitigasi bencana dengan media interaktif." },
    ],
    flows: [{ name: "Belajar mitigasi", steps: ["Pilih mode", "Scan kartu bencana", "Lihat info di mode AR", "Baca materi", "Pilih level kuis", "Lihat hasil"] }],
    decisions: [
      {
        title: "Visual cerah untuk topik serius",
        desc: "Langit cerah, ilustrasi, dan papan bergaya game membuat topik bencana tetap ramah untuk anak.",
        screen: "Splash Screen",
      },
      {
        title: "Pengaturan tanpa keluar game",
        desc: "Suara dan pengaturan bisa diubah langsung dari mode AR, tanpa kembali ke menu.",
        screen: "Pengaturan Game",
      },
      {
        title: "Kuis bertingkat",
        desc: "Kuis dibagi per level, sehingga siswa bisa mulai dari yang mudah lalu melihat hasilnya di akhir.",
        screen: "Pilih Kuis",
      },
    ],
    outcome:
      "10 layar game yang sudah melalui usability testing dan uji lapangan di SDN Palmeriam 01 dan SDN Tanah Tinggi 05, sebagai bagian dari proyek riset R&D Media Pembelajaran AR Universitas Negeri Jakarta.",
  },

  "redesign-gatesnfences": {
    problem:
      "GatesNFences menjual gerbang dan pagar custom, produk bernilai tinggi yang dibeli setelah banyak pertimbangan. Pembeli perlu menemukan desain yang cocok, membandingkan bahan dan harga, lalu yakin sebelum membeli atau berkonsultasi.",
    goals: [
      "Mempercepat pencarian produk dengan filter tipe, bahan, dan harga",
      "Menampilkan detail produk yang meyakinkan: galeri, varian ukuran, rating, dan ulasan",
      "Memberi dua jalur keputusan: beli cepat atau konsultasi",
    ],
    users: [
      { name: "Pemilik rumah", need: "Mencari gerbang atau pagar yang sesuai gaya rumah dan anggaran." },
      { name: "Kontraktor / arsitek", need: "Membandingkan desain, bahan, dan ukuran untuk proyek klien." },
    ],
    flows: [{ name: "Dari cari sampai beli", steps: ["Cari di beranda", "Filter tipe, bahan, harga", "Bandingkan di katalog", "Detail produk & ulasan", "Quick Buy atau konsultasi"] }],
    decisions: [
      {
        title: "Pencarian langsung di hero",
        desc: "Kolom pencarian dengan filter tipe produk dan material ada di hero beranda, jadi pengunjung bisa langsung mencari tanpa membuka menu.",
        screen: "Beranda",
      },
      {
        title: "Kategori dan filter di katalog",
        desc: "Katalog punya kategori (gates, fences, railings, receivers) dan filter rentang harga, dengan jumlah hasil yang terlihat.",
        screen: "Katalog Produk",
      },
      {
        title: "Ulasan sebagai bukti",
        desc: "Detail produk menampilkan rating rata-rata, distribusi bintang, dan ulasan, berdampingan dengan pilihan ukuran serta tombol Quick Buy dan Get Consultation.",
        screen: "Detail Produk",
      },
    ],
    palette: [
      { name: "Professional Red", hex: "#A02334", role: "Warna utama" },
      { name: "Aesthetic Black", hex: "#323441", role: "Warna sekunder" },
    ],
    keywords: ["Professional", "Modern", "Aesthetic", "Elegant"],
    outcome:
      "Redesign 3 halaman inti toko (beranda, katalog, dan detail produk) dengan arah visual dari moodboard: merah profesional, hitam, dan foto gerbang ornamental.",
  },

  cleva: {
    problem:
      "Sampah rumah tangga sering tercampur dan berakhir di TPA, karena memilah lalu menyetorkannya ke bank sampah terasa repot. Warga butuh cara yang praktis dan alasan yang jelas untuk mulai memilah.",
    goals: [
      "Membuat penjemputan sampah bisa dipesan seperti layanan ojek online",
      "Memberi imbalan nyata lewat Cleve Cash yang bisa ditukar",
      "Menghubungkan SmartBin di rumah dengan aplikasi",
    ],
    users: [
      { name: "Pengguna rumah tangga", need: "Menjual sampah terpilah tanpa harus mengantarnya sendiri, lalu menukar hasilnya." },
      { name: "Kurir", need: "Menerima pesanan jemput, menuju lokasi, dan mencatat sampah yang diterima." },
    ],
    flows: [
      { name: "Pengguna", steps: ["Pantau SmartBin", "Pesan jemput sampah", "Scan QR SmartBin", "Lacak & chat driver", "Dapat Cleve Cash", "Tukar di Cleve Shop"] },
      { name: "Kurir", steps: ["Daftar kurir", "Online & terima pesanan", "Navigasi ke lokasi", "Konfirmasi berat & foto", "Orderan selesai"] },
    ],
    decisions: [
      {
        title: "Saldo dan berat sampah di layar pertama",
        desc: "Beranda menampilkan Cleve Cash, sampah terjual, dan total sampah dalam kartu, sehingga pengguna langsung melihat hasil kebiasaannya.",
        screen: "Beranda",
      },
      {
        title: "Pola pemesanan yang sudah dikenal",
        desc: "Alur jemput sampah meniru aplikasi transportasi: pilih titik jemput dan jenis sampah, cari driver, lalu lacak di peta dan chat.",
        screen: "Lacak Pesanan",
      },
      {
        title: "Imbalan yang beragam",
        desc: "Cleve Cash bisa dipakai belanja di Cleve Shop, ditukar voucher, dipakai di Mystery Ball, atau didonasikan, agar motivasi tidak bergantung pada satu jenis hadiah.",
        screen: "Cleve Shop",
      },
      {
        title: "Aplikasi kurir terpisah",
        desc: "Kurir punya aplikasi sendiri dengan status online/offline, pesanan masuk, dan catatan pemasukan, sehingga kebutuhan dua peran tidak bercampur.",
        screen: "Beranda Kurir",
      },
    ],
    outcome:
      "27 layar untuk 2 aplikasi, 17 untuk pengguna dan 10 untuk kurir, yang menutup siklus dari memilah sampah di rumah sampai sampah diterima kurir.",
  },

  "byd-arista-kalimalang": {
    problem:
      "Calon pembeli mobil listrik butuh banyak informasi sebelum datang ke dealer: model, harga, simulasi kredit, dan jadwal test drive. Website dealer perlu menjawab semuanya sekaligus mengarahkan ke konsultasi.",
    goals: [
      "Membuat mobil mudah dicari berdasarkan nama, jenis, dan rentang harga",
      "Menyediakan simulasi kredit di halaman detail",
      "Menyediakan jalur cepat ke konsultasi WhatsApp dan booking test drive",
    ],
    users: [
      { name: "Calon pembeli", need: "Membandingkan model, harga, dan cicilan sebelum memutuskan." },
      { name: "Pengunjung mobile", need: "Mencari informasi dan menghubungi dealer dari ponsel." },
    ],
    flows: [{ name: "Dari cari sampai test drive", steps: ["Beranda", "Cari: nama, jenis, harga", "Hasil pencarian", "Detail & simulasi kredit", "Konsultasi atau test drive"] }],
    decisions: [
      {
        title: "Dua CTA yang selalu terlihat",
        desc: "Tombol Konsultasi (WhatsApp) dan Test Drive ada di navbar dan hero, karena keduanya tujuan utama dealer.",
        screen: "Beranda",
      },
      {
        title: "Pencarian dengan tiga filter",
        desc: "Pencarian memakai nama model, jenis mobil, dan rentang harga, lalu menampilkan jumlah hasil.",
        screen: "Katalog Mobil",
      },
      {
        title: "Empty state yang membantu",
        desc: "Saat pencarian tidak menemukan mobil, halaman menampilkan ilustrasi dan pesan, bukan halaman kosong.",
        screen: "Hasil Pencarian Kosong",
      },
      {
        title: "Simulasi kredit di detail mobil",
        desc: "Spesifikasi, pilihan warna, dan slider simulasi kredit ada di halaman yang sama dengan tombol konsultasi.",
        screen: "Detail Mobil",
      },
    ],
    outcome:
      "Website dealer dengan 4 halaman desktop dan versi mobile untuk beranda, yang memusatkan semua jalur ke konsultasi dan test drive.",
  },

  desia: {
    problem:
      "Keluarga yang merawat lansia dengan demensia sulit memantau kondisi dan keberadaan pasien setiap saat. Pasien bisa tersesat, jatuh, atau mengalami kondisi jantung yang tidak normal tanpa diketahui.",
    goals: [
      "Memantau kondisi, emosi, posisi tubuh, dan lokasi pasien dari satu aplikasi",
      "Memberi peringatan yang jelas saat terjadi kondisi berbahaya",
      "Membantu pasien mengenali orang di sekitarnya",
    ],
    users: [
      { name: "Keluarga / pendamping", need: "Mengetahui kondisi dan lokasi pasien tanpa harus selalu berada di dekatnya." },
      { name: "Pasien demensia", need: "Dibantu mengenali wajah orang sekitar dan menerima pesan suara dari keluarga." },
    ],
    flows: [
      { name: "Pendaftaran", steps: ["Buat akun", "Isi data pasien", "Kontak darurat", "Integrasikan rompi (scan QR)", "Kenalkan wajah sekitar"] },
      { name: "Pemantauan", steps: ["Beranda: status pasien", "Peringatan muncul", "Menuju lokasi", "Kirim pesan suara"] },
    ],
    decisions: [
      {
        title: "Pendaftaran bertahap",
        desc: "Data pasien diisi dalam 4 langkah dengan indikator progres: data pasien, riwayat medis, perilaku dan kondisi, lalu alamat.",
        screen: "Data Pasien",
      },
      {
        title: "Rompi pintar lewat QR",
        desc: "Perangkat rompi dihubungkan dengan scan QR, bukan input kode manual.",
        screen: "Integrasikan Rompi",
      },
      {
        title: "Status pasien di satu layar",
        desc: "Beranda menampilkan status keseluruhan, detak jantung, posisi tubuh, dan jadwal harian dalam kartu yang mudah dipindai.",
        screen: "Beranda",
      },
      {
        title: "Peringatan dengan satu aksi",
        desc: "Setiap peringatan (risiko jatuh, jantung abnormal, lokasi terlalu jauh) memakai ilustrasi, judul merah, dan satu tombol Menuju Lokasi.",
        screen: "Peringatan Risiko Jatuh",
      },
    ],
    outcome:
      "17 layar yang mencakup pendaftaran pasien, integrasi rompi, pengenalan wajah, pemantauan, dan 3 jenis peringatan darurat.",
  },

  "novara-weather": {
    problem:
      "Aplikasi cuaca sering hanya menampilkan suhu saat ini. Pengguna yang merencanakan aktivitas butuh prakiraan per jam, tren suhu, kualitas udara, dan cuaca beberapa kota sekaligus.",
    goals: [
      "Merangkum cuaca beberapa lokasi dalam satu dashboard",
      "Menampilkan prakiraan per jam dan grafik suhu yang mudah dibaca",
      "Menangani pencarian lokasi, termasuk saat lokasi tidak ditemukan",
    ],
    users: [
      { name: "Pengguna harian", need: "Mengecek cuaca sebelum berangkat dan menyiapkan perlengkapan yang tepat." },
      { name: "Pengguna yang sering bepergian", need: "Memantau cuaca beberapa kota yang disimpan." },
    ],
    flows: [{ name: "Cek & simpan lokasi", steps: ["Dashboard", "Cari lokasi", "Memuat hasil", "Simpan lokasi", "Rekomendasi lokasi"] }],
    decisions: [
      {
        title: "Dashboard tiga lapis",
        desc: "Cuaca lokasi saat ini di atas, prakiraan per jam di tengah, dan grafik statistik suhu di bawah, dari yang paling sering dicek ke yang paling rinci.",
        screen: "Dashboard",
      },
      {
        title: "Kartu lokasi berfoto",
        desc: "Setiap kota memakai foto landmark sebagai latar kartu, sesuai moodboard yang memakai foto kota-kota di Indonesia.",
        screen: "Lokasi Tersimpan",
      },
      {
        title: "State memuat dan kosong",
        desc: "Pencarian punya layar memuat dan layar lokasi tidak ditemukan dengan ilustrasi, sehingga pengguna tahu apa yang sedang terjadi.",
        screen: "Lokasi Tidak Ditemukan",
      },
    ],
    palette: [
      { name: "Simple Blue", hex: "#0D2B45", role: "Warna utama" },
      { name: "Aesthetic Black", hex: "#323441", role: "Warna sekunder" },
    ],
    keywords: ["Professional", "Aesthetic", "Simple", "Elegant"],
    outcome:
      "Dashboard web 4 layar dengan arah visual dari moodboard: biru tua yang tenang, hitam, dan foto kota sebagai identitas lokasi.",
  },

  intera: {
    problem:
      "Siswa tunarungu sering tertinggal saat belajar dari video atau berdiskusi di kelas, karena materi disampaikan lewat suara. Mereka butuh teks, ringkasan, dan cara berkomunikasi yang tidak bergantung pada pendengaran.",
    goals: [
      "Mengubah video pembelajaran menjadi transkrip dan ringkasan",
      "Membuat diskusi kelompok bisa diikuti lewat transkrip real-time",
      "Menjembatani komunikasi lewat penerjemah bahasa isyarat",
    ],
    users: [
      { name: "Siswa tunarungu", need: "Mengikuti materi video dan diskusi kelas tanpa bergantung pada suara." },
      { name: "Guru & teman sekelas", need: "Berkomunikasi dengan siswa tunarungu di sesi belajar bersama." },
    ],
    flows: [
      { name: "Belajar dari video", steps: ["Upload video", "Memproses video", "Video & transkrip", "Ringkasan AI"] },
      { name: "Belajar bersama", steps: ["Masuk kelas live", "Transkrip percakapan", "Diskusi kelompok", "Penerjemah bahasa isyarat"] },
    ],
    decisions: [
      {
        title: "Empat mode di beranda",
        desc: "Beranda menawarkan Sesi Belajar Bersama Guru, Mode Belajar dengan Video, Sesi Komunikasi Bersama, dan Komunikasi Manual, sehingga pengguna memilih sesuai situasinya.",
        screen: "Beranda",
      },
      {
        title: "Transkrip di samping video",
        desc: "Video dan transkrip tampil bersama dengan tab Ringkasan, dan setiap kalimat punya tautan untuk diterjemahkan ke bahasa isyarat.",
        screen: "Video & Transkrip",
      },
      {
        title: "Ringkasan AI yang bisa disimpan",
        desc: "Poin utama materi dirangkum otomatis, lalu bisa diunduh, disimpan, atau diputar ulang.",
        screen: "Ringkasan AI",
      },
      {
        title: "Komunikasi dua arah",
        desc: "Mode komunikasi manual menampilkan ucapan lawan bicara sebagai teks real-time dan mendukung balasan lewat teks atau gestur.",
        screen: "Penerjemah Bahasa Isyarat",
      },
    ],
    outcome:
      "17 layar untuk dua cara belajar, mandiri dari video dan bersama di kelas, dengan teks, ringkasan, dan bahasa isyarat sebagai jembatan.",
  },

  "redesign-apollo": {
    problem:
      "Apollo Global Interactive menjalankan beberapa lini bisnis otomotif: dealership, rental, servis, dan mobil bekas. Website korporatnya perlu menjelaskan semua lini itu dan melayani pembaca yang berbeda, dari pelanggan sampai investor.",
    goals: [
      "Menjelaskan profil, visi, dan misi perusahaan secara ringkas",
      "Menyediakan halaman layanan untuk setiap lini bisnis",
      "Menyediakan investor relations dan berita yang mudah diperbarui",
    ],
    users: [
      { name: "Pelanggan", need: "Menemukan layanan dan lokasi dealer yang dibutuhkan." },
      { name: "Investor & pemangku kepentingan", need: "Membaca informasi perusahaan dan kabar terbaru." },
      { name: "Media & publik", need: "Mengikuti berita dan kegiatan CSR." },
    ],
    flows: [{ name: "Jalur pembaca", steps: ["Beranda", "About Us", "Our Services", "Investor Relations", "News & detail berita"] }],
    decisions: [
      {
        title: "Hero dengan pesan inti",
        desc: "Beranda dibuka dengan “Integrated Automotive, Service Solutions” dan statistik singkat seperti tahun pengalaman dan jumlah produk.",
        screen: "Beranda",
      },
      {
        title: "Satu template untuk banyak layanan",
        desc: "Setiap layanan memakai blok yang sama: foto, deskripsi, lokasi, dan kontak, sehingga lini bisnis baru mudah ditambahkan.",
        screen: "Our Services",
      },
      {
        title: "Halaman khusus investor",
        desc: "Investor Relations dipisah dari berita umum dan memuat informasi untuk pemangku kepentingan.",
        screen: "Investor Relations",
      },
      {
        title: "Berita yang bisa dicari",
        desc: "Halaman News punya pencarian dan filter tanggal terbit, dengan template detail berita dan CSR yang konsisten.",
        screen: "News",
      },
    ],
    outcome:
      "Redesign 7 halaman korporat dengan navigasi yang sama di setiap halaman, serta template berita dan CSR yang bisa dipakai ulang.",
  },

  kampuskita: {
    problem:
      "Di kampus, mahasiswa sering antre lama di kantin, sulit mencari bangku kosong, dan tidak tahu promo makanan di sekitarnya. Di sisi lain, pemilik warung kantin belum punya cara sederhana untuk menerima pesanan online.",
    goals: [
      "Memungkinkan mahasiswa memesan makanan kantin tanpa antre",
      "Menampilkan ketersediaan bangku dan peta kampus",
      "Memberi restoran, kurir, dan admin alat sesuai perannya",
    ],
    users: [
      { name: "Mahasiswa", need: "Memesan makanan, mencari promo, mengecek bangku, dan bergabung dengan komunitas." },
      { name: "Pemilik restoran kantin", need: "Mendaftarkan usaha, mengelola menu, dan memproses pesanan." },
      { name: "Kurir mahasiswa", need: "Mendapat penghasilan tambahan dari mengantar pesanan." },
      { name: "Admin kampus", need: "Memantau pengguna, restoran, kurir, dan komunitas." },
    ],
    flows: [
      { name: "Mahasiswa", steps: ["Beranda", "Cari tempat makan", "Detail restoran", "Pesan", "Lacak kurir"] },
      { name: "Restoran", steps: ["Daftarkan usaha", "Kelola menu & varian", "Terima pesanan", "Proses pesanan"] },
    ],
    decisions: [
      {
        title: "Beranda sebagai pusat layanan",
        desc: "Saldo, shortcut (toko, makan, cek bangku, promo, komunitas), flash sale, dan tempat makan populer ada di satu beranda.",
        screen: "Beranda",
      },
      {
        title: "Cek bangku dengan denah",
        desc: "Ketersediaan bangku tampil sebagai denah berwarna (tersedia dan tidak tersedia) per kantin, lalu bisa langsung dinavigasikan.",
        screen: "Denah Bangku",
      },
      {
        title: "Menu bertingkat untuk restoran",
        desc: "Restoran mengatur menu utama, sub menu, dan varian seperti level pedas, lengkap dengan aturan wajib pilih dan batas pilihan.",
        screen: "Tambah Varian",
      },
      {
        title: "Status pesanan dalam tab",
        desc: "Pesanan restoran dibagi ke tab Menunggu, Berjalan, dan Riwayat, dengan aksi Terima atau Tolak.",
        screen: "Pesanan Masuk",
      },
    ],
    outcome: "29 layar untuk 4 aplikasi dalam satu ekosistem kampus: mahasiswa, restoran, kurir, dan admin.",
  },

  "devstack-lms": {
    problem:
      "Peserta kursus online mudah kehilangan motivasi karena tidak melihat kemajuan belajarnya. Dashboard e-learning perlu menunjukkan progres dan tugas berikutnya dengan jelas.",
    goals: [
      "Menampilkan kelas aktif dan progresnya",
      "Memberi motivasi lewat poin kemajuan dan papan peringkat",
      "Mengingatkan tugas lewat to-do list",
    ],
    users: [{ name: "Peserta kursus", need: "Mengetahui sejauh mana belajarnya dan apa yang harus dikerjakan selanjutnya." }],
    flows: [{ name: "Sesi belajar", steps: ["Buka dashboard", "Lihat progres kelas", "Cek to-do list", "Lanjutkan kelas", "Pantau poin & peringkat"] }],
    decisions: [
      {
        title: "Ringkasan belajar di satu layar",
        desc: "Dashboard merangkum kelas, waktu belajar, dan progres dalam kartu-kartu yang bisa dipindai sekilas.",
        screen: "Dashboard",
      },
      {
        title: "Gamifikasi ringan",
        desc: "Poin kemajuan dan papan peringkat memberi dorongan untuk terus belajar tanpa mengalihkan fokus dari materi.",
        screen: "Kartu Poin Kemajuan",
      },
    ],
    outcome: "Dashboard LMS yang menempatkan progres, poin, peringkat, dan tugas di satu layar.",
  },

  livra: {
    problem:
      "Banyak makanan dan barang belanjaan terbuang karena lupa tanggal kedaluwarsa atau dibeli berlebihan. Mengurangi limbah butuh kebiasaan baru yang konsisten, dan kebiasaan sulit terbentuk tanpa dorongan.",
    goals: [
      "Mencatat belanjaan dan tanggal kedaluwarsa lewat scan kamera",
      "Menampilkan dampak limbah dalam bentuk yang mudah dipahami",
      "Menjaga motivasi lewat gamifikasi dan komunitas",
    ],
    users: [
      { name: "Pengelola rumah tangga", need: "Tahu stok dan barang yang hampir kedaluwarsa sebelum terbuang." },
      { name: "Pengguna sadar lingkungan", need: "Melihat dampak kebiasaannya dan berbagi dengan komunitas." },
    ],
    flows: [{ name: "Dari belanja sampai dampak", steps: ["Scan belanjaan", "Cek potensi berat limbah", "Simpan di rak penyimpanan", "Pohon naik level", "Masak resep anti-sisa"] }],
    decisions: [
      {
        title: "Scan sebagai input utama",
        desc: "Produk dan tanggal kedaluwarsa dicatat lewat kamera dengan panduan pengambilan gambar, agar pengguna tidak perlu mengetik.",
        screen: "Scan Belanjaan",
      },
      {
        title: "Rak penyimpanan dengan pengingat",
        desc: "Barang yang hampir kedaluwarsa diberi label dan hitungan hari, lalu diarahkan ke resep yang bisa memakainya.",
        screen: "Rak Penyimpanan",
      },
      {
        title: "Pohon Kebaikan",
        desc: "Pengurangan limbah divisualkan sebagai pohon yang tumbuh dan naik level, dengan papan peringkat mingguan.",
        screen: "Pohon Kebaikan",
      },
      {
        title: "Komunitas dan barter",
        desc: "Pengguna bisa chat, bergabung dengan grup, dan menawarkan barang untuk ditukar, sehingga barang tidak terbuang.",
        screen: "Barter",
      },
    ],
    outcome:
      "19 layar yang menghubungkan belanja, penyimpanan, resep, dan komunitas menjadi satu kebiasaan minim limbah.",
  },

  likesdm: {
    problem:
      "Penderita diabetes perlu mengatur pola makan, minum obat tepat waktu, dan memantau gula darah setiap hari. Catatan yang tersebar di kertas atau beberapa aplikasi membuat kebiasaan itu sulit dijaga.",
    goals: [
      "Mengumpulkan rekam kesehatan (gula darah, HbA1c, tekanan darah, kolesterol, konsumsi air) di satu tempat",
      "Mengingatkan jadwal minum obat",
      "Membantu mengatur asupan kalori lewat catatan makanan dan resep",
    ],
    users: [
      { name: "Penderita diabetes", need: "Mencatat kondisi dan kebiasaan harian dengan cepat." },
      { name: "Pengguna yang baru didiagnosis", need: "Memahami kondisinya lewat analisis catatan dan artikel kesehatan." },
    ],
    flows: [{ name: "Rutinitas harian", steps: ["Beranda", "Catat gula darah", "Lihat grafik & analisis", "Cek jadwal obat", "Catat makanan", "Catat aktivitas"] }],
    decisions: [
      {
        title: "Onboarding dengan data fisik",
        desc: "Berat badan, tinggi badan, dan status diabetes diminta di awal, agar target kalori dan analisis bisa disesuaikan.",
        screen: "Data Fisik",
      },
      {
        title: "Satu pola untuk semua rekam kesehatan",
        desc: "Gula darah, HbA1c, tekanan darah, kolesterol, dan konsumsi air memakai pola yang sama: kalender, grafik, analisis, lalu tombol tambah catatan.",
        screen: "Riwayat Gula Darah",
      },
      {
        title: "Jadwal obat per jam",
        desc: "Obat ditampilkan per jam dengan status Terlewat atau Sudah, dilengkapi grafik persentase kepatuhan.",
        screen: "Jadwal Obat",
      },
      {
        title: "Kalori yang terlihat",
        desc: "Pola makan menampilkan kalori harian terhadap target, serta karbohidrat, protein, dan lemak, lalu menyarankan resep sehat.",
        screen: "Pola Makan",
      },
    ],
    outcome:
      "20 layar yang menyatukan rekam kesehatan, obat, makanan, resep, dan aktivitas dengan pola interaksi yang seragam.",
  },

  "warung-wibu": {
    problem:
      "Penggemar cosplay sering kesulitan mendapatkan kostum. Membeli terasa mahal untuk dipakai sekali, sementara sewa kostum biasanya diatur lewat chat dengan tanggal yang tidak jelas.",
    goals: [
      "Menyediakan pilihan sewa atau beli dalam satu marketplace",
      "Mempermudah pencarian kostum per kategori dan karakter",
      "Menghadirkan flash sale dan komunitas untuk menjaga keterlibatan",
    ],
    users: [
      { name: "Cosplayer", need: "Menyewa atau membeli kostum untuk acara tertentu dengan harga terjangkau." },
      { name: "Kolektor merchandise", need: "Mencari figure dan merchandise anime." },
    ],
    flows: [{ name: "Sewa atau beli", steps: ["Landing page", "Beranda", "Cari kategori / karakter", "Detail produk", "Beli sekarang", "Pembayaran berhasil"] }],
    decisions: [
      {
        title: "Gaya manga hitam-putih",
        desc: "Ilustrasi manga dan palet hitam-putih membuat aplikasi terasa dekat dengan dunia anime tanpa mengalahkan foto produk.",
        screen: "Landing Page",
      },
      {
        title: "Kategori bergambar",
        desc: "Kategori produk (nendoroid, plush, prize figure, cosplay, manga) memakai thumbnail agar mudah dikenali.",
        screen: "Beranda",
      },
      {
        title: "Flash sale dengan slot waktu",
        desc: "Flash sale dibagi per jam dengan status Telah Berakhir, Berlangsung, dan Akan Datang, lengkap dengan bar stok.",
        screen: "Flash Sale",
      },
      {
        title: "Komunitas dan artikel",
        desc: "Feed komunitas dan artikel berita game/anime memberi pengguna alasan membuka aplikasi selain untuk berbelanja.",
        screen: "Komunitas",
      },
    ],
    outcome: "12 layar marketplace yang menggabungkan belanja, sewa, flash sale, dan komunitas dalam satu aplikasi.",
  },
};
