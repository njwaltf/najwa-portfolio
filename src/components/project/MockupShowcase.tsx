"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { Reveal, SplitText } from "../Motion";
import { BrowserFrame, LandscapeFrame, PhoneFrame, ScreenFrame } from "./Frames";

function useLayer(p: MotionValue<number>, from: number, to: number) {
  return useTransform(p, [0, 1], [from, to]);
}

export default function MockupShowcase({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const l0 = useLayer(p, 140, -60);
  const l1 = useLayer(p, 90, -90);
  const l2 = useLayer(p, 40, -120);
  const l3 = useLayer(p, 110, -70);
  const l4 = useLayer(p, 170, -40);
  const rot = useLayer(p, -4, 3);
  const layers = [l0, l1, l2, l3, l4];
  const y = (i: number) => (reduce ? 0 : layers[i % layers.length]);

  const { theme } = project;
  const shots = project.mockup.map((i) => project.screens[i]).filter(Boolean);
  const groups = new Set(project.screens.map((s) => s.group)).size;
  const kind = shots[0]?.kind;

  let stage: React.ReactNode;
  if (kind === "mobile" || kind === "mobilepage") {
    // 3–5 ponsel berjejer, yang tengah paling besar
    const n = shots.length;
    const order = n >= 5 ? [0, 1, 2, 3, 4] : shots.map((_, i) => i);
    const size = (i: number) => {
      const d = Math.abs(i - Math.floor(n / 2));
      return d === 0 ? "w-[230px] sm:w-[260px] lg:w-[290px]" : d === 1 ? "w-[190px] sm:w-[220px] lg:w-[245px]" : "w-[200px] lg:w-[215px]";
    };
    const drop = (i: number) => {
      const d = Math.abs(i - Math.floor(n / 2));
      return d === 0 ? "mt-0" : d === 1 ? "mt-16" : "mt-32";
    };
    stage = (
      <div className="flex items-start justify-center gap-4 px-4 pt-14 sm:gap-6 sm:pt-20 lg:gap-8">
        {order.map((i) => {
          const d = Math.abs(i - Math.floor(n / 2));
          return (
            <motion.div
              key={shots[i].src}
              style={{ y: y(i) }}
              className={`${size(i)} ${drop(i)} shrink-0 ${d === 2 ? "hidden lg:block" : d === 1 ? "hidden sm:block" : ""}`}
            >
              <PhoneFrame s={shots[i]} sizes="300px" />
            </motion.div>
          );
        })}
      </div>
    );
  } else if (kind === "landscape") {
    stage = (
      <div className="relative mx-auto max-w-[1100px] px-5 pb-16 pt-14 sm:px-10 sm:pt-20">
        <motion.div style={{ y: y(2) }} className="relative z-10 mx-auto w-[86%] sm:w-[66%]">
          <LandscapeFrame s={shots[0]} sizes="(min-width: 1024px) 720px, 86vw" />
        </motion.div>
        {shots[1] && (
          <motion.div style={{ y: y(0), rotate: reduce ? 0 : rot }} className="relative z-20 -mt-[6%] ml-0 w-[60%] sm:-mt-[12%] sm:w-[44%]">
            <LandscapeFrame s={shots[1]} sizes="(min-width: 1024px) 480px, 60vw" />
          </motion.div>
        )}
        {shots[2] && (
          <motion.div style={{ y: y(4) }} className="relative z-20 -mt-[22%] ml-auto w-[60%] sm:-mt-[24%] sm:w-[44%]">
            <LandscapeFrame s={shots[2]} sizes="(min-width: 1024px) 480px, 60vw" />
          </motion.div>
        )}
      </div>
    );
  } else {
    // website / dashboard: jendela utama + layar kedua (browser atau ponsel)
    const second = shots[1];
    stage = (
      <div className="relative mx-auto max-w-[1180px] px-5 pb-16 pt-14 sm:px-10 sm:pt-20">
        <motion.div style={{ y: y(2) }} className="relative z-10 w-full sm:w-[82%]">
          <BrowserFrame s={shots[0]} sizes="(min-width: 1320px) 960px, 90vw" pan={shots[0].kind === "page"} />
        </motion.div>
        {second &&
          (second.kind === "mobilepage" || second.kind === "mobile" ? (
            <motion.div style={{ y: y(4) }} className="absolute bottom-6 right-5 z-20 w-[26%] min-w-[120px] max-w-[250px] sm:right-10">
              <PhoneFrame s={second} sizes="250px" />
            </motion.div>
          ) : second.kind === "card" ? (
            <motion.div style={{ y: y(4) }} className="absolute bottom-10 right-5 z-20 w-[34%] max-w-[300px] sm:right-10">
              <ScreenFrame s={second} sizes="300px" />
            </motion.div>
          ) : (
            <motion.div style={{ y: y(4) }} className="relative z-20 -mt-[18%] ml-auto hidden w-[50%] sm:block">
              <BrowserFrame s={second} sizes="(min-width: 1320px) 600px, 50vw" pan={second.kind === "page"} compact />
            </motion.div>
          ))}
      </div>
    );
  }

  return (
    <section className="pt-24 sm:pt-32">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Mockup · {project.screens.length} layar{groups > 1 ? ` · ${groups} alur` : ""}</p>
            </Reveal>
            <h2 className="display mt-4 text-[clamp(40px,4.8vw,72px)]">
              <SplitText text="Mockup Desain" accentLast />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[380px] text-[16px] leading-relaxed text-muted">
              Layar asli dari desain {project.title}, ditampilkan di perangkatnya. Layar yang panjang ikut bergulir saat halaman di-scroll.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="container-x">
        <div
          ref={ref}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[44px]"
          style={{ backgroundColor: theme.bg, minHeight: kind === "mobile" || kind === "mobilepage" ? undefined : 0 }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-24 size-[520px] rounded-full opacity-30 blur-3xl"
            style={{ backgroundColor: theme.accent }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:26px_26px]"
            style={{ color: theme.ink }}
          />
          <div className={`relative ${kind === "mobile" || kind === "mobilepage" ? "h-[600px] sm:h-[720px] lg:h-[780px]" : ""}`}>{stage}</div>
        </div>
      </div>
    </section>
  );
}
