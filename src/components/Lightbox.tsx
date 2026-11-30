"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImageItem } from "@/data/projects";

interface LightboxProps {
  images: ProjectImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images.length, onClose, onNavigate]);

  if (activeIndex === null || !images[activeIndex]) {
    return null;
  }

  const current = images[activeIndex];
  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    images.length
  ).padStart(2, "0")}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.caption} (${counterLabel})`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171717]/95 p-4 text-[#F7F7F5] sm:p-6 lg:p-8"
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#D4D4D0]">
          <span>{counterLabel}</span>
          {current.subGroup && (
            <>
              <span aria-hidden="true" className="text-[#6E6E6E]">
                /
              </span>
              <span>{current.subGroup} Interface</span>
            </>
          )}
          <span aria-hidden="true" className="text-[#6E6E6E]">
            /
          </span>
          <span className="truncate max-w-[45vw] text-[#F7F7F5]">
            {current.caption}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 items-center justify-center border border-[#404040] bg-[#171717] text-[#F7F7F5] transition-colors hover:border-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div
        className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() =>
            onNavigate((activeIndex - 1 + images.length) % images.length)
          }
          aria-label="Previous image"
          className="mr-2 hidden h-12 w-12 shrink-0 items-center justify-center border border-[#404040] bg-[#171717]/80 text-[#F7F7F5] transition-colors hover:border-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-[#F7F7F5] sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <div className="relative flex h-full max-h-[78vh] w-full items-center justify-center overflow-hidden">
          <Image
            src={current.publicPath}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="95vw"
            className="max-h-[78vh] w-auto max-w-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate((activeIndex + 1) % images.length)}
          aria-label="Next image"
          className="ml-2 hidden h-12 w-12 shrink-0 items-center justify-center border border-[#404040] bg-[#171717]/80 text-[#F7F7F5] transition-colors hover:border-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-[#F7F7F5] sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-t border-[#2E2E2C] pt-3"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3]">
          {current.width} &times; {current.height} px
        </p>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + images.length) % images.length)
            }
            aria-label="Previous image"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#404040] text-[#F7F7F5]"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % images.length)}
            aria-label="Next image"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#404040] text-[#F7F7F5]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <p className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3] sm:block">
          Use arrow keys to navigate &middot; Esc to close
        </p>
      </div>
    </div>
  );
}
