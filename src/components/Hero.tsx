"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PROFILE, STATS } from "@/data/profile";
import { EASE, SplitText } from "./Motion";
import { useAnchorNav } from "./Navbar";

function RotatingBadge() {
  const text = "PRODUCT DESIGNER • UI/UX DESIGNER • ";
  return (
    <div className="relative grid size-[112px] place-items-center rounded-full bg-ink text-paper shadow-xl sm:size-[128px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin-slow_14s_linear_infinite]" aria-hidden>
        <defs>
          <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-current text-[9.4px] font-bold tracking-[0.18em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="grid size-10 place-items-center rounded-full bg-accent">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      </span>
    </div>
  );
}

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-[15px] font-bold shadow-[0_18px_40px_-18px_rgba(21,23,28,0.5)] sm:text-[17px] ${className}`}
    >
      {children}
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const go = useAnchorNav();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const textY = useTransform(p, [0, 1], [0, -90]);
  const textOpacity = useTransform(p, [0, 0.7], [1, 0]);
  const photoY = useTransform(p, [0, 1], [0, 140]);
  const circleY = useTransform(p, [0, 1], [0, 60]);
  const circleScale = useTransform(p, [0, 1], [1, 1.12]);
  const pillA = useTransform(p, [0, 1], [0, -160]);
  const pillB = useTransform(p, [0, 1], [0, -60]);
  const pillC = useTransform(p, [0, 1], [0, -240]);
  const m = (v: unknown) => (reduce ? undefined : v);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:min-h-[100svh] lg:pb-10 lg:pt-36">
      {/* soft background shapes */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-accent/10 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(21,23,28,0.12)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="container-x relative grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
        <motion.div style={m({ y: textY, opacity: textOpacity }) as never} className="lg:col-span-7 lg:pb-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-paper/70 py-2 pl-2 pr-4 backdrop-blur"
          >
            <span className="relative flex size-6 items-center justify-center rounded-full bg-accent/15">
              <span className="absolute size-2.5 animate-ping rounded-full bg-accent/60" />
              <span className="size-2.5 rounded-full bg-accent" />
            </span>
            <span className="text-[14px] font-semibold text-ink-2">
              {PROFILE.role} · Jakarta
            </span>
          </motion.div>

          <h1 className="display mt-7 text-[clamp(60px,8.8vw,140px)] text-ink">
            <span className="block text-[0.34em] font-bold tracking-[-0.03em] text-muted">
              <SplitText text="Halo, saya" animateOnMount delay={0.2} />
            </span>
            <SplitText text="Najwa Latifah" accentLast animateOnMount delay={0.32} stagger={0.1} />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
            className="mt-7 max-w-[560px] text-[18px] leading-[1.65] text-ink-2 sm:text-[20px]"
          >
            Saya mendesain website, aplikasi mobile, dan game yang mudah dipahami, mulai dari riset
            pengguna, usability testing, sampai design system yang siap dibangun engineer.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/#proyek"
              onClick={(e) => go(e, "/#proyek")}
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-[16px] font-bold text-paper transition-colors hover:bg-accent"
            >
              Lihat Proyek
              <span className="grid size-10 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </Link>
            <a
              href={PROFILE.cv}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-4 text-[16px] font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              Unduh CV
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" />
              </svg>
            </a>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.05 }}
            className="mt-14 grid max-w-[620px] grid-cols-2 gap-y-6 border-t border-line pt-7 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label} className="pr-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[34px] font-extrabold tracking-[-0.04em] text-ink sm:text-[40px]">{s.value}</dd>
                <dd className="mt-1 text-[13px] font-semibold text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* photo composition */}
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:-mt-4 lg:max-w-none">
          <div className="relative mx-auto aspect-[4/5] w-full lg:h-[min(calc(100svh-170px),660px)] lg:min-h-[480px] lg:w-auto">
            <motion.div
              style={m({ y: circleY, scale: circleScale }) as never}
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.25 }}
              className="absolute bottom-0 left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full bg-accent"
            />
            <div aria-hidden className="absolute bottom-[4%] left-1/2 aspect-square w-[108%] -translate-x-1/2 rounded-full border border-dashed border-ink/15" />
            <motion.div
              style={m({ y: photoY }) as never}
              initial={reduce ? false : { y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.45 }}
              className="absolute inset-x-0 bottom-0 top-[2%] [mask-image:linear-gradient(to_bottom,black_88%,transparent)]"
            >
              <Image
                src="/images/najwa-cutout.png"
                alt={`Foto ${PROFILE.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-contain object-bottom"
              />
            </motion.div>

            <motion.div style={m({ y: pillA }) as never} className="absolute -left-2 top-[18%] sm:-left-8">
              <div className="animate-[float-y_6s_ease-in-out_infinite]">
                <Pill className="-rotate-[8deg] bg-ink text-paper">UI/UX Designer</Pill>
              </div>
            </motion.div>
            <motion.div style={m({ y: pillB }) as never} className="absolute -right-1 top-[46%] sm:-right-6">
              <div className="animate-[float-y_7s_ease-in-out_infinite_0.6s]">
                <Pill className="rotate-[7deg] bg-paper text-ink ring-1 ring-ink/10">
                  <span className="size-2 rounded-full bg-accent" /> Design System
                </Pill>
              </div>
            </motion.div>
            <motion.div style={m({ y: pillC }) as never} className="absolute -left-1 bottom-[16%] sm:-left-10">
              <div className="animate-[float-y_8s_ease-in-out_infinite_1.2s]">
                <Pill className="-rotate-[3deg] bg-paper text-ink ring-1 ring-ink/10">Web · Mobile · Game</Pill>
              </div>
            </motion.div>
            <div className="absolute -right-2 -top-2 sm:right-2">
              <RotatingBadge />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
