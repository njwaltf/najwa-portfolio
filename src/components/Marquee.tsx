"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const A = ["Website Design", "Mobile App", "Dashboard", "Game UI", "Design System", "UX Research", "Usability Testing"];
const B = ["Figma", "Wireframe", "Prototype", "High-Fidelity UI", "User Flow", "Komponen Reusable", "Handoff ke Engineer"];

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-6 shrink-0 ${className}`} aria-hidden>
      <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="currentColor" />
    </svg>
  );
}

function Row({ items }: { items: string[] }) {
  const all = [...items, ...items, ...items];
  return (
    <div className="flex items-center gap-8 whitespace-nowrap py-5 pr-8">
      {all.map((t, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className="text-[26px] font-extrabold tracking-[-0.03em] sm:text-[34px]">{t}</span>
          <Star />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-33%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-33%", "0%"]);

  return (
    <div ref={ref} className="relative z-10 -my-2 overflow-hidden py-20" aria-hidden>
      <div className="-mx-10 rotate-[3.5deg] bg-ink text-paper">
        <motion.div style={{ x: reduce ? 0 : x2 }}>
          <Row items={B} />
        </motion.div>
      </div>
      <div className="-mx-10 -mt-[70px] -rotate-[3deg] bg-accent text-paper shadow-[0_20px_50px_-20px_rgba(232,85,61,0.6)] sm:-mt-[84px]">
        <motion.div style={{ x: reduce ? 0 : x1 }}>
          <Row items={A} />
        </motion.div>
      </div>
    </div>
  );
}
