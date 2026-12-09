"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Screen } from "@/data/projects";

const PHONE_RATIO = 932 / 430;

/** Isi gambar yang lebih tinggi dari bingkainya ikut "bergulir" saat halaman di-scroll. */
function PanImage({ s, visible, sizes, range = [0.15, 0.85] }: { s: Screen; visible: number; sizes: string; range?: [number, number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, range, ["0%", `-${((1 - visible) * 100).toFixed(2)}%`]);
  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-x-0 top-0">
        <Image src={s.src} alt={s.caption} width={s.width} height={s.height} sizes={sizes} className="h-auto w-full" />
      </motion.div>
    </div>
  );
}

export function BrowserBar({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-2 border-b border-ink/10 bg-[#F7F6F3] ${compact ? "h-7 px-3" : "h-10 px-4"}`}>
      <span className={`rounded-full bg-[#FF5F57] ${compact ? "size-2" : "size-3"}`} />
      <span className={`rounded-full bg-[#FEBC2E] ${compact ? "size-2" : "size-3"}`} />
      <span className={`rounded-full bg-[#28C840] ${compact ? "size-2" : "size-3"}`} />
      <span className={`ml-3 w-1/3 max-w-[320px] rounded-md bg-white ring-1 ring-ink/10 ${compact ? "h-3.5" : "h-5"}`} />
    </div>
  );
}

/** Layar HP dalam bingkai ponsel. Layar yang panjang bergulir mengikuti scroll. */
export function PhoneFrame({ s, sizes, pan = true, className = "" }: { s: Screen; sizes: string; pan?: boolean; className?: string }) {
  const tall = s.height / s.width > PHONE_RATIO * 1.06;
  return (
    <div className={`relative rounded-[40px] bg-ink p-[8px] shadow-[0_40px_70px_-35px_rgba(21,23,28,0.65)] ${className}`}>
      <div className="relative aspect-[430/932] overflow-hidden rounded-[32px] bg-white">
        {tall && pan ? (
          <PanImage s={s} visible={PHONE_RATIO / (s.height / s.width)} sizes={sizes} />
        ) : (
          <Image src={s.src} alt={s.caption} fill sizes={sizes} className="object-cover object-top" />
        )}
      </div>
      <span aria-hidden className="absolute left-1/2 top-[16px] h-[16px] w-[30%] -translate-x-1/2 rounded-full bg-ink" />
    </div>
  );
}

/** Halaman web dalam bingkai browser. `pan` = halaman panjang bergulir di dalam bingkai. */
export function BrowserFrame({
  s,
  sizes,
  pan = true,
  aspect = 16 / 10,
  compact = false,
  className = "",
}: {
  s: Screen;
  sizes: string;
  pan?: boolean;
  aspect?: number;
  compact?: boolean;
  className?: string;
}) {
  const visible = Math.min(1, (1 / aspect) * (s.width / s.height));
  return (
    <div className={`overflow-hidden rounded-[14px] bg-white shadow-[0_40px_80px_-40px_rgba(21,23,28,0.5)] ring-1 ring-ink/10 sm:rounded-[20px] ${className}`}>
      <BrowserBar compact={compact} />
      <div className="relative overflow-hidden" style={{ aspectRatio: aspect }}>
        {pan && visible < 1 ? (
          <PanImage s={s} visible={visible} sizes={sizes} range={[0.1, 0.9]} />
        ) : (
          <Image src={s.src} alt={s.caption} fill sizes={sizes} className="object-cover object-top" />
        )}
      </div>
    </div>
  );
}

/** Layar HP mendatar (game AR). */
export function LandscapeFrame({ s, sizes, className = "" }: { s: Screen; sizes: string; className?: string }) {
  return (
    <div className={`relative rounded-[30px] bg-ink p-[8px] shadow-[0_40px_70px_-35px_rgba(21,23,28,0.65)] ${className}`}>
      <div className="relative overflow-hidden rounded-[23px]" style={{ aspectRatio: `${s.width} / ${s.height}` }}>
        <Image src={s.src} alt={s.caption} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}

/** Pilih bingkai sesuai jenis layar. */
export function ScreenFrame({ s, sizes, pan = true, className = "" }: { s: Screen; sizes: string; pan?: boolean; className?: string }) {
  if (s.kind === "mobile" || s.kind === "mobilepage") return <PhoneFrame s={s} sizes={sizes} pan={pan} className={className} />;
  if (s.kind === "landscape") return <LandscapeFrame s={s} sizes={sizes} className={className} />;
  if (s.kind === "card")
    return (
      <div className={`overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-30px_rgba(21,23,28,0.5)] ring-1 ring-ink/10 ${className}`}>
        <Image src={s.src} alt={s.caption} width={s.width} height={s.height} sizes={sizes} className="h-auto w-full" />
      </div>
    );
  return <BrowserFrame s={s} sizes={sizes} pan={pan && s.kind === "page"} className={className} />;
}
