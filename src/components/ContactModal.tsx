"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, X } from "lucide-react";
import { ACTIVE_SOCIAL_LINKS, SITE_PROFILE } from "@/data/profile";
import {
  INQUIRY_SERVICES,
  buildMailtoInquiryUrl,
  validateProjectInquiry,
  type ProjectInquiryErrors,
  type ProjectInquiryInput,
} from "@/lib/whatsapp";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

const INITIAL_FORM: ProjectInquiryInput = {
  name: "",
  email: "",
  company: "",
  service: "",
  details: "",
};

export function ContactModal({
  isOpen,
  onClose,
  returnFocusRef,
}: ContactModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const serviceSelectRef = useRef<HTMLSelectElement>(null);
  const detailsTextareaRef = useRef<HTMLTextAreaElement>(null);
  const wasOpenRef = useRef(false);

  const [form, setForm] = useState<ProjectInquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ProjectInquiryErrors>({});
  const [preparedMailtoUrl, setPreparedMailtoUrl] = useState<string | null>(
    null
  );

  const activeSocials = ACTIVE_SOCIAL_LINKS;

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef?.current?.focus();
    }
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) {
    return null;
  }

  const updateField = <K extends keyof ProjectInquiryInput>(
    field: K,
    value: ProjectInquiryInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedMailtoUrl) {
      setPreparedMailtoUrl(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateProjectInquiry(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.service) {
        serviceSelectRef.current?.focus();
      } else if (nextErrors.details) {
        detailsTextareaRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const mailtoUrl = buildMailtoInquiryUrl(SITE_PROFILE.email, form);
    setPreparedMailtoUrl(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#171717]/60 p-3 backdrop-blur-xs sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        className="mx-auto my-2 w-full max-w-[1160px] border border-[#E2E2DF] bg-[#F7F7F5] text-[#171717] sm:my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#E2E2DF] px-5 py-4 sm:px-8 lg:px-12">
          <span className="text-sm font-bold tracking-[-0.02em] text-[#171717]">
            HAYDEN NOVARIYO.
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#D4D4D0] bg-[#F7F7F5] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            <span>Close</span>
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          {/* Header Block */}
          <div className="max-w-2xl">
            <h2
              id="contact-modal-title"
              className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-[#171717] sm:text-5xl lg:text-6xl"
            >
              Let&apos;s talk
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#404040] sm:text-lg">
              Have a project or collaboration in mind? Tell me what you&apos;re
              working on and prepare an email inquiry or reach out directly on
              WhatsApp.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E2DF] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
            <span>Contact</span>
            <span>Email inquiry &amp; direct WhatsApp</span>
          </div>

          {/* Two-Column Editorial Split */}
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: Contact Info & Channels */}
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                Direct Channels
              </p>

              <div className="mt-4 divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF]">
                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#6E6E6E]">
                    WhatsApp (Primary)
                  </span>
                  <a
                    href={SITE_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[40px] items-center gap-2 text-base font-semibold tracking-[-0.015em] text-[#171717] transition-colors hover:text-[#525252] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    <span>{SITE_PROFILE.whatsappNumber}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#858585] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>

                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#6E6E6E]">
                    Email
                  </span>
                  <a
                    href={SITE_PROFILE.mailtoHref}
                    className="inline-flex min-h-[40px] items-center gap-2 text-base font-semibold tracking-[-0.015em] text-[#171717] transition-colors hover:text-[#525252] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                    <span>{SITE_PROFILE.email}</span>
                  </a>
                </div>

                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#6E6E6E]">
                    Location
                  </span>
                  <span className="text-base font-medium text-[#171717]">
                    {SITE_PROFILE.location}
                  </span>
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
                        className="group flex min-h-[44px] items-center justify-between py-2 text-sm font-medium text-[#171717] transition-colors hover:text-[#525252] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                      >
                        <span>{social.label}</span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6E6E6E]">
                          <span>
                            {social.displayUrl ??
                              social.url!.replace(/^https?:\/\/(www\.)?/, "")}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-[#171717] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Tell me about your project form */}
            <div className="border border-[#E2E2DF] bg-[#EFEFED] p-5 sm:p-8 lg:col-span-6">
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.025em] text-[#171717] sm:text-3xl">
                Tell me about your project
              </h3>
              <p className="mt-2 text-xs text-[#666666] sm:text-sm">
                All fields marked * are required. Submitting prepares an email
                to {SITE_PROFILE.email} in your email app.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#404040]"
                    >
                      Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="inquiry-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 block min-h-[44px] w-full border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-2 text-sm text-[#171717] placeholder:text-[#858585] focus:border-[#171717] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs text-[#991B1B]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#404040]"
                    >
                      Email *
                    </label>
                    <input
                      ref={emailInputRef}
                      id="inquiry-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 block min-h-[44px] w-full border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-2 text-sm text-[#171717] placeholder:text-[#858585] focus:border-[#171717] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-[#991B1B]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#404040]"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="inquiry-company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => updateField("company", e.target.value)}
                      placeholder="Optional"
                      className="mt-1.5 block min-h-[44px] w-full border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-2 text-sm text-[#171717] placeholder:text-[#858585] focus:border-[#171717] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#404040]"
                    >
                      Service / Topic *
                    </label>
                    <select
                      ref={serviceSelectRef}
                      id="inquiry-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={(e) => updateField("service", e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-1.5 block min-h-[44px] w-full border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-2 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                    >
                      <option value="">Select a topic</option>
                      {INQUIRY_SERVICES.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1 text-xs text-[#991B1B]">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-details"
                    className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#404040]"
                  >
                    Project Details *
                  </label>
                  <textarea
                    ref={detailsTextareaRef}
                    id="inquiry-details"
                    name="details"
                    rows={4}
                    required
                    value={form.details}
                    onChange={(e) => updateField("details", e.target.value)}
                    placeholder="Goals, timeline, or anything else I should know"
                    aria-invalid={Boolean(errors.details)}
                    className="mt-1.5 block w-full border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-2.5 text-sm text-[#171717] placeholder:text-[#858585] focus:border-[#171717] focus:outline-none"
                  />
                  {errors.details && (
                    <p role="alert" className="mt-1 text-xs text-[#991B1B]">
                      {errors.details}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#171717] px-6 py-3 text-sm font-medium tracking-wide text-[#F7F7F5] transition-colors hover:bg-[#2F2F2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  <span>Send Inquiry via Email</span>
                </button>

                {preparedMailtoUrl && (
                  <div
                    role="status"
                    className="border border-[#D4D4D0] bg-[#F7F7F5] p-3.5 text-xs leading-relaxed text-[#404040]"
                  >
                    <p>
                      Your email app has been prepared with your inquiry
                      addressed to {SITE_PROFILE.email}. No email is sent
                      automatically&mdash;send it from your email app, or open
                      the drafted email link below:
                    </p>
                    <a
                      href={preparedMailtoUrl}
                      className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#171717] underline underline-offset-4 hover:text-[#525252]"
                    >
                      <span>Open drafted email</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
