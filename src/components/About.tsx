"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PROFILE, SKILLS } from "@/data/profile";
import { Reveal, SplitText } from "./Motion";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const shapeY = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const shapeR = useTransform(scrollYProgress, [0, 1], [-20, 40]);

  return (
    <section id="tentang" ref={ref} className="relative overflow-hidden bg-paper-2/60 py-24 sm:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-5">
          <motion.div
            aria-hidden
            style={{ y: reduce ? 0 : shapeY, rotate: reduce ? 0 : shapeR }}
            className="absolute -left-6 top-10 size-40 rounded-[40px] bg-accent sm:size-56"
          />
          <motion.div style={{ y: reduce ? 0 : cardY }} className="relative lg:sticky lg:top-28">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[32px] bg-[#d9d6d0] shadow-[0_40px_80px_-40px_rgba(21,23,28,0.55)]">
              <motion.div style={{ y: reduce ? 0 : imgY }} className="absolute inset-x-0 top-0 h-[115%]">
                <Image
                  src="/images/najwa-portrait.jpg"
                  alt={`Potret ${PROFILE.name}`}
                  fill
                  sizes="(min-width: 1024px) 34vw, 90vw"
                  className="object-cover object-top"
                />
              </motion.div>
            </div>
            <div className="absolute -bottom-6 left-0 rounded-[22px] bg-ink px-6 py-5 text-paper shadow-2xl sm:left-4">
              <p className="text-[13px] font-semibold text-paper/60">Berbasis di</p>
              <p className="mt-1 text-[17px] font-bold">{PROFILE.location}</p>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="eyebrow">Tentang Saya</p>
          </Reveal>
          <h2 className="display mt-4 text-[clamp(40px,5.6vw,80px)]">
            <SplitText text="Desain yang berpusat pada pengguna" accentLast />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[640px] text-[18px] leading-[1.75] text-ink-2 sm:text-[19px]">{PROFILE.summary}</p>
          </Reveal>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {SKILLS.map((g, i) => (
              <Reveal key={g.group} delay={0.05 * i}>
                <h3 className="border-t border-line pt-5 text-[13px] font-bold uppercase tracking-[0.18em] text-muted">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="chip bg-paper ring-1 ring-ink/5 transition-colors hover:bg-ink hover:text-paper">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
