"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand, FileText, X, ZoomIn, ZoomOut } from "lucide-react";
import { CERTIFICATIONS, type CertificationEntry } from "@/data/experiences";

export function CertificationList() {
  const [activeCert, setActiveCert] = useState<CertificationEntry | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusElRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (activeCert) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setActiveCert(null);
          setIsZoomed(false);
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusElRef.current?.focus();
    }
  }, [activeCert]);

  const openCertificate = (
    item: CertificationEntry,
    triggerEl: HTMLButtonElement
  ) => {
    returnFocusElRef.current = triggerEl;
    setIsZoomed(false);
    setActiveCert(item);
  };

  const closeModal = () => {
    setActiveCert(null);
    setIsZoomed(false);
  };

  const previewImg = activeCert?.certificateImage;

  return (
    <>
      <div className="mt-8 space-y-5">
        {CERTIFICATIONS.map((item) => (
          <article
            key={item.id}
            className="border border-[#E2E2DF] bg-[#EFEFED]/50 p-6 sm:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6E6E6E]">
              {item.period}
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#171717]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#404040] sm:text-base">
              {item.credential}
            </p>

            {(item.certificateImage || item.externalUrl) && (
              <div className="mt-5 border-t border-[#E2E2DF] pt-4">
                {item.certificateImage && (
                  <button
                    type="button"
                    onClick={(e) => openCertificate(item, e.currentTarget)}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#171717] bg-[#F7F7F5] px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{item.actionLabel ?? "View Certificate"}</span>
                  </button>
                )}

                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#171717] bg-[#F7F7F5] px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{item.actionLabel ?? "View Paper"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {activeCert && previewImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-preview-title"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171717]/95 p-4 text-[#F7F7F5] sm:p-6 lg:p-8"
          onClick={closeModal}
        >
          <div
            className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p
                id="certificate-preview-title"
                className="truncate text-sm font-semibold tracking-[-0.01em] text-[#F7F7F5] sm:text-base"
              >
                {activeCert.title}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                {activeCert.period}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-pressed={isZoomed}
                onClick={() => setIsZoomed((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#404040] bg-[#171717] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F7F7F5] transition-colors hover:border-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" strokeWidth={1.75} />
                    <span className="hidden sm:inline">Fit to Screen</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
                    <span className="hidden sm:inline">Zoom In</span>
                  </>
                )}
              </button>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close certificate preview"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#404040] bg-[#171717] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F7F7F5] transition-colors hover:border-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div
            className="mx-auto my-4 flex max-h-[78vh] w-full max-w-[1200px] flex-1 items-start justify-center overflow-auto p-2 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomed((prev) => !prev)}
              aria-label={
                isZoomed
                  ? "Zoom out certificate to fit screen"
                  : "Zoom in on certificate"
              }
              className={`border border-[#2E2E2C] bg-[#1E1E1D] p-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7F7F5] ${
                isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            >
              <Image
                src={previewImg.publicPath}
                alt={previewImg.alt}
                width={previewImg.width}
                height={previewImg.height}
                sizes={isZoomed ? "920px" : "(max-width: 768px) 92vw, 768px"}
                className={
                  isZoomed
                    ? "h-auto w-[920px] max-w-none"
                    : "max-h-[74vh] w-auto max-w-full object-contain"
                }
              />
            </button>
          </div>

          <div
            className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 border-t border-[#2E2E2C] pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3]"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {previewImg.width} &times; {previewImg.height} px
            </span>
            <span>
              Click image or use Zoom to inspect details &middot; Esc to close
            </span>
          </div>
        </div>
      )}
    </>
  );
}
