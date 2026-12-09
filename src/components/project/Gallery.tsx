"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import type { Project, Screen } from "@/data/projects";
import { EASE, Parallax, Reveal } from "../Motion";
import { BrowserFrame, LandscapeFrame, PhoneFrame, ScreenFrame } from "./Frames";

type OpenFn = (s: Screen) => void;

function Caption({ n, s, onOpen, hint }: { n: number; s: Screen; onOpen: OpenFn; hint?: string }) {
  return (
    <div className="mt-4 flex items-center justify-between gap-3 px-1">
      <p className="text-[15px] font-bold text-ink">
        <span className="mr-2 text-accent">{String(n).padStart(2, "0")}</span>
        {s.caption}
      </p>
      {hint && (
        <button type="button" onClick={() => onOpen(s)} className="shrink-0 text-[14px] font-bold text-muted underline-offset-4 hover:text-ink hover:underline">
          {hint}
        </button>
      )}
    </div>
  );
}

function Zoom({ s, onOpen, children, lift = true }: { s: Screen; onOpen: OpenFn; children: React.ReactNode; lift?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(s)}
      className={`block w-full cursor-zoom-in text-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${lift ? "hover:-translate-y-2" : ""}`}
      aria-label={`Perbesar ${s.caption}`}
    >
      {children}
    </button>
  );
}

function Lightbox({ s, onClose }: { s: Screen | null; onClose: () => void }) {
  const lenis = useLenis();
  useEffect(() => {
    if (!s) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [s, lenis, onClose]);

  const wide = s ? s.kind === "page" || s.kind === "web" || s.kind === "landscape" : false;
  const tallPhone = s ? (s.kind === "mobile" || s.kind === "mobilepage") && s.height / s.width > 2.3 : false;
  return (
    <AnimatePresence>
      {s && (
        <motion.div
          className="fixed inset-0 z-[70] bg-ink/92 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={s.caption}
        >
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 text-paper sm:px-8">
            <p className="text-[15px] font-bold">{s.caption}</p>
            <button type="button" onClick={onClose} className="rounded-full bg-paper px-4 py-2 text-[14px] font-bold text-ink">
              Tutup ✕
            </button>
          </div>
          <div data-lenis-prevent className="h-full overflow-y-auto px-4 pb-10 pt-20 sm:px-8">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className={`mx-auto ${wide ? "max-w-[1200px]" : "max-w-[430px]"}`}
            >
              <Image
                src={s.src}
                alt={s.caption}
                width={s.width}
                height={s.height}
                sizes={wide ? "(min-width: 1200px) 1200px, 100vw" : "430px"}
                quality={85}
                className={`mx-auto h-auto rounded-[14px] ${wide || tallPhone ? "w-full" : "max-h-[85vh] w-auto"}`}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function GroupGrid({ items, onOpen }: { items: { s: Screen; n: number }[]; onOpen: OpenFn }) {
  const pages = items.filter(({ s }) => s.kind === "page");
  const webs = items.filter(({ s }) => s.kind === "web");
  const lands = items.filter(({ s }) => s.kind === "landscape");
  const phones = items.filter(({ s }) => s.kind === "mobile" || s.kind === "mobilepage");
  const cards = items.filter(({ s }) => s.kind === "card");
  const speeds = [0, 70, 30, 90];

  return (
    <div className="space-y-20">
      {pages.length > 0 && (
        <div className="space-y-16">
          {pages.map(({ s, n }) => (
            <Reveal key={s.src}>
              <Zoom s={s} onOpen={onOpen} lift={false}>
                <BrowserFrame s={s} sizes="(min-width: 1320px) 1240px, 94vw" pan />
              </Zoom>
              <Caption n={n} s={s} onOpen={onOpen} hint="Lihat halaman penuh" />
            </Reveal>
          ))}
        </div>
      )}
      {webs.length > 0 && (
        <div className={`grid gap-x-8 gap-y-14 ${webs.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {webs.map(({ s, n }) => (
            <Reveal key={s.src}>
              <Zoom s={s} onOpen={onOpen}>
                <BrowserFrame s={s} sizes="(min-width: 1024px) 620px, 94vw" pan={false} aspect={s.width / s.height} />
              </Zoom>
              <Caption n={n} s={s} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      )}
      {lands.length > 0 && (
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {lands.map(({ s, n }, i) => (
            <Parallax key={s.src} speed={i % 2 === 0 ? 0 : 60}>
              <Reveal delay={(i % 2) * 0.08}>
                <Zoom s={s} onOpen={onOpen}>
                  <LandscapeFrame s={s} sizes="(min-width: 1024px) 600px, 94vw" />
                </Zoom>
                <Caption n={n} s={s} onOpen={onOpen} />
              </Reveal>
            </Parallax>
          ))}
        </div>
      )}
      {phones.length > 0 && (
        <div className="grid grid-cols-2 gap-x-5 gap-y-14 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
          {phones.map(({ s, n }, i) => (
            <Parallax key={s.src} speed={speeds[i % speeds.length]}>
              <Reveal delay={(i % 4) * 0.06}>
                <Zoom s={s} onOpen={onOpen}>
                  <PhoneFrame s={s} sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 45vw" />
                </Zoom>
                <Caption n={n} s={s} onOpen={onOpen} />
              </Reveal>
            </Parallax>
          ))}
        </div>
      )}
      {cards.length > 0 && (
        <div className="flex flex-wrap items-start justify-center gap-8">
          {cards.map(({ s, n }, i) => (
            <Reveal key={s.src} delay={i * 0.08} className="w-full max-w-[420px]">
              <Zoom s={s} onOpen={onOpen}>
                <ScreenFrame s={s} sizes="420px" />
              </Zoom>
              <Caption n={n} s={s} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Gallery({ project }: { project: Project }) {
  const [open, setOpen] = useState<Screen | null>(null);
  const numbered = project.screens.map((s, i) => ({ s, n: i + 1 }));
  const groups = Array.from(new Set(project.screens.map((s) => s.group)));

  return (
    <>
      <div className="space-y-28">
        {groups.map((g) => {
          const items = numbered.filter(({ s }) => s.group === g);
          return (
            <div key={g}>
              {groups.length > 1 && (
                <Reveal>
                  <div className="mb-12 flex items-baseline justify-between gap-4 border-t border-line pt-6">
                    <h3 className="text-[26px] font-extrabold tracking-[-0.03em] sm:text-[32px]">{g}</h3>
                    <span className="text-[14px] font-bold text-muted">{items.length} layar</span>
                  </div>
                </Reveal>
              )}
              <GroupGrid items={items} onOpen={setOpen} />
            </div>
          );
        })}
      </div>
      <Lightbox s={open} onClose={() => setOpen(null)} />
    </>
  );
}
