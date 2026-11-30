import { AUTHOR_ASSETS, type AssetManifestItem } from "./assets";

function findAuthorAsset(publicFilename: string): AssetManifestItem {
  const match = AUTHOR_ASSETS.find((item) => item.publicFilename === publicFilename);
  if (!match) {
    throw new Error(`Missing author asset: ${publicFilename}`);
  }
  return match;
}

/**
 * Editable author photo selections.
 * Swap `hero` and `about` filenames here if you prefer the reverse pairing.
 */
export const AUTHOR_PHOTO_SELECTION = {
  hero: "hayden-hero-portrait.jpg",
  about: "606-stretwear-streetphotography-hardlight.jpg",
  aboutSecondary: "about-secondary-img-4111.jpg",
} as const;

export interface ExpertiseArea {
  number: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLinkItem {
  id: "instagram" | "github" | "linkedin" | "portfolio";
  label: string;
  url: string | null;
  displayUrl?: string;
}

export const SITE_PROFILE = {
  fullName: "HAYDEN NOVARIYO WIRA ALFISYAHR",
  displayName: "Hayden Novariyo",
  roleLabel: "COMPUTER SCIENCE STUDENT / FULL STACK DEVELOPER",
  location: "Malang, Indonesia",
  email: "hayden.novariyo@gmail.com",
  mailtoHref: "mailto:hayden.novariyo@gmail.com?subject=Portfolio%20Inquiry",
  whatsappNumber: "+62 821-4372-4101",
  whatsappHref: "https://wa.me/6282143724101",

  navigation: [
    { label: "HOME", href: "/#home" },
    { label: "WORK", href: "/#work" },
    { label: "ABOUT", href: "/#about" },
    { label: "CONTACT", href: "/#contact" },
  ],

  hero: {
    label: "COMPUTER SCIENCE STUDENT / FULL STACK DEVELOPER",
    headline: "Building Digital Experiences Through Technology.",
    introduction:
      "I'm Hayden Novariyo Wira Alfisyahr, a Computer Science student at BINUS University @Malang with a focus on Full Stack Development. I enjoy building digital solutions, exploring new technologies, and turning ideas into functional applications.",
    location: "Malang, Indonesia",
    primaryCta: { label: "Explore My Work", href: "#work" },
    secondaryCta: { label: "Let's Connect", href: "#contact" },
    supportingLine:
      "Currently exploring web development, software engineering, and technology-driven solutions.",
    image: {
      ...findAuthorAsset(AUTHOR_PHOTO_SELECTION.hero),
      alt: "Portrait of Hayden Novariyo Wira Alfisyahr",
    },
  },

  about: {
    heading: "A little about who I am.",
    paragraphs: [
      "I'm a Computer Science student at BINUS University @Malang, specializing in Full Stack Development. I have a strong interest in programming, web development, and building technology-based solutions.",
      "Throughout my academic journey, I've worked on various projects involving web applications, Internet of Things, environmental platforms, and AI-powered systems.",
      "Beyond technology, I've also been actively involved in student organizations, event management, media, and partnership development. These experiences have helped me strengthen my communication, leadership, collaboration, and problem-solving skills.",
      "I believe in continuous learning, meaningful collaboration, and creating solutions that bring practical value.",
    ],
    image: {
      ...findAuthorAsset(AUTHOR_PHOTO_SELECTION.about),
      alt: "Hayden Novariyo Wira Alfisyahr — editorial street portrait",
    },
    secondaryImage: {
      ...findAuthorAsset(AUTHOR_PHOTO_SELECTION.aboutSecondary),
      alt: "Hayden Novariyo Wira Alfisyahr — candid architectural editorial portrait",
    },
  },

  expertise: {
    heading: "Areas of expertise",
    areas: [
      {
        number: "01",
        title: "Web Development",
        description:
          "Developing responsive and functional web applications using HTML, CSS, JavaScript, React, Next.js, and Tailwind CSS.",
      },
      {
        number: "02",
        title: "Backend & Database",
        description:
          "Building application logic and working with SQL, Golang, Laravel, databases, and application integration.",
      },
      {
        number: "03",
        title: "Programming & Problem Solving",
        description:
          "Applying programming fundamentals, algorithms, and structured problem-solving using C, C++, JavaScript, and SQL.",
      },
      {
        number: "04",
        title: "Creative & Digital Media",
        description:
          "Combining technical knowledge with visual communication through photography, event documentation, and digital content creation. Tools: Adobe Lightroom and Photoshop.",
      },
    ] satisfies ExpertiseArea[],
  },

  skills: {
    heading: "Technical skills",
    groups: [
      {
        category: "Programming Languages",
        items: ["HTML", "CSS", "JavaScript", "SQL", "C", "C++"],
      },
      {
        category: "Web Development",
        items: ["React", "Next.js", "Tailwind CSS", "Golang", "Laravel"],
      },
      {
        category: "Tools & Platforms",
        items: [
          "Git",
          "GitHub",
          "Google Colab",
          "Visual Studio Code",
          "Vercel",
          "Agile/Scrum",
          "Antigravity",
        ],
      },
      {
        category: "Photography",
        items: ["Adobe Lightroom", "Adobe Photoshop"],
      },
      {
        category: "Languages",
        items: ["Indonesian: Native", "English: Fluent", "Spanish: Intermediate"],
      },
      {
        category: "Soft Skills",
        items: [
          "Team Leadership",
          "Communication",
          "Problem Solving",
          "Human Resource Management",
          "Time Management",
        ],
      },
    ] satisfies SkillGroup[],
  },

  contact: {
    heading: "Have an idea? Let's connect.",
    description:
      "I'm always interested in exploring new ideas, connecting with people, and collaborating on meaningful projects. Feel free to reach out through WhatsApp, email, or connect with me on social platforms.",
    email: "hayden.novariyo@gmail.com",
    whatsappNumber: "+62 821-4372-4101",
    whatsappHref: "https://wa.me/6282143724101",
    primaryCtaLabel: "Get in Touch",
    secondaryCtaLabel: "Send Me an Email",
  },

  // Portfolio Web URL remains null until a live deployment URL is provided.
  socialLinks: [
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/hxy.dn/",
      displayUrl: "instagram.com/hxy.dn",
    },
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/CikiT4",
      displayUrl: "github.com/CikiT4",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/hayden-novariyo-wira-alfisyahr-562b07325/",
      displayUrl: "linkedin.com/in/hayden-novariyo",
    },
    {
      id: "portfolio",
      label: "Portfolio Web",
      url: null,
    },
  ] as SocialLinkItem[],

  footer: {
    summaryLine:
      "Computer Science Student | Full Stack Specialization. Based in Malang, Indonesia.",
    copyright:
      "© 2026 Hayden Novariyo Wira Alfisyahr. All Rights Reserved.",
  },
};

export interface ActiveSocialLinkItem extends SocialLinkItem {
  url: string;
}

export const ACTIVE_SOCIAL_LINKS: ActiveSocialLinkItem[] =
  SITE_PROFILE.socialLinks.filter(
    (s): s is ActiveSocialLinkItem =>
      typeof s.url === "string" && s.url.length > 0
  );
