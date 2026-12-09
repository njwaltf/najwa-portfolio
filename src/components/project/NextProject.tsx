"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { platformLabel } from "@/data/projects";

export default function NextProject({ next, prev }: { next: Project; prev: Project }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, -3]);

  return (
    <section className="bg-paper">
      <div className="container-x flex items-center justify-between py-8 text-[15px] font-bold">
        <Link href={`/proyek/${prev.slug}`} className="text-muted transition-colors hover:text-ink">
          ← {prev.title}
        </Link>
        <Link href="/#proyek" className="text-muted transition-colors hover:text-ink">
          Semua Proyek
        </Link>
      </div>
      <Link
        ref={ref}
        href={`/proyek/${next.slug}`}
        className="group relative block overflow-hidden"
        style={{ backgroundColor: next.theme.bg, color: next.theme.ink }}
      >
        <div className="container-x relative grid min-h-[520px] items-center gap-10 py-20 md:grid-cols-2">
          <div className="relative z-10">
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] opacity-60">Proyek Berikutnya</p>
            <h2 className="display mt-5 text-[clamp(44px,6.5vw,104px)] transition-transform duration-700 group-hover:translate-x-3">
              {next.title}
            </h2>
            <p className="mt-5 text-[17px] font-semibold opacity-70">
              {platformLabel(next.platform)} · {next.type.split("·").pop()?.trim()}
            </p>
            <span
              className="mt-10 inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[15px] font-bold transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundColor: next.theme.ink, color: next.theme.bg }}
            >
              Lihat Proyek →
            </span>
          </div>
          <motion.div
            style={reduce ? undefined : { y, rotate }}
            className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.6)] transition-transform duration-700 group-hover:scale-[1.03]"
          >
            <Image src={next.thumbnail.src} alt={`Thumbnail ${next.title}`} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover" />
          </motion.div>
        </div>
      </Link>
    </section>
  );
}
