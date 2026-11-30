"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { ACTIVE_SOCIAL_LINKS, SITE_PROFILE } from "@/data/profile";
import { ContactModal } from "./ContactModal";

export function Contact() {
  const { contact, mailtoHref } = SITE_PROFILE;
  const activeSocials = ACTIVE_SOCIAL_LINKS;
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto remains primary fallback
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E2E2DF] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
          08 / CONTACT
        </p>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-[#171717] sm:text-5xl lg:text-6xl">
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[#404040] sm:text-lg">
              {contact.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#171717] px-6 py-3 text-sm font-medium tracking-wide text-[#F7F7F5] transition-colors hover:bg-[#2F2F2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>{contact.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <button
                ref={triggerButtonRef}
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#C9C9C4] bg-transparent px-6 py-3 text-sm font-medium tracking-wide text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
                <span>{contact.secondaryCtaLabel}</span>
              </button>
            </div>
          </div>

          <div className="border-t border-[#E2E2DF] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                WhatsApp (Primary)
              </p>
              <div className="mt-2">
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[36px] items-center gap-2 text-lg font-semibold tracking-[-0.015em] text-[#171717] underline decoration-[#C9C9C4] underline-offset-4 transition-colors hover:decoration-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:text-xl"
                >
                  <span>{contact.whatsappNumber}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#858585] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                Direct Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="text-lg font-semibold tracking-[-0.015em] text-[#171717] underline decoration-[#C9C9C4] underline-offset-4 transition-colors hover:decoration-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:text-xl"
                >
                  {contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#DCDCD8] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252] transition-colors hover:border-[#171717] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                Social Profiles
              </p>
              <ul className="mt-3 divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF]">
                {activeSocials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[48px] items-center justify-between py-2.5 text-sm font-medium text-[#171717] transition-colors hover:text-[#525252] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                    >
                      <span>{social.label}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6E6E6E]">
                        <span className="hidden sm:inline">
                          {social.displayUrl ??
                            social.url!.replace(/^https?:\/\/(www\.)?/, "")}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#171717] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        returnFocusRef={triggerButtonRef}
      />
    </section>
  );
}
