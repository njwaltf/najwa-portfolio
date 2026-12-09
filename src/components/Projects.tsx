"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { EASE, Reveal, SplitText } from "./Motion";

const FILTERS = [
  { id: "all", label: "Semua" },
  { id: "web", label: "Website" },
  { id: "mobile", label: "Mobile & Game" },
] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start end", "end start"] });
  const rightY = useTransform(scrollYProgress, [0, 1], [180, -180]);

  const list = useMemo(
    () => PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.platform === filter),
    [filter],
  );
  const left = list.filter((_, k) => k % 2 === 0);
  const right = list.filter((_, k) => k % 2 === 1);
  const count = (id: string) => (id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.platform === id).length);

  return (
    <section id="proyek" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Karya Pilihan · {PROJECTS.length} Proyek</p>
            </Reveal>
            <h2 className="display mt-4 text-[clamp(48px,7.5vw,112px)]">
              <SplitText text="Proyek" accentLast />
            </h2>
          </div>
          <Reveal delay={0.1} className="max-w-[440px]">
            <p className="text-[17px] leading-relaxed text-ink-2">
              Website, aplikasi mobile, dashboard, dan game. Pilih proyek untuk melihat mockup, UX case study, dan
              tampilan layarnya.
            </p>
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter proyek">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-full px-5 py-2.5 text-[14px] font-bold transition-colors ${
                    filter === f.id ? "text-paper" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {filter === f.id && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.5, ease: EASE }} />
                  )}
                  <span className="relative">
                    {f.label} <span className="opacity-60">{count(f.id)}</span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div ref={gridRef} className="mt-16 sm:mt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {/* mobile: one column */}
              <div className="grid gap-14 md:hidden">
                {list.map(({ p, i }) => (
                  <Reveal key={p.slug}>
                    <ProjectCard project={p} index={i} />
                  </Reveal>
                ))}
              </div>
              {/* desktop: two columns, the right one moves at a different speed */}
              <div className="hidden grid-cols-2 gap-x-10 md:grid lg:gap-x-14">
                <div className="flex flex-col gap-20">
                  {left.map(({ p, i }) => (
                    <Reveal key={p.slug}>
                      <ProjectCard project={p} index={i} />
                    </Reveal>
                  ))}
                </div>
                <motion.div style={{ y: reduce ? 0 : rightY }} className="flex flex-col gap-20 pt-40">
                  {right.map(({ p, i }) => (
                    <Reveal key={p.slug}>
                      <ProjectCard project={p} index={i} />
                    </Reveal>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
