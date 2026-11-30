import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhotographyGallery } from "@/components/PhotographyGallery";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import { SITE_PROFILE } from "@/data/profile";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: `Project Not Found — ${SITE_PROFILE.fullName}`,
    };
  }
  return {
    title: `${project.title} — ${SITE_PROFILE.displayName}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const isPhotography = project.kind === "photography";

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-24 pb-20 sm:pt-28 lg:pt-32 lg:pb-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Back to Work Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E2DF] pb-5">
            <Link
              href="/#work"
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#525252] transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>Back to Work</span>
            </Link>

            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#6E6E6E]">
              <span>Project {project.index}</span>
              <span aria-hidden="true" className="text-[#C9C9C4]">
                /
              </span>
              <span>{isPhotography ? "Photography" : "Case Study"}</span>
              {project.date && (
                <>
                  <span aria-hidden="true" className="text-[#C9C9C4]">
                    /
                  </span>
                  <span>{project.date}</span>
                </>
              )}
            </div>
          </div>

          {/* Masthead */}
          <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
                {project.category}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-[#171717] sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#404040] sm:text-lg">
                {project.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#DCDCD8] bg-[#EFEFED]/70 px-2.5 py-1 font-mono text-xs text-[#171717]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </header>

          {/* Distinct Presentation: Technical Case Study vs Editorial Photography Collection */}
          {isPhotography ? (
            <>
              <div className="mt-10 grid gap-8 border-t border-[#E2E2DF] pt-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
                    Collection Note
                  </p>
                  <p className="mt-3 text-base leading-[1.75] text-[#262626] sm:text-lg">
                    {project.overview}
                  </p>
                </div>
                <div className="lg:col-span-5 lg:border-l lg:border-[#E2E2DF] lg:pl-10">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
                    Approach &amp; Post-Processing
                  </p>
                  <p className="mt-3 text-sm leading-[1.75] text-[#404040] sm:text-base">
                    {project.implementationSummary}
                  </p>
                </div>
              </div>
              <PhotographyGallery project={project} />
            </>
          ) : (
            <ProjectDetailClient project={project} />
          )}

          {/* Previous / Next Project Navigation */}
          <nav
            aria-label="Adjacent project navigation"
            className="mt-20 border-t border-[#E2E2DF] pt-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Link
                href={`/work/${prev.slug}`}
                className="group flex flex-col justify-between border border-[#E2E2DF] bg-[#F7F7F5] p-6 transition-colors hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#858585]">
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                    strokeWidth={1.75}
                  />
                  <span>Previous Project</span>
                </span>
                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                    {prev.index} &middot; {prev.category}
                  </p>
                  <p className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#171717]">
                    {prev.title}
                  </p>
                </div>
              </Link>

              <Link
                href={`/work/${next.slug}`}
                className="group flex flex-col justify-between border border-[#E2E2DF] bg-[#F7F7F5] p-6 text-left transition-colors hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#858585]">
                  <span>Next Project</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </span>
                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                    {next.index} &middot; {next.category}
                  </p>
                  <p className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#171717]">
                    {next.title}
                  </p>
                </div>
              </Link>
            </div>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
