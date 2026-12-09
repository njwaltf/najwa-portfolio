"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AWARDS } from "@/data/profile";
import { Reveal, SplitText } from "./Motion";

const rankStyle = {
  1: "bg-accent text-paper",
  2: "bg-paper text-ink",
  3: "border border-paper/30 text-paper",
} as const;

export default function Awards() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bigY = useTransform(scrollYProgress, [0, 1], ["20%", "-30%"]);
  const wins = AWARDS.filter((a) => a.place === 1).length;

  return (
    <section id="prestasi" ref={ref} className="relative overflow-hidden rounded-t-[40px] bg-ink py-24 text-paper sm:rounded-t-[64px] sm:py-32">
      <motion.p
        aria-hidden
        style={{ y: reduce ? 0 : bigY }}
        className="pointer-events-none absolute -right-6 top-0 select-none text-[clamp(160px,30vw,420px)] font-extrabold leading-none tracking-[-0.06em] text-paper/[0.04]"
      >
        0{AWARDS.length}
      </motion.p>
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-paper/55">Penghargaan & Lomba</p>
            </Reveal>
            <h2 className="display mt-4 text-[clamp(48px,7.5vw,112px)]">
              <SplitText text="Prestasi" accentLast />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <div className="flex gap-10">
              <div>
                <p className="text-[48px] font-extrabold tracking-[-0.04em]">{AWARDS.length}</p>
                <p className="text-[14px] font-semibold text-paper/55">Penghargaan</p>
              </div>
              <div>
                <p className="text-[48px] font-extrabold tracking-[-0.04em] text-accent">{wins}×</p>
                <p className="text-[14px] font-semibold text-paper/55">Juara 1</p>
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-16">
          {AWARDS.map((a, i) => (
            <Reveal as="li" key={a.title + a.date} delay={i * 0.03} y={24}>
              <div className="group grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-2 border-t border-paper/12 py-7 transition-colors duration-500 hover:bg-paper/[0.03] sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-x-8 sm:px-4">
                <span className={`inline-flex w-fit items-center rounded-full px-4 py-2 text-[14px] font-extrabold ${rankStyle[a.place]}`}>
                  {a.rank}
                </span>
                <div>
                  <h3 className="text-[19px] font-bold leading-snug tracking-[-0.01em] transition-transform duration-500 group-hover:translate-x-2 sm:text-[22px]">
                    {a.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-paper/55">
                    {a.org}
                    {a.extra ? <span className="text-accent"> · {a.extra}</span> : null}
                  </p>
                </div>
                <span className="col-start-2 text-[15px] font-semibold text-paper/55 sm:col-start-auto sm:text-right">{a.date}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
