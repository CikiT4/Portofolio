import {
  ACADEMIC_EXPERIENCES,
  EXPERIENCE_SECTION_HEADING,
  PROFESSIONAL_EXPERIENCES,
  type ExperienceEntry,
} from "@/data/experiences";

interface ExperienceGroupProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  entries: ExperienceEntry[];
}

function ExperienceGroup({
  id,
  eyebrow,
  title,
  subtitle,
  entries,
}: ExperienceGroupProps) {
  return (
    <div id={id} className="scroll-mt-24">
      <div className="mb-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
            {eyebrow}
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
            {String(entries.length).padStart(2, "0")} Roles
          </span>
        </div>
        <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#171717] sm:text-2xl">
          {title}
        </h3>
        <p className="mt-1.5 text-sm text-[#525252]">{subtitle}</p>
      </div>

      <ol className="divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF]">
        {entries.map((item, idx) => (
          <li
            key={item.id}
            className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
          >
            <div className="sm:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
                {String(idx + 1).padStart(2, "0")} &middot; {item.period}
              </span>
            </div>

            <div className="sm:col-span-8">
              <h4 className="text-lg font-bold tracking-[-0.015em] text-[#171717] sm:text-xl">
                {item.organization}
              </h4>
              <p className="mt-0.5 text-sm font-medium text-[#525252]">
                {item.role}
              </p>
              <p className="mt-3 text-sm leading-[1.7] text-[#404040] sm:text-base">
                {item.description}
              </p>
              {item.highlights && item.highlights.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {item.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="border border-[#E2E2DF] bg-[#EFEFED]/70 px-2 py-0.5 font-mono text-[11px] text-[#525252]"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#E2E2DF] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
                05 / EXPERIENCE
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl">
                {EXPERIENCE_SECTION_HEADING}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                Leadership, community curriculum, partnership coordination,
                event management, live broadcast support, and visual media roles.
              </p>

              <nav
                aria-label="Experience categories"
                className="mt-8 space-y-2.5 border-t border-[#E2E2DF] pt-5"
              >
                <a
                  href="#academic-experience"
                  className="group flex items-center justify-between py-1 font-mono text-xs uppercase tracking-[0.12em] text-[#525252] transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <span>01 &middot; Academic &amp; Organizational</span>
                  <span className="text-[#858585] group-hover:text-[#171717]">
                    {String(ACADEMIC_EXPERIENCES.length).padStart(2, "0")}
                  </span>
                </a>
                <a
                  href="#professional-experience"
                  className="group flex items-center justify-between py-1 font-mono text-xs uppercase tracking-[0.12em] text-[#525252] transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <span>02 &middot; Professional Experience</span>
                  <span className="text-[#858585] group-hover:text-[#171717]">
                    {String(PROFESSIONAL_EXPERIENCES.length).padStart(2, "0")}
                  </span>
                </a>
              </nav>
            </div>
          </div>

          <div className="space-y-14 sm:space-y-16 lg:col-span-8">
            <ExperienceGroup
              id="academic-experience"
              eyebrow="01 / CAMPUS & COMMUNITY"
              title="Academic & Organizational Experience"
              subtitle="University mentorship, campus organizations, committees, and community leadership."
              entries={ACADEMIC_EXPERIENCES}
            />

            <ExperienceGroup
              id="professional-experience"
              eyebrow="02 / FREELANCE & MEDIA"
              title="Professional Experience"
              subtitle="Freelance broadcast production, event planning, documentation, and regional media partnerships."
              entries={PROFESSIONAL_EXPERIENCES}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
