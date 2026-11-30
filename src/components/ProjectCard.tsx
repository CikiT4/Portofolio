import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  onCardClickCapture?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function ProjectCard({ project, onCardClickCapture }: ProjectCardProps) {
  const isPhotography = project.kind === "photography";
  const hasPortraitDiptych =
    isPhotography &&
    project.thumbnail.orientation === "portrait" &&
    project.secondaryThumbnail?.orientation === "portrait";

  return (
    <Link
      href={`/work/${project.slug}`}
      draggable={false}
      onClickCapture={onCardClickCapture}
      className="group flex h-full flex-col justify-between border border-[#E2E2DF] bg-[#F7F7F5] p-4 transition-colors duration-200 hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:p-5"
    >
      <div>
        <div className="mb-3.5 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E6E]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#171717]">{project.index}</span>
            <span aria-hidden="true" className="text-[#C9C9C4]">
              /
            </span>
            <span>
              {isPhotography ? `${project.images.length} Frames` : "Case Study"}
            </span>
          </div>
          {project.date ? (
            <span>{project.date}</span>
          ) : (
            <span>Archive</span>
          )}
        </div>

        {isPhotography ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#171717] bg-[#171717] p-2.5 sm:p-3">
            {hasPortraitDiptych && project.secondaryThumbnail ? (
              <div className="grid h-full w-full grid-cols-2 gap-2.5">
                <div className="relative h-full w-full overflow-hidden bg-[#262624]">
                  <Image
                    src={project.thumbnail.publicPath}
                    alt={project.thumbnail.alt}
                    width={project.thumbnail.width}
                    height={project.thumbnail.height}
                    draggable={false}
                    loading="lazy"
                    sizes="(max-width: 768px) 42vw, 22vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="relative h-full w-full overflow-hidden bg-[#262624]">
                  <Image
                    src={project.secondaryThumbnail.publicPath}
                    alt={project.secondaryThumbnail.alt}
                    width={project.secondaryThumbnail.width}
                    height={project.secondaryThumbnail.height}
                    draggable={false}
                    loading="lazy"
                    sizes="(max-width: 768px) 42vw, 22vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            ) : (
              <div className="relative h-full w-full overflow-hidden bg-[#262624]">
                <Image
                  src={project.thumbnail.publicPath}
                  alt={project.thumbnail.alt}
                  width={project.thumbnail.width}
                  height={project.thumbnail.height}
                  draggable={false}
                  loading="lazy"
                  sizes="(max-width: 768px) 84vw, 42vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E2E2DF] bg-[#EFEFED]">
            <Image
              src={project.thumbnail.publicPath}
              alt={project.thumbnail.alt}
              width={project.thumbnail.width}
              height={project.thumbnail.height}
              draggable={false}
              loading="lazy"
              sizes="(max-width: 768px) 84vw, 42vw"
              className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                project.thumbnail.aspectRatio >= 1.5
                  ? "object-cover object-top"
                  : "object-contain p-3"
              }`}
            />
          </div>
        )}

        <div className="mt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E6E]">
            {project.category}
          </p>
          <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#171717] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4A4A4A]">
            {project.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-5 border-t border-[#E2E2DF] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-[#DCDCD8] px-2 py-0.5 font-mono text-[11px] text-[#404040]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]">
          <span>{isPhotography ? "Explore Gallery" : "View Case Study"}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        </div>
      </div>
    </Link>
  );
}
