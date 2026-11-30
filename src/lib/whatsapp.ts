export interface ProjectInquiryInput {
  name: string;
  email: string;
  company: string;
  service: string;
  details: string;
}

export type ProjectInquiryErrors = Partial<
  Record<keyof ProjectInquiryInput, string>
>;

export const INQUIRY_SERVICES = [
  "Web Development",
  "Full Stack Application",
  "Photography / Event Media",
  "Collaboration / Other",
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateProjectInquiry(
  input: ProjectInquiryInput
): ProjectInquiryErrors {
  const errors: ProjectInquiryErrors = {};

  if (!input.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!input.service.trim()) {
    errors.service = "Please select a service or topic.";
  }

  if (!input.details.trim()) {
    errors.details = "Please share brief details about your project.";
  }

  return errors;
}

export function buildWhatsAppInquiryUrl(
  baseUrl: string,
  input: ProjectInquiryInput
): string {
  const lines = [
    "Hello Hayden, I'd like to discuss a project inquiry.",
    "",
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    ...(input.company.trim()
      ? [`Company / Organization: ${input.company.trim()}`]
      : []),
    `Topic: ${input.service.trim()}`,
    "",
    "Project Details:",
    input.details.trim(),
  ];

  const message = lines.join("\n");
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoInquiryUrl(
  recipientEmail: string,
  input: ProjectInquiryInput
): string {
  const subject = `Portfolio Inquiry — ${input.service.trim()} (${input.name.trim()})`;
  const bodyLines = [
    "Hello Hayden,",
    "",
    "I'd like to discuss a project inquiry.",
    "",
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    ...(input.company.trim()
      ? [`Company / Organization: ${input.company.trim()}`]
      : []),
    `Service / Topic: ${input.service.trim()}`,
    "",
    "Project Details:",
    input.details.trim(),
  ];

  const body = bodyLines.join("\r\n");
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
