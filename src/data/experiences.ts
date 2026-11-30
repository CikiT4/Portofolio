export type ExperienceCategory = "academic" | "professional";

export interface ExperienceEntry {
  id: string;
  category: ExperienceCategory;
  organization: string;
  role: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  program: string;
  period: string;
  gpa?: string;
  coursework: string[];
}

export interface CertificationImage {
  publicPath: string;
  width: number;
  height: number;
  alt: string;
}

export interface CertificationEntry {
  id: string;
  kind: "certificate" | "publication";
  title: string;
  credential: string;
  period: string;
  certificateImage?: CertificationImage;
  externalUrl?: string;
  actionLabel?: string;
}

export const EXPERIENCE_SECTION_HEADING = "Beyond development.";

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "binus-mentorship",
    category: "academic",
    organization: "BINUS Student Mentorship Program",
    role: "Freshmen Leader",
    period: "June - August 2026",
    description:
      "Mentored 35 new students by providing academic guidance and support throughout their first academic year, helping them adapt to university life.",
  },
  {
    id: "expanora",
    category: "academic",
    organization: "EXPANORA",
    role: "Project Manager",
    period: "June 2026",
    description:
      "Organized, coordinated, and oversaw project activities to ensure execution aligned with established goals and timelines.",
  },
  {
    id: "tfisc",
    category: "academic",
    organization: "TFI Student Community",
    role: "Partnership",
    period: "January 2025 - December 2026",
    description:
      "Managed partnership coordination and agreements, including terms, responsibilities, and collaboration arrangements.",
    highlights: ["TFISC Pioneer (July 2025)", "TFISC Threads of Joy"],
  },
  {
    id: "panorama-binus",
    category: "academic",
    organization: "PANORAMA BINUS Malang",
    role: "Head of Division, Press Corps",
    period: "October 2024 - December 2026",
    description:
      "Led press corps activities and provided real-time event updates through social media and other communication channels.",
  },
  {
    id: "gdg-binus",
    category: "academic",
    organization: "Google Developer Groups BINUS Malang",
    role: "Manager, Product & Curriculum",
    period: "October 2024 - November 2026",
    description:
      "Developed event concepts, researched learning materials, and coordinated speaker selection for technology-related activities.",
    highlights: [
      "Introduction in Laravel (November 2024)",
      "A Dive into Machine Learning & Sentiment Analysis (March 2025)",
    ],
  },
  {
    id: "event-sidoarjo",
    category: "professional",
    organization: "Event Sidoarjo",
    role: "Content Creator & Media Partner",
    period: "March 2024 - Present",
    description:
      "Created event-related content, monitored industry trends, and provided live event coverage.",
    highlights: [
      "8th Kampung Ramadhan by Kabupaten Sidoarjo (March 2024)",
      "Peluncuran Pemilihan Gubernur & Wakil Gubernur Jatim 2024 @kpu_jatim (March 2024)",
      "Festival Music Concert (September 2024 - Present)",
    ],
  },
  {
    id: "d3-event-organizer",
    category: "professional",
    organization: "D3 Event Organizer",
    role: "Documentation & Event Planner",
    period: "February 2024 - Present",
    description:
      "Handled event documentation and contributed to event planning, including objectives, target audiences, and communication concepts.",
    highlights: [
      "Unsur Festival (February 2024)",
      "Roasting Sidoarjo Vol. 2 @standupindo_sidoarjo (May 2024)",
      "Kayoko no Fest",
    ],
  },
  {
    id: "weebs-entertainment",
    category: "academic",
    organization: "Weebs Entertainment",
    role: "Community Leader, Photography",
    period: "January 2023 - March 2025",
    description:
      "Managed photography community activities, including photo copyright and licensing.",
  },
  {
    id: "avepro",
    category: "professional",
    organization: "Avepro",
    role: "Freelance Livestreaming Team",
    period: "June 2024",
    description:
      "Operated livestreaming platforms and supported the technical execution of live broadcasts.",
  },
];

export const ACADEMIC_EXPERIENCES: ExperienceEntry[] = EXPERIENCES.filter(
  (item) => item.category === "academic"
);

export const PROFESSIONAL_EXPERIENCES: ExperienceEntry[] = EXPERIENCES.filter(
  (item) => item.category === "professional"
);

export const EDUCATION: EducationEntry[] = [
  {
    id: "binus-malang",
    institution: "BINUS UNIVERSITY @MALANG",
    program: "Bachelor of Computer Science / Full Stack Specialization",
    period: "August 2024 - November 2028",
    gpa: "3.28",
    coursework: [
      "Algorithm and Programming",
      "Web Programming",
      "Big Data Analysis",
      "Software Engineering",
      "Research Methodology in Computer Science",
    ],
  },
  {
    id: "smk-telkom-sidoarjo",
    institution: "SMK TELKOM SIDOARJO",
    program: "Telecommunication and Network Engineering",
    period: "August 2021 - May 2024",
    coursework: [
      "Computer and Network Fundamentals",
      "Basic Graphic Design",
      "Basic Programming and Coding",
      "Internet of Things (IoT) Systems",
    ],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "bnsp-ads",
    kind: "certificate",
    title: "BNSP Associate Data Scientist",
    credential: "Certificate of Competence in Data Science",
    period: "December 2023 - December 2026",
    actionLabel: "View Certificate",
    certificateImage: {
      publicPath: "/assets/certifications/bnsp-associate-data-scientist.jpg",
      width: 768,
      height: 1024,
      alt: "BNSP Associate Data Scientist — Certificate of Competence in Data Science",
    },
  },
  {
    id: "ieee-research-paper",
    kind: "publication",
    title: "IEEE Xplore Research Paper",
    credential:
      "Published research publication indexed on IEEE Xplore (Document ID: 11698962).",
    period: "Research Publication · IEEE Xplore",
    externalUrl: "https://ieeexplore.ieee.org/document/11698962/",
    actionLabel: "View Paper",
  },
];
