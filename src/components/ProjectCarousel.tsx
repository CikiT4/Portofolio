"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  // Track pointer drag state for mouse interaction without interfering with touch scroll
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    movedDistance: 0,
  });

  const updateScrollMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollPrev(track.scrollLeft > 12);
    setCanScrollNext(track.scrollLeft < maxScroll - 12);

    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    const ratioIndex = Math.round(
      (track.scrollLeft / maxScroll) * (children.length - 1)
    );
    setActiveIndex(Math.max(0, Math.min(children.length - 1, ratioIndex)));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollMetrics();

    track.addEventListener("scroll", updateScrollMetrics, { passive: true });
    window.addEventListener("resize", updateScrollMetrics);
    return () => {
      track.removeEventListener("scroll", updateScrollMetrics);
      window.removeEventListener("resize", updateScrollMetrics);
    };
  }, [updateScrollMetrics]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, index));
    const target = track.children[clamped] as HTMLElement | undefined;
    if (!target) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    track.scrollTo({
      left: Math.min(target.offsetLeft, maxScroll),
      behavior: "smooth",
    });
  };

  const handlePrev = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    const currentLeft = track.scrollLeft;
    const prevCard = [...children]
      .reverse()
      .find((child) => child.offsetLeft < currentLeft - 24);
    track.scrollTo({
      left: prevCard ? prevCard.offsetLeft : 0,
      behavior: "smooth",
    });
  };

  const handleNext = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    const currentLeft = track.scrollLeft;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const nextCard = children.find((child) => child.offsetLeft > currentLeft + 24);
    track.scrollTo({
      left: nextCard ? Math.min(nextCard.offsetLeft, maxScroll) : maxScroll,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      movedDistance: 0,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const delta = e.clientX - dragState.current.startX;
    dragState.current.movedDistance = Math.max(
      dragState.current.movedDistance,
      Math.abs(delta)
    );
    track.scrollLeft = dragState.current.startScrollLeft - delta;
  };

  const endMouseDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
    // Reset movedDistance after current click event tick finishes
    window.setTimeout(() => {
      dragState.current.movedDistance = 0;
    }, 50);
  };

  const handleCardClickCapture = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragState.current.movedDistance > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const currentCounter = String(activeIndex + 1).padStart(2, "0");
  const totalCounter = String(PROJECTS.length).padStart(2, "0");

  return (
    <section
      id="work"
      className="border-t border-[#E2E2DF] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              04 / SELECTED WORKS
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-[2.75rem]">
              Selected Works
            </h2>
            <p className="mt-2.5 text-base text-[#525252]">
              A selection of projects I&apos;ve worked on.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#666666]">
              <button
                type="button"
                onClick={() => scrollToIndex(0)}
                className={`px-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#171717] ${
                  activeIndex < 4
                    ? "bg-[#171717] text-[#F7F7F5]"
                    : "border border-[#E2E2DF] text-[#525252] hover:border-[#171717]"
                }`}
              >
                Tech 01–04
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(4)}
                className={`px-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#171717] ${
                  activeIndex >= 4
                    ? "bg-[#171717] text-[#F7F7F5]"
                    : "border border-[#E2E2DF] text-[#525252] hover:border-[#171717]"
                }`}
              >
                Photo 05–08
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span
                aria-live="polite"
                className="mr-2 font-mono text-xs tracking-[0.14em] text-[#171717]"
              >
                {currentCounter}{" "}
                <span className="text-[#858585]">/ {totalCounter}</span>
              </span>

              <button
                type="button"
                onClick={handlePrev}
                disabled={!canScrollPrev}
                aria-label="Previous project"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#D4D4D0] bg-[#F7F7F5] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#EFEFED] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canScrollNext}
                aria-label="Next project"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#D4D4D0] bg-[#F7F7F5] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#EFEFED] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel viewport aligned to editorial container on left while allowing peek on right */}
      <div className="mx-auto mt-10 max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected works project carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endMouseDrag}
          onMouseLeave={endMouseDrag}
          className={`no-scrollbar flex gap-5 overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] sm:gap-6 ${
            isDragging
              ? "cursor-grabbing select-none snap-none"
              : "cursor-grab snap-x snap-mandatory md:snap-none"
          }`}
        >
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="w-[84vw] shrink-0 snap-start sm:w-[66vw] md:w-[48vw] lg:w-[43vw] xl:w-[39vw] max-w-[540px]"
            >
              <ProjectCard
                project={project}
                onCardClickCapture={handleCardClickCapture}
              />
            </div>
          ))}
        </div>

        {/* Position indicators and subtle interaction cue */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-1 items-center gap-1.5"
            role="tablist"
            aria-label="Project slide indicators"
          >
            {PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to project ${project.index}: ${project.title}`}
                  onClick={() => scrollToIndex(idx)}
                  className="group flex h-6 flex-1 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <span
                    className={`block h-[2px] w-full transition-colors duration-200 ${
                      active
                        ? "bg-[#171717]"
                        : "bg-[#DCDCD8] group-hover:bg-[#858585]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
            Drag, swipe, or use controls to browse
          </p>
        </div>
      </div>
    </section>
  );
}
