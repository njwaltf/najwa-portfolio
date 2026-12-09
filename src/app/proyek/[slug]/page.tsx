import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/data/projects";
import ProjectHero from "@/components/project/ProjectHero";
import Gallery from "@/components/project/Gallery";
import NextProject from "@/components/project/NextProject";
import MockupShowcase from "@/components/project/MockupShowcase";
import CaseStudy from "@/components/project/CaseStudy";
import { CASE_STUDIES } from "@/data/caseStudies";
import { Reveal, SplitText } from "@/components/Motion";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    openGraph: {
      title: p.title,
      description: p.description,
      images: [{ url: p.thumbnail.src, width: p.thumbnail.width, height: p.thumbnail.height }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const cs = CASE_STUDIES[project.slug];

  return (
    <main>
      <ProjectHero project={project} index={i} total={PROJECTS.length} />

      <MockupShowcase project={project} />

      {cs && <CaseStudy project={project} cs={cs} />}

      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Reveal>
                <p className="eyebrow">{project.screens.length} Layar</p>
              </Reveal>
              <h2 className="display mt-4 text-[clamp(40px,4.8vw,72px)]">
                <SplitText text="Semua Layar" accentLast />
              </h2>
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-[360px] text-[16px] leading-relaxed text-muted">Dikelompokkan per alur. Klik gambar untuk memperbesar.</p>
            </Reveal>
          </div>
          <Gallery project={project} />
        </div>
      </section>

      <NextProject next={next} prev={prev} />
    </main>
  );
}
