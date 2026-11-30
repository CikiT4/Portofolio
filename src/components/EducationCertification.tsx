import { Award, GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/experiences";
import { CertificationList } from "./CertificationList";

export function EducationCertification() {
  return (
    <section
      id="education"
      className="border-t border-[#E2E2DF] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* 06 / EDUCATION */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
              <span>06 / EDUCATION</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl">
              Academic background
            </h2>

            <div className="mt-8 divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF]">
              {EDUCATION.map((edu) => (
                <article key={edu.id} className="py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[#171717]">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#6E6E6E]">
                      {edu.period}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[#404040]">
                    <span>{edu.program}</span>
                    {edu.gpa && (
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#171717]">
                        GPA: {edu.gpa}
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
                      Relevant Coursework
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="border border-[#DCDCD8] px-2.5 py-1 text-xs text-[#404040]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 07 / CERTIFICATION */}
          <div id="certification" className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              <Award className="h-4 w-4" strokeWidth={1.5} />
              <span>07 / CERTIFICATION</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl">
              Certification
            </h2>

            <CertificationList />
          </div>
        </div>
      </div>
    </section>
  );
}
