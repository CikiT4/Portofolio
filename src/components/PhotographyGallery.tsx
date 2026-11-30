"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { ProjectImageItem, ProjectItem } from "@/data/projects";
import { Lightbox } from "./Lightbox";

interface PhotographyGalleryProps {
  project: ProjectItem;
}

interface IndexedPhoto {
  img: ProjectImageItem;
  index: number;
}

type EditorialBand =
  | {
      type: "spread";
      landscape: IndexedPhoto;
      portrait: IndexedPhoto;
      direction: "landscape-left" | "landscape-right";
    }
  | {
      type: "trio";
      items: [IndexedPhoto, IndexedPhoto, IndexedPhoto];
      staggerSlot: 0 | 1 | 2;
    }
  | {
      type: "diptych";
      items: [IndexedPhoto, IndexedPhoto];
      folioSide: "left" | "right";
    }
  | {
      type: "landscape-pair";
      items: [IndexedPhoto, IndexedPhoto];
    }
  | {
      type: "feature";
      item: IndexedPhoto;
    };

function partitionPortraitRun(count: number): Array<1 | 2 | 3> {
  if (count <= 0) return [];
  if (count === 1) return [1];
  if (count === 2) return [2];
  if (count === 3) return [3];
  if (count === 4) return [2, 2];
  if (count === 5) return [2, 3];
  if (count === 6) return [3, 3];

  const chunks: Array<1 | 2 | 3> = [];
  const pattern: Array<2 | 3> = [2, 3, 3];
  let remaining = count;
  let step = 0;

  while (remaining > 0) {
    if (remaining === 4) {
      chunks.push(2, 2);
      break;
    }
    if (remaining === 5) {
      chunks.push(2, 3);
      break;
    }
    if (remaining === 3) {
      chunks.push(3);
      break;
    }
    if (remaining === 2) {
      chunks.push(2);
      break;
    }
    if (remaining === 1) {
      chunks.push(1);
      break;
    }

    const nextChunk = pattern[step % pattern.length];
    chunks.push(nextChunk);
    remaining -= nextChunk;
    step += 1;
  }

  return chunks;
}

function buildEditorialBands(images: ProjectImageItem[]): EditorialBand[] {
  const indexed: IndexedPhoto[] = images.map((img, index) => ({ img, index }));
  const bands: EditorialBand[] = [];
  const trioStaggerOrder: Array<0 | 1 | 2> = [1, 2, 0];

  let spreadDirection: "landscape-left" | "landscape-right" = "landscape-left";
  let folioSide: "left" | "right" = "right";
  let trioCount = 0;

  let i = 0;
  const n = indexed.length;

  while (i < n) {
    const current = indexed[i];

    if (current.img.orientation === "landscape") {
      const next = indexed[i + 1];
      if (next && next.img.orientation === "portrait") {
        bands.push({
          type: "spread",
          landscape: current,
          portrait: next,
          direction: spreadDirection,
        });
        spreadDirection =
          spreadDirection === "landscape-left"
            ? "landscape-right"
            : "landscape-left";
        i += 2;
      } else if (next && next.img.orientation === "landscape") {
        bands.push({
          type: "landscape-pair",
          items: [current, next],
        });
        i += 2;
      } else {
        bands.push({
          type: "feature",
          item: current,
        });
        i += 1;
      }
      continue;
    }

    // Portrait (or non-landscape) run
    let runEnd = i;
    while (runEnd < n && indexed[runEnd].img.orientation !== "landscape") {
      runEnd += 1;
    }

    const runLen = runEnd - i;
    const reserveForFollowingLandscape =
      runEnd < n &&
      indexed[runEnd].img.orientation === "landscape" &&
      (runEnd + 1 >= n || indexed[runEnd + 1].img.orientation !== "portrait") &&
      (runLen === 1 || runLen >= 3);

    const portraitEmitCount = reserveForFollowingLandscape ? runLen - 1 : runLen;
    const chunks = partitionPortraitRun(portraitEmitCount);

    let cursor = i;
    for (const chunkSize of chunks) {
      if (chunkSize === 3) {
        bands.push({
          type: "trio",
          items: [indexed[cursor], indexed[cursor + 1], indexed[cursor + 2]],
          staggerSlot: trioStaggerOrder[trioCount % trioStaggerOrder.length],
        });
        trioCount += 1;
      } else if (chunkSize === 2) {
        bands.push({
          type: "diptych",
          items: [indexed[cursor], indexed[cursor + 1]],
          folioSide,
        });
        folioSide = folioSide === "right" ? "left" : "right";
      } else {
        bands.push({
          type: "feature",
          item: indexed[cursor],
        });
      }
      cursor += chunkSize;
    }

    if (reserveForFollowingLandscape) {
      bands.push({
        type: "spread",
        portrait: indexed[runEnd - 1],
        landscape: indexed[runEnd],
        direction: "landscape-right",
      });
      i = runEnd + 1;
    } else {
      i = runEnd;
    }
  }

  return bands;
}

