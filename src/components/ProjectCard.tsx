"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { platformLabel } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <Link ref={ref} href={`/proyek/${project.slug}`} className="group block" aria-label={`Lihat detail ${project.title}`}>
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-[22px] sm:rounded-[28px]"
        style={{ backgroundColor: project.theme.bg }}
      >
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          <motion.div style={{ y: reduce ? 0 : y }} className="absolute -inset-y-[8%] inset-x-0">
            <Image
              src={project.thumbnail.src}
              alt={`Thumbnail ${project.title}`}
              fill
              sizes="(min-width: 1024px) 46vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25">
          <span className="translate-y-4 scale-90 rounded-full bg-paper px-5 py-3 text-[14px] font-bold text-ink opacity-0 shadow-xl transition-all duration-500 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
            Lihat Detail →
          </span>
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4 px-1">
        <div className="flex gap-4">
          <span className="pt-1 text-[13px] font-bold tabular-nums text-accent">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[22px]">{project.title}</h3>
            <p className="mt-1.5 text-[14px] font-medium text-muted">
              {platformLabel(project.platform)} · {project.type.split("·").pop()?.trim()}
            </p>
          </div>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
