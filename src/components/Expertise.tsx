import { SITE_PROFILE } from "@/data/profile";

export function Expertise() {
  const { expertise, skills } = SITE_PROFILE;

  return (
    <section
      id="expertise"
      className="border-t border-[#E2E2DF] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              03 / EXPERTISE
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl">
              {expertise.heading}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#666666] lg:col-span-7 lg:max-w-xl">
            Technical engineering capabilities across front-end architecture,
            backend logic, foundational computer science, and creative digital
            media.
          </p>
        </div>

        <div className="mt-12 grid border-t border-l border-[#E2E2DF] md:grid-cols-2">
          {expertise.areas.map((area) => (
            <div
              key={area.number}
              className="border-r border-b border-[#E2E2DF] p-6 transition-colors hover:bg-[#EFEFED]/60 sm:p-8 lg:p-10"
            >
              <span className="font-mono text-xs tracking-[0.16em] text-[#858585]">
                {area.number}
              </span>
              <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#171717] sm:text-2xl">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#4A4A4A] sm:text-base">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-12 border-t border-[#E2E2DF]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-bold tracking-[-0.02em] text-[#171717]">
              {skills.heading}
            </h3>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#858585]">
              Languages, Frameworks, Tools &amp; Soft Skills
            </p>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {skills.groups.map((group) => (
              <div
                key={group.category}
                className="border-t border-[#E2E2DF] pt-4"
              >
                <h4 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#666666]">
                  {group.category}
                </h4>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center border border-[#DCDCD8] bg-[#F7F7F5] px-2.5 py-1 text-xs font-medium text-[#171717]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
