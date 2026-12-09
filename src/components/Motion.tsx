"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Muncul perlahan dari bawah saat masuk layar. */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Judul yang muncul kata per kata, dengan efek mask. */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  accentLast = false,
  animateOnMount = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  accentLast?: boolean;
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = animateOnMount
    ? { animate: { y: "0%" } }
    : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={reduce ? false : { y: "110%" }}
            {...trigger}
            transition={{ duration: 1.05, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
            {accentLast && i === words.length - 1 ? <span className="text-accent">.</span> : null}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Progres scroll sebuah elemen, dari mulai terlihat sampai keluar layar. */
export function useElementProgress<T extends HTMLElement>(
  offset: ["start end" | "start start" | "start center", "end start" | "end end" | "end center"] = ["start end", "end start"],
) {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, progress: scrollYProgress };
}

/** Elemen yang bergerak lebih lambat/cepat dari scroll (parallax). */
export function Parallax({
  children,
  speed = 60,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { ref, progress } = useElementProgress<HTMLDivElement>();
  const y = useTransform(progress, [0, 1], [speed, -speed]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reduce ? 0 : y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

export function useParallax(progress: MotionValue<number>, from: number, to: number) {
  return useTransform(progress, [0, 1], [from, to]);
}
