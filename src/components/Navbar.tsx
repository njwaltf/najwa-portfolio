"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { NAV, PROFILE } from "@/data/profile";
import { EASE } from "./Motion";

export function useAnchorNav() {
  const pathname = usePathname();
  const lenis = useLenis();
  return (e: React.MouseEvent, href: string, after?: () => void) => {
    const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
    if (pathname === "/" && hash) {
      e.preventDefault();
      after?.();
      const el = document.querySelector(hash) as HTMLElement | null;
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 });
      else el.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", hash);
    } else {
      after?.();
    }
  };
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const go = useAnchorNav();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 240 && !open);
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4"
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="container-x">
          <nav
            className={`flex items-center justify-between rounded-full border px-3 py-2 pl-5 transition-all duration-500 ${
              scrolled || open
                ? "border-ink/10 bg-paper/80 shadow-[0_10px_40px_-20px_rgba(21,23,28,0.35)] backdrop-blur-xl"
                : "border-ink/5 bg-paper/60 backdrop-blur-md"
            }`}
          >
            <Link href="/" className="flex items-center gap-2.5" onClick={(e) => go(e, "/#top", () => setOpen(false))}>
              <span className="size-2.5 rounded-full bg-accent" />
              <span className="text-[17px] font-extrabold tracking-[-0.02em] text-ink">{PROFILE.name}</span>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={(e) => go(e, n.href)}
                    className="rounded-full px-4 py-2 text-[14px] font-semibold text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.cv}
                target="_blank"
                rel="noopener"
                className="hidden rounded-full px-4 py-2.5 text-[14px] font-semibold text-ink-2 transition-colors hover:text-ink sm:inline-flex"
              >
                Unduh CV
              </a>
              <Link
                href="/#kontak"
                onClick={(e) => go(e, "/#kontak")}
                className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-paper transition-colors hover:bg-accent sm:inline-flex"
              >
                Hubungi Saya
              </Link>
              <button
                type="button"
                aria-label={open ? "Tutup menu" : "Buka menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="relative grid size-11 place-items-center rounded-full bg-ink text-paper lg:hidden"
              >
                <span className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
                <span className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink text-paper lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="container-x flex h-full flex-col justify-between pb-10 pt-28">
              <ul className="space-y-1">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: EASE }}
                  >
                    <Link
                      href={n.href}
                      onClick={(e) => go(e, n.href, () => setOpen(false))}
                      className="flex items-baseline gap-4 py-2 text-[44px] font-extrabold tracking-[-0.04em]"
                    >
                      <span className="text-[14px] font-bold text-accent">0{i + 1}</span>
                      {n.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="space-y-2 text-[15px] text-paper/70">
                <a href={`mailto:${PROFILE.email}`} className="block font-semibold text-paper">
                  {PROFILE.email}
                </a>
                <a href={PROFILE.cv} target="_blank" rel="noopener" className="block">
                  Unduh CV →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
