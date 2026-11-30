import Image from "next/image";
import { SITE_PROFILE } from "@/data/profile";

export function About() {
  const { about } = SITE_PROFILE;

  return (
    <section
      id="about"
      className="border-t border-[#E2E2DF] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
            02 / ABOUT
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <div className="space-y-4 sm:space-y-5 lg:sticky lg:top-24">
              <figure className="border border-[#E2E2DF] bg-[#EFEFED] p-2.5 sm:p-3">
                <div
                  className="relative w-full overflow-hidden bg-[#E7E7E4]"
                  style={{
                    aspectRatio: `${about.image.width} / ${about.image.height}`,
                  }}
                >
                  <Image
                    src={about.image.publicPath}
                    alt={about.image.alt}
                    width={about.image.width}
                    height={about.image.height}
                    loading="lazy"
                    sizes="(max-width: 1024px) 92vw, 40vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between px-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                  <span>01</span>
                  <span>Malang, ID</span>
                </figcaption>
              </figure>

              <div className="grid grid-cols-12 items-end gap-4">
                <div className="order-2 col-span-12 grid grid-cols-2 gap-3 border-t border-[#E2E2DF] pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#666666] sm:order-1 sm:col-span-4 sm:grid-cols-1 sm:gap-0 sm:space-y-3">
                  <div>
                    <span className="block text-[#858585]">Focus</span>
                    <span className="mt-0.5 block font-medium text-[#171717]">
                      Full Stack Dev
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#858585]">Base</span>
                    <span className="mt-0.5 block font-medium text-[#171717]">
                      {SITE_PROFILE.location}
                    </span>
                  </div>
                </div>

                <figure className="order-1 col-span-10 col-start-3 border border-[#E2E2DF] bg-[#EFEFED] p-2 sm:order-2 sm:col-span-8 sm:col-start-5 sm:p-2.5">
                  <div
                    className="relative w-full overflow-hidden bg-[#E7E7E4]"
                    style={{
                      aspectRatio: `${about.secondaryImage.width} / ${about.secondaryImage.height}`,
                    }}
                  >
                    <Image
                      src={about.secondaryImage.publicPath}
                      alt={about.secondaryImage.alt}
                      width={about.secondaryImage.width}
                      height={about.secondaryImage.height}
                      loading="lazy"
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 60vw, 28vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between px-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                    <span>02</span>
                    <span>Portrait</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl lg:text-[2.75rem]">
              {about.heading}
            </h2>

            <div className="mt-8 space-y-6 text-base leading-[1.8] text-[#404040] sm:text-[1.0625rem]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
