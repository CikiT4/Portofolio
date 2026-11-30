import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { ACTIVE_SOCIAL_LINKS, SITE_PROFILE } from "@/data/profile";

export function Footer() {
  const activeSocials = ACTIVE_SOCIAL_LINKS;

  return (
    <footer className="border-t border-[#E2E2DF] bg-[#F7F7F5]">
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="space-y-3 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
              {SITE_PROFILE.fullName}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-[#404040]">
              {SITE_PROFILE.footer.summaryLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-5 md:justify-end">
            <a
              href={SITE_PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#171717] transition-colors hover:text-[#666666] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>WhatsApp</span>
            </a>

            <a
              href={SITE_PROFILE.mailtoHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#171717] transition-colors hover:text-[#666666] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              <span>Email</span>
            </a>

            {activeSocials.map((social) => (
              <a
                key={social.id}
                href={social.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#171717] transition-colors hover:text-[#666666] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#858585]" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#E2E2DF] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#6E6E6E]">
            {SITE_PROFILE.footer.copyright}
          </p>
          <div className="flex items-center gap-4 text-xs text-[#6E6E6E]">
            <Link
              href="/#home"
              className="transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              Back to top
            </Link>
            <span aria-hidden="true" className="text-[#C9C9C4]">
              /
            </span>
            <span>{SITE_PROFILE.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