export function PhotographyGallery({ project }: PhotographyGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const bands = useMemo(() => buildEditorialBands(project.images), [project.images]);

  const renderPhotoCard = (
    photo: IndexedPhoto,
    sizes: string,
    className?: string
  ) => {
    const { img, index } = photo;
    return (
      <figure key={img.id} className={className}>
        <button
          type="button"
          onClick={() => setLightboxIndex(index)}
          aria-label={`Open ${img.caption} in lightbox`}
          className="group relative block w-full overflow-hidden border border-[#E2E2DF] bg-[#EFEFED] p-2 text-left transition-colors hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:p-2.5"
        >
          <div
            className="relative w-full overflow-hidden bg-[#E5E5E2]"
            style={{ aspectRatio: `${img.width} / ${img.height}` }}
          >
            <Image
              src={img.publicPath}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading={index < 3 ? "eager" : "lazy"}
              sizes={sizes}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center border border-[#F7F7F5]/40 bg-[#171717]/75 text-[#F7F7F5] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>

          <figcaption className="mt-2 flex items-center justify-between px-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E6E]">
            <span>{img.caption}</span>
            <span>
              {img.orientation === "landscape" ? "Landscape" : "Portrait"}
            </span>
          </figcaption>
        </button>
      </figure>
    );
  };

  return (
    <>
      <div className="mt-10 border-t border-[#E2E2DF] pt-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#171717]">
            Editorial Gallery
          </h2>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#858585]">
            {project.images.length} Photographs &middot; Click any frame to inspect
          </p>
        </div>

        <div className="space-y-5 sm:space-y-6 lg:space-y-8">
          {bands.map((band, bandIdx) => {
            if (band.type === "spread") {
              const landscapeNode = renderPhotoCard(
                band.landscape,
                "(max-width: 768px) 94vw, 64vw",
                "md:col-span-8"
              );
              const portraitNode = renderPhotoCard(
                band.portrait,
                "(max-width: 768px) 94vw, 32vw",
                "md:col-span-4"
              );

              return (
                <div
                  key={`spread-${bandIdx}-${band.landscape.img.id}`}
                  className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-5 lg:gap-6"
                >
                  {band.direction === "landscape-left" ? (
                    <>
                      {landscapeNode}
                      {portraitNode}
                    </>
                  ) : (
                    <>
                      {portraitNode}
                      {landscapeNode}
                    </>
                  )}
                </div>
              );
            }

            if (band.type === "trio") {
              return (
                <div
                  key={`trio-${bandIdx}-${band.items[0].img.id}`}
                  className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-start md:gap-5 lg:gap-6"
                >
                  {band.items.map((photo, slotIdx) =>
                    renderPhotoCard(
                      photo,
                      "(max-width: 768px) 94vw, 32vw",
                      slotIdx === band.staggerSlot ? "md:mt-5 lg:mt-6" : undefined
                    )
                  )}
                </div>
              );
            }

            if (band.type === "diptych") {
              const [first, second] = band.items;
              const startNum = String(first.index + 1).padStart(2, "0");
              const endNum = String(second.index + 1).padStart(2, "0");

              const folioRail = (
                <aside
                  aria-label={`Frames ${startNum} to ${endNum} metadata`}
                  className="hidden self-stretch border-t border-[#D4D4D0] pt-3 lg:col-span-2 lg:flex lg:flex-col lg:justify-between"
                >
                  <div>
                    <p className="font-mono text-xs tracking-[0.14em] text-[#171717]">
                      {startNum} &mdash; {endNum}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
                      Portrait Diptych
                    </p>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
                    Series {project.index}
                  </p>
                </aside>
              );

              if (band.folioSide === "left") {
                return (
                  <div
                    key={`diptych-${bandIdx}-${first.img.id}`}
                    className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start md:gap-5 lg:gap-6"
                  >
                    {folioRail}
                    {renderPhotoCard(
                      first,
                      "(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 40vw",
                      "md:col-span-6 lg:col-span-5 md:mt-4 lg:mt-6"
                    )}
                    {renderPhotoCard(
                      second,
                      "(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 40vw",
                      "md:col-span-6 lg:col-span-5"
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={`diptych-${bandIdx}-${first.img.id}`}
                  className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start md:gap-5 lg:gap-6"
                >
                  {renderPhotoCard(
                    first,
                    "(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 40vw",
                    "md:col-span-6 lg:col-span-5"
                  )}
                  {renderPhotoCard(
                    second,
                    "(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 40vw",
                    "md:col-span-6 lg:col-span-5 md:mt-4 lg:mt-6"
                  )}
                  {folioRail}
                </div>
              );
            }

            if (band.type === "landscape-pair") {
              return (
                <div
                  key={`lpair-${bandIdx}-${band.items[0].img.id}`}
                  className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-start md:gap-5 lg:gap-6"
                >
                  {band.items.map((photo) =>
                    renderPhotoCard(photo, "(max-width: 768px) 94vw, 46vw")
                  )}
                </div>
              );
            }

            return (
              <div
                key={`feature-${bandIdx}-${band.item.img.id}`}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                {renderPhotoCard(
                  band.item,
                  "(max-width: 768px) 94vw, 82vw",
                  "md:col-span-10 md:col-start-2"
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Lightbox
        images={project.images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
