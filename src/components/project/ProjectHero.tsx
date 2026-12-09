"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { platformLabel } from "@/data/projects";
import { EASE, SplitText } from "../Motion";

export default function ProjectHero({ project, index, total }: { project: Project; index: number; total: number }) {
  const { theme } = project;
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(p, [0, 1], [0, -120]);
  const textO = useTransform(p, [0, 0.6], [1, 0]);
  const { scrollYProgress: ip } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgScale = useTransform(ip, [0, 0.45], [0.86, 1]);
  const imgInner = useTransform(ip, [0, 1], ["-6%", "6%"]);

  const meta = [
    { label: "Platform", value: platformLabel(project.platform) },
    { label: "Kategori", value: project.type },
    ...(project.role ? [{ label: "Peran", value: project.role }] : []),
    ...(project.year ? [{ label: "Tahun", value: project.year }] : []),
  ];

  return (
    <section ref={ref} style={{ backgroundColor: theme.bg, color: theme.ink }} className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[620px] rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: theme.accent }}
      />
      <motion.div style={reduce ? undefined : { y: textY, opacity: textO }} className="container-x relative">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/#proyek"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-bold transition-opacity hover:opacity-70"
            style={{ borderColor: `${theme.ink}33` }}
          >
            ← Semua Proyek
          </Link>
          <span className="text-[14px] font-bold opacity-60">
            {String(index + 1).padStart(2, "0")} / {total}
          </span>
        </div>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="mt-14 text-[13px] font-bold uppercase tracking-[0.2em]"
          style={{ color: theme.accent === theme.ink ? undefined : theme.accent, opacity: theme.accent === theme.ink ? 0.7 : 1 }}
        >
          {project.type}
        </motion.p>
        <h1 className="display mt-5 max-w-[1100px] text-[clamp(48px,8.4vw,128px)]">
          <SplitText text={project.title} animateOnMount delay={0.15} stagger={0.07} />
        </h1>
        {project.tagline && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
            className="mt-5 text-[22px] font-bold tracking-[-0.01em] opacity-80 sm:text-[26px]"
          >
            {project.tagline}
          </motion.p>
        )}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.55 }}
          className="mt-12 grid gap-10 border-t pt-8 lg:grid-cols-12"
          style={{ borderColor: `${theme.ink}26` }}
        >
          <p className="text-[19px] leading-[1.7] opacity-85 lg:col-span-6 sm:text-[21px]">{project.description}</p>
          <dl className="grid grid-cols-2 gap-6 lg:col-span-5 lg:col-start-8">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-[13px] font-bold uppercase tracking-[0.16em] opacity-55">{m.label}</dt>
                <dd className="mt-2 text-[16px] font-bold">{m.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>

      <div ref={imgRef} className="container-x relative mt-16">
        <motion.div
          style={reduce ? undefined : { scale: imgScale }}
          className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.55)] sm:rounded-[36px]"
        >
          <motion.div style={reduce ? undefined : { y: imgInner }} className="absolute -inset-y-[7%] inset-x-0">
            <Image
              src={project.thumbnail.src}
              alt={`Thumbnail ${project.title}`}
              fill
              priority
              quality={85}
              sizes="(min-width: 1320px) 1240px, 94vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
