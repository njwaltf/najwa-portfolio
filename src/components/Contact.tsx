"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLenis } from "lenis/react";
import { useRef } from "react";
import { PROFILE } from "@/data/profile";
import { Reveal, SplitText } from "./Motion";

const ROWS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "Telepon", value: PROFILE.phone, href: PROFILE.phoneHref },
  { label: "LinkedIn", value: PROFILE.linkedin, href: PROFILE.linkedinHref, external: true },
  { label: "CV", value: "Unduh CV (PDF)", href: PROFILE.cv, external: true },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [64, 0]);

  return (
    <section id="kontak" ref={ref} className="bg-ink">
      <motion.div
        style={reduce ? undefined : { scale, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
        className="origin-bottom overflow-hidden bg-accent text-paper"
      >
        <div className="container-x pb-10 pt-24 sm:pt-32">
          <Reveal>
            <p className="eyebrow text-paper/75">Hubungi Saya</p>
          </Reveal>
          <h2 className="display mt-5 text-[clamp(56px,10vw,160px)]">
            <SplitText text="Mari bekerja sama" accentLast />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[560px] text-[19px] leading-relaxed text-paper/90">
              Punya proyek, posisi magang, atau ingin berdiskusi soal desain? Kirim pesan, saya akan membalas secepatnya.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a
              href={`mailto:${PROFILE.email}`}
              className="group mt-10 inline-flex items-center gap-4 rounded-full bg-ink py-3 pl-7 pr-3 text-[17px] font-bold text-paper transition-colors hover:bg-paper hover:text-ink sm:text-[20px]"
            >
              {PROFILE.email}
              <span className="grid size-12 place-items-center rounded-full bg-accent text-paper transition-transform duration-500 group-hover:rotate-45">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </Reveal>

          <ul className="mt-20 grid border-t border-paper/25 sm:grid-cols-2 lg:grid-cols-4">
            {ROWS.map((r) => (
              <li key={r.label} className="border-b border-paper/25 py-6 sm:pr-6 lg:border-b-0">
                <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-paper/70">{r.label}</p>
                <a
                  href={r.href}
                  {...(r.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="mt-2 block break-words text-[16px] font-bold underline decoration-paper/0 underline-offset-4 transition-all hover:decoration-paper"
                >
                  {r.value}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-paper/25 pt-8 sm:flex-row sm:items-center">
            <p className="text-[14px] font-semibold text-paper/80">
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}
            </p>
            <button
              type="button"
              onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
              className="inline-flex items-center gap-2 rounded-full border border-paper/40 px-5 py-2.5 text-[14px] font-bold transition-colors hover:bg-paper hover:text-accent"
            >
              Kembali ke atas ↑
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
