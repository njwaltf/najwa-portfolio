"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import type { Project, Screen } from "@/data/projects";
import type { CaseStudy as CS } from "@/data/caseStudies";
import { Reveal, SplitText } from "../Motion";
import { ScreenFrame } from "./Frames";

function Block({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} data-cs className="scroll-mt-28">
      <Reveal>
        <div className="flex items-baseline gap-4 border-t border-line pt-6">
          <span className="text-[14px] font-extrabold tabular-nums text-accent">{n}</span>
          <h3 className="text-[28px] font-extrabold tracking-[-0.03em] sm:text-[34px]">{title}</h3>
        </div>
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-ink/30" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function frameWidth(s: Screen) {
  if (s.kind === "mobile" || s.kind === "mobilepage") return "w-[200px] sm:w-[220px]";
  if (s.kind === "landscape") return "w-full max-w-[420px]";
  if (s.kind === "card") return "w-full max-w-[300px]";
  return "w-full max-w-[460px]";
}

export default function CaseStudy({ project, cs }: { project: Project; cs: CS }) {
  const lenis = useLenis();
  const { theme } = project;
  const darkBg = theme.ink.toUpperCase() === "#FFFFFF";
  const tone = darkBg ? theme.bg : theme.accent.toUpperCase() === "#FFFFFF" || theme.accent === theme.ink ? "#E8553D" : theme.accent;
  const hasVisual = Boolean(project.moodboard || cs.palette);
  const groups = Array.from(new Set(project.screens.map((s) => s.group)));
  const byCaption = (c: string) => project.screens.find((s) => s.caption === c);

  const nav = [
    { id: "cs-masalah", label: "Masalah" },
    { id: "cs-tujuan", label: "Tujuan Desain" },
    { id: "cs-pengguna", label: "Pengguna" },
    { id: "cs-alur", label: "Alur Pengguna" },
    { id: "cs-keputusan", label: "Keputusan Desain" },
    ...(hasVisual ? [{ id: "cs-visual", label: "Moodboard & Visual" }] : []),
    { id: "cs-solusi", label: "Solusi Utama" },
    { id: "cs-hasil", label: "Hasil" },
  ];
  const num = (id: string) => String(nav.findIndex((x) => x.id === id) + 1).padStart(2, "0");

  const [active, setActive] = useState(nav[0].id);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-cs]"));
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -100, duration: 1.2 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { value: String(project.screens.length), label: "Layar desain" },
    { value: String(groups.length), label: groups.length > 1 ? "Alur / peran" : "Alur utama" },
    { value: String(cs.users.length), label: "Kelompok pengguna" },
    { value: String(cs.decisions.length), label: "Keputusan desain" },
  ];

  return (
    <section id="case-study" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">UX Case Study</p>
            </Reveal>
            <h2 className="display mt-4 text-[clamp(44px,6vw,96px)]">
              <SplitText text="Dari masalah ke solusi" accentLast />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">Platform</dt>
                <dd className="mt-1.5 text-[16px] font-bold">{project.platform === "web" ? "Website" : "Aplikasi Mobile"}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">Kategori</dt>
                <dd className="mt-1.5 text-[16px] font-bold">{project.type}</dd>
              </div>
              {project.role && (
                <div>
                  <dt className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">Peran</dt>
                  <dd className="mt-1.5 text-[16px] font-bold">{project.role}</dd>
                </div>
              )}
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">Cakupan</dt>
                <dd className="mt-1.5 text-[16px] font-bold">
                  {project.screens.length} layar · {groups.length} {groups.length > 1 ? "alur" : "alur utama"}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <nav aria-label="Isi case study" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-28 space-y-1">
              {nav.map((x, i) => (
                <li key={x.id}>
                  <a
                    href={`#${x.id}`}
                    onClick={(e) => go(e, x.id)}
                    className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-[15px] font-bold transition-colors ${
                      active === x.id ? "bg-ink text-paper" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span className={`text-[12px] tabular-nums ${active === x.id ? "text-accent" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                    {x.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-24 lg:col-span-9">
            <Block id="cs-masalah" n={num("cs-masalah")} title="Masalah">
              <Reveal>
                <p className="max-w-[820px] text-[22px] font-semibold leading-[1.5] tracking-[-0.01em] text-ink sm:text-[26px]">{cs.problem}</p>
              </Reveal>
              {project.context && (
                <Reveal delay={0.08}>
                  <div className="mt-8 rounded-[24px] bg-paper-2 p-6 sm:p-8">
                    <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">Konteks Proyek</p>
                    <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{project.context}</p>
                    {project.tools && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tools.map((t) => (
                          <li key={t} className="chip bg-paper">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              )}
            </Block>

            <Block id="cs-tujuan" n={num("cs-tujuan")} title="Tujuan Desain">
              <ol className="grid gap-4 sm:grid-cols-3">
                {cs.goals.map((g, i) => (
                  <Reveal as="li" key={g} delay={i * 0.06} className="flex flex-col justify-between rounded-[24px] bg-paper-2 p-6">
                    <span className="grid size-10 place-items-center rounded-full text-[14px] font-extrabold text-white" style={{ backgroundColor: tone }}>
                      {i + 1}
                    </span>
                    <p className="mt-10 text-[17px] font-bold leading-snug">{g}</p>
                  </Reveal>
                ))}
              </ol>
            </Block>

            <Block id="cs-pengguna" n={num("cs-pengguna")} title="Pengguna & Kebutuhan">
              <ul className={`grid gap-4 ${cs.users.length > 2 ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2"}`}>
                {cs.users.map((u, i) => (
                  <Reveal as="li" key={u.name} delay={i * 0.06} className="rounded-[24px] border border-line bg-white/60 p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-full bg-ink text-[15px] font-extrabold text-paper">
                        {u.name
                          .split(/[\s/]+/)
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((w) => w[0].toUpperCase())
                          .join("")}
                      </span>
                      <h4 className="text-[18px] font-extrabold leading-tight tracking-[-0.01em]">{u.name}</h4>
                    </div>
                    <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{u.need}</p>
                  </Reveal>
                ))}
              </ul>
            </Block>

            <Block id="cs-alur" n={num("cs-alur")} title="Alur Pengguna">
              <div className="space-y-8">
                {cs.flows.map((f) => (
                  <Reveal key={f.name}>
                    {cs.flows.length > 1 && <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.16em] text-muted">{f.name}</p>}
                    <ol className="flex flex-wrap items-center gap-2">
                      {f.steps.map((st, i) => (
                        <li key={st} className="flex items-center gap-2">
                          <span className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[15px] font-bold shadow-[0_10px_30px_-18px_rgba(21,23,28,0.45)] ring-1 ring-ink/8">
                            <span className="text-[12px] font-extrabold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                            {st}
                          </span>
                          {i < f.steps.length - 1 && <Arrow />}
                        </li>
                      ))}
                    </ol>
                  </Reveal>
                ))}
              </div>
            </Block>

            <Block id="cs-keputusan" n={num("cs-keputusan")} title="Keputusan Desain">
              <div className="space-y-6">
                {cs.decisions.map((d, i) => {
                  const s = byCaption(d.screen);
                  return (
                    <Reveal key={d.title}>
                      <article className={`grid items-center gap-6 overflow-hidden rounded-[28px] bg-paper-2 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                        <div className="p-7 sm:p-10">
                          <p className="text-[13px] font-extrabold tabular-nums text-accent">Keputusan {i + 1}</p>
                          <h4 className="mt-3 text-[24px] font-extrabold leading-tight tracking-[-0.025em]">{d.title}</h4>
                          <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{d.desc}</p>
                          {s && <p className="mt-5 text-[14px] font-semibold text-muted">Layar: {s.caption}</p>}
                        </div>
                        {s && (
                          <div className="relative flex h-full min-h-[280px] items-center justify-center overflow-hidden px-6 py-10" style={{ backgroundColor: theme.bg }}>
                            <ScreenFrame s={s} sizes="460px" pan={false} className={frameWidth(s)} />
                          </div>
                        )}
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </Block>

            {hasVisual && (
              <Block id="cs-visual" n={num("cs-visual")} title="Moodboard & Visual">
                {project.moodboard && (
                  <Reveal>
                    <div className="overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/10">
                      <Image
                        src={project.moodboard.src}
                        alt={`Moodboard ${project.title}`}
                        width={project.moodboard.width}
                        height={project.moodboard.height}
                        sizes="(min-width: 1024px) 900px, 94vw"
                        className="h-auto w-full"
                      />
                    </div>
                  </Reveal>
                )}
                {cs.palette && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {cs.palette.map((c) => (
                      <Reveal key={c.hex} className="flex items-center gap-5 rounded-[24px] border border-line p-4">
                        <span className="size-20 shrink-0 rounded-[18px]" style={{ backgroundColor: c.hex }} />
                        <div>
                          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-muted">{c.role}</p>
                          <p className="mt-1 text-[20px] font-extrabold">{c.name}</p>
                          <p className="text-[15px] font-semibold tabular-nums text-ink-2">{c.hex}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                )}
                {cs.keywords && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {cs.keywords.map((k) => (
                      <li key={k} className="chip">
                        #{k}
                      </li>
                    ))}
                  </ul>
                )}
              </Block>
            )}

            <Block id="cs-solusi" n={num("cs-solusi")} title="Solusi Utama">
              <div className="grid gap-4 sm:grid-cols-3">
                {project.features.map((f, k) => (
                  <Reveal key={f} delay={k * 0.06}>
                    <div className="group flex h-full flex-col justify-between rounded-[24px] bg-ink p-7 text-paper">
                      <span className="text-[13px] font-extrabold tabular-nums text-accent">0{k + 1}</span>
                      <h4 className="mt-12 text-[22px] font-extrabold leading-tight tracking-[-0.02em]">{f}</h4>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Block>

            <Block id="cs-hasil" n={num("cs-hasil")} title="Hasil">
              <Reveal>
                <p className="max-w-[820px] text-[20px] leading-[1.6] text-ink-2 sm:text-[22px]">{cs.outcome}</p>
              </Reveal>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="mt-2 text-[14px] font-semibold text-muted">{s.label}</dt>
                    <dd className="text-[44px] font-extrabold leading-none tracking-[-0.04em]">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          </div>
        </div>
      </div>
    </section>
  );
}
