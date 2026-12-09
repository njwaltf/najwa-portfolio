import { VOLUNTEER } from "@/data/profile";
import { Parallax, Reveal, SplitText } from "./Motion";

export default function Volunteer() {
  return (
    <section id="volunteer" className="bg-ink pb-24 text-paper sm:pb-32">
      <div className="container-x border-t border-paper/12 pt-24 sm:pt-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-paper/55">Organisasi & Kepanitiaan</p>
            </Reveal>
            <h2 className="display mt-4 text-[clamp(44px,5.8vw,88px)]">
              <SplitText text="Volunteer" accentLast />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[380px] text-[17px] leading-relaxed text-paper/65">
                Memimpin divisi lomba, menjadi ketua pelaksana, dan berbagi materi di komunitas developer kampus.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {VOLUNTEER.map((v, i) => (
              <Parallax key={v.role} speed={i % 2 === 0 ? 0 : 40} className={i % 2 === 1 ? "sm:translate-y-12" : ""}>
                <Reveal delay={i * 0.06} className="h-full">
                  <article className="group flex h-full flex-col justify-between rounded-[26px] border border-paper/12 bg-paper/[0.04] p-7 transition-colors duration-500 hover:border-accent/60 hover:bg-paper/[0.07]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-paper/10 px-3 py-1.5 text-[13px] font-semibold text-paper/75">{v.period}</span>
                      <span className="grid size-9 place-items-center rounded-full bg-accent text-[13px] font-extrabold">0{i + 1}</span>
                    </div>
                    <div className="mt-10">
                      <p className="text-[15px] font-bold text-accent">{v.org}</p>
                      <h3 className="mt-2 text-[21px] font-extrabold leading-snug tracking-[-0.02em]">{v.role}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{v.desc}</p>
                    </div>
                  </article>
                </Reveal>
              </Parallax>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
