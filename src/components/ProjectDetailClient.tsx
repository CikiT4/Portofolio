"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { ProjectImageItem, ProjectItem } from "@/data/projects";
import { Lightbox } from "./Lightbox";

interface ProjectDetailClientProps {
  project: ProjectItem;
}

export function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openImageById = (id: string) => {
    const foundIndex = project.images.findIndex((item) => item.id === id);
    if (foundIndex !== -1) {
      setLightboxIndex(foundIndex);
    }
  };

  const renderScreenCard = (img: ProjectImageItem, priority = false) => {
    const isTallCapture = img.aspectRatio < 0.6;
    return (
      <figure
        key={img.id}
        className={isTallCapture ? "md:row-span-2" : undefined}
      >
        <button
          type="button"
          onClick={() => openImageById(img.id)}
          aria-label={`Enlarge ${img.caption}`}
          className="group flex w-full flex-col border border-[#E2E2DF] bg-[#EFEFED] p-2.5 text-left transition-colors hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:p-3"
        >
          <div
            className={`relative w-full overflow-hidden border border-[#E2E2DF] bg-[#F7F7F5] ${
              isTallCapture ? "max-h-[720px] flex items-center justify-center" : ""
            }`}
            style={
              isTallCapture
                ? undefined
                : { aspectRatio: `${img.width} / ${img.height}` }
            }
          >
            <Image
              src={img.publicPath}
              alt={img.alt}
              width={img.width}
              height={img.height}
              priority={priority}
              loading={priority ? "eager" : "lazy"}
              sizes="(max-width: 768px) 92vw, 46vw"
              className={
                isTallCapture
                  ? "max-h-[700px] w-auto object-contain"
                  : "h-full w-full object-contain"
              }
            />
            <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-9 w-9 items-center justify-center border border-[#D4D4D0] bg-[#F7F7F5]/90 text-[#171717] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>

          <figcaption className="mt-2.5 flex w-full items-center justify-between gap-2 px-0.5">
            <span className="text-xs font-medium text-[#171717] sm:text-sm">
              {img.caption}
            </span>
            <span className="font-mono text-[11px] text-[#6E6E6E]">
              {img.width}&times;{img.height}
            </span>
          </figcaption>
        </button>
      </figure>
    );
  };

  return (
    <>
      {/* Large Cover Visual */}
      <div className="mt-10">
        {project.showcaseVideo ? (
          <figure className="border border-[#E2E2DF] bg-[#EFEFED] p-3 sm:p-4">
            <div className="relative mx-auto flex w-full items-center justify-center overflow-hidden border border-[#E2E2DF] bg-[#171717]">
              <video
                controls
                playsInline
                preload="metadata"
                poster={project.showcaseVideo.poster}
                aria-label={project.showcaseVideo.caption}
                className="block max-h-[75vh] w-full object-contain"
              >
                <source src={project.showcaseVideo.src} type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E6E]">
              <span>{project.showcaseVideo.caption}</span>
              <span>{project.showcaseVideo.label ?? "Video Showcase"}</span>
            </figcaption>
          </figure>
        ) : (
          <button
            type="button"
            onClick={() => openImageById(project.coverImage.id)}
            aria-label={`Inspect cover screen: ${project.coverImage.caption}`}
            className="group block w-full border border-[#E2E2DF] bg-[#EFEFED] p-3 text-left transition-colors hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:p-4"
          >
            <div
              className="relative mx-auto w-full overflow-hidden border border-[#E2E2DF] bg-[#F7F7F5]"
              style={{
                aspectRatio: `${project.coverImage.width} / ${project.coverImage.height}`,
                maxHeight: "75vh",
              }}
            >
              <Image
                src={project.coverImage.publicPath}
                alt={project.coverImage.alt}
                width={project.coverImage.width}
                height={project.coverImage.height}
                priority
                sizes="(max-width: 1360px) 94vw, 1280px"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E6E]">
              <span>{project.coverImage.caption}</span>
              <span>Click to inspect full resolution</span>
            </div>
          </button>
        )}
      </div>

      {/* Case Study Structured Summary */}
      <div className="mt-14 grid gap-10 border-t border-[#E2E2DF] pt-12 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              Project Overview
            </p>
            <p className="mt-3 text-base leading-[1.75] text-[#262626] sm:text-lg">
              {project.overview}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              Project Purpose
            </p>
            <p className="mt-3 text-base leading-[1.75] text-[#404040]">
              {project.purpose}
            </p>
          </div>

          {project.opportunity && (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
                Problem &amp; Opportunity Addressed
              </p>
              <p className="mt-3 text-base leading-[1.75] text-[#404040]">
                {project.opportunity}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-8 border-t border-[#E2E2DF] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              Implementation Summary
            </p>
            <p className="mt-3 text-sm leading-[1.75] text-[#404040] sm:text-base">
              {project.implementationSummary}
            </p>
          </div>

          <div className="border-t border-[#E2E2DF] pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              Technologies Used
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#D4D4D0] bg-[#EFEFED]/70 px-3 py-1 font-mono text-xs text-[#171717]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E2E2DF] pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              Visual Documentation
            </p>
            <p className="mt-2 font-mono text-sm text-[#171717]">
              {project.images.length}{" "}
              {project.images.length === 1 ? "Screen" : "Screenshots & Visuals"}
              {project.showcaseVideo ? " · 1 Video Showcase" : ""}
            </p>
          </div>
        </div>
      </div>

      {/* Screenshots & Interface Galleries */}
      {project.interfaceGroups && project.interfaceGroups.length > 0 ? (
        <div className="mt-16 border-t border-[#E2E2DF] pt-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
                Interface Architecture
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#171717] sm:text-3xl">
                Three Role-Based Interfaces
              </h2>
            </div>

            <nav
              aria-label="Interface section shortcuts"
              className="flex flex-wrap gap-2"
            >
              {project.interfaceGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#interface-${group.id}`}
                  className="inline-flex min-h-[40px] items-center border border-[#D4D4D0] px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#EFEFED]"
                >
                  {group.title} ({group.images.length})
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-12 space-y-16">
            {project.interfaceGroups.map((group, groupIdx) => (
              <section
                key={group.id}
                id={`interface-${group.id}`}
                className="scroll-mt-24 border-t border-[#E2E2DF] pt-10"
              >
                <div className="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-5">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
                      Interface 0{groupIdx + 1} &middot; {group.images.length} Screens
                    </span>
                    <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#171717]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#525252] lg:col-span-7">
                    {group.description}
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {group.images.map((img) => renderScreenCard(img))}
                </div>
              </section>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-16 border-t border-[#E2E2DF] pt-12">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#171717] sm:text-3xl">
              Project Visuals &amp; Screens
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#858585]">
              Click any visual to open full view
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {project.images.map((img) => renderScreenCard(img))}
          </div>
        </div>
      )}

      <Lightbox
        images={project.images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
