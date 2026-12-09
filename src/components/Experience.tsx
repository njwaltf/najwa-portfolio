import Link from "next/link";
import { EDUCATION, EXPERIENCE } from "@/data/profile";
import { Reveal, SplitText } from "./Motion";

export default function Experience() {
  return (
    <section id="pengalaman" className="py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Perjalanan Karier</p>
            </Reveal>
            <h2 className="display mt-4 text-[clamp(44px,4.6vw,68px)]">
              <SplitText text="Pengalaman" accentLast />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[360px] text-[17px] leading-relaxed text-ink-2">
                Dari web developer ke UI/UX designer: magang, riset, dan proyek klien yang membentuk cara saya bekerja.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {EXPERIENCE.map((e, i) => (
            <Reveal as="li" key={e.role + e.org} delay={i * 0.04}>
              <div className="group grid gap-4 border-t border-line py-9 transition-colors sm:grid-cols-[200px_1fr] sm:gap-8">
                <div>
                  <p className="text-[15px] font-bold text-ink">{e.period}</p>
                  <p className="mt-1 text-[14px] text-muted">{e.place}</p>
                </div>
                <div>
                  <h3 className="text-[24px] font-extrabold leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-accent sm:text-[28px]">
                    {e.role}
                  </h3>
                  <p className="mt-2 text-[16px] font-semibold text-accent">{e.org}</p>
                  <ul className="mt-5 space-y-3">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[16px] leading-relaxed text-ink-2">
                        <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-ink/30" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {e.links && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {e.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[14px] font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                        >
                          {l.label} <span aria-hidden>→</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <div id="pendidikan" className="container-x mt-24 scroll-mt-24 sm:mt-32">
        <div className="flex items-end justify-between gap-6">
          <h2 className="display text-[clamp(40px,4.8vw,72px)]">
            <SplitText text="Pendidikan" accentLast />
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {EDUCATION.map((ed, i) => (
            <Reveal key={ed.school} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-[28px] bg-ink p-8 text-paper sm:p-10">
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 size-52 rounded-full bg-accent/90 transition-transform duration-700 group-hover:scale-125"
                />
                <div className="relative">
                  <p className="text-[14px] font-bold text-paper/60">{ed.period}</p>
                  <h3 className="mt-8 max-w-[80%] text-[28px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[34px]">{ed.school}</h3>
                  <p className="mt-3 text-[17px] font-semibold text-paper/85">{ed.degree}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    <span className="rounded-full bg-paper px-4 py-2 text-[14px] font-bold text-ink">{ed.score}</span>
                    <span className="rounded-full border border-paper/20 px-4 py-2 text-[14px] font-semibold text-paper/80">{ed.note}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
