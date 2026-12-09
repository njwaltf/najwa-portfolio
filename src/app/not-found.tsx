import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-4 text-[clamp(56px,10vw,140px)]">
          Tidak ditemukan<span className="text-accent">.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[420px] text-[18px] text-ink-2">Halaman yang kamu cari tidak ada atau sudah dipindahkan.</p>
        <Link href="/" className="mt-10 inline-flex rounded-full bg-ink px-7 py-4 text-[16px] font-bold text-paper hover:bg-accent">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
