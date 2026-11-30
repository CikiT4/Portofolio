import Image from "next/image";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";

export function Hero() {
  const { hero } = SITE_PROFILE;

  return (
    <section
      id="home"
      className="pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-2 border-b border-[#E2E2DF] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#666666]">
            {hero.label}
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
            <MapPin className="h-3.5 w-3.5 text-[#858585]" strokeWidth={1.5} />
            <span>{hero.location}</span>
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717]">
                {SITE_PROFILE.fullName}
              </p>

              <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.03] tracking-[-0.035em] text-[#171717] sm:text-5xl lg:text-[3.65rem] xl:text-[4.25rem]">
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#404040] sm:text-lg">
                {hero.introduction}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#171717] px-6 py-3 text-sm font-medium tracking-wide text-[#F7F7F5] transition-colors hover:bg-[#2F2F2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                </a>

                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#C9C9C4] bg-transparent px-6 py-3 text-sm font-medium tracking-wide text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-[#E2E2DF] pt-5 lg:mt-14">
              <p className="text-sm text-[#666666]">{hero.supportingLine}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-md border border-[#E2E2DF] bg-[#EFEFED] p-2.5 sm:p-3 lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[5/6] w-full overflow-hidden bg-[#E7E7E4]">
                <Image
                  src={hero.image.publicPath}
                  alt={hero.image.alt}
                  width={hero.image.width}
                  height={hero.image.height}
                  priority
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 448px, 40vw"
                  className="h-full w-full object-cover object-[50%_15%]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between px-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                <span>{SITE_PROFILE.displayName}</span>
                <span>BINUS @Malang</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
