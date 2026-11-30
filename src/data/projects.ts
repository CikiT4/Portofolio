import { getProjectAssets, type AssetManifestItem } from "./assets";

export type ProjectKind = "technical" | "photography";

export interface ProjectImageItem extends AssetManifestItem {
  caption: string;
  alt: string;
}

export interface ProjectVideoItem {
  src: string;
  poster?: string;
  caption: string;
  label?: string;
}

export interface InterfaceGroup {
  id: "admin" | "client" | "lawyer";
  title: string;
  description: string;
  images: ProjectImageItem[];
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  kind: ProjectKind;
  category: string;
  date?: string;
  shortDescription: string;
  technologies: string[];
  thumbnail: ProjectImageItem;
  secondaryThumbnail?: ProjectImageItem;
  coverImage: ProjectImageItem;
  overview: string;
  purpose: string;
  opportunity?: string;
  implementationSummary: string;
  images: ProjectImageItem[];
  showcaseVideo?: ProjectVideoItem;
  interfaceGroups?: InterfaceGroup[];
}

/**
 * Editable thumbnail selections per project slug.
 * Match `publicFilename` from src/data/assets.ts (or omit to use the first asset).
 */
export const PROJECT_THUMBNAIL_PATHS: Record<string, string> = {
  "yda-law-office": "/assets/projects/yda-law-office/client/cari-lawyer.png",
  greensteps: "/assets/projects/greensteps/whatsapp-image-2026-11-24-at-12-34-30.jpeg",
  "pandyndy-studio":
    "/assets/projects/pandyndy-studio/whatsapp-image-2026-11-24-at-12-14-06.jpeg",
  "wifi-controlled-car":
    "/assets/projects/wifi-controlled-car/whatsapp-image-2026-11-24-at-11-04-49.jpeg",
  "cosplay-photography":
    "/assets/projects/cosplay-photography/whatsapp-image-2026-11-25-at-13-55-339.jpeg",
  "stage-photography":
    "/assets/projects/stage-photography/whatsapp-image-2026-11-25-at-13-55-44.jpeg",
  "pre-wed-photography":
    "/assets/projects/pre-wed-photography/whatsapp-image-2026-11-25-at-13-55-482.jpeg",
  "street-photography":
    "/assets/projects/street-photography/whatsapp-image-2026-11-25-at-13-55-43.jpeg",
};

const YDA_CAPTION_MAP: Record<string, string> = {
  "Admin/Dashboard.png": "Admin Dashboard",
  "Admin/Dashboard 2.png": "Admin Overview & Metrics",
  "Admin/History Kasus.png": "Case History Management",
  "Admin/Kategori kasus.png": "Legal Case Categories",
  "Admin/Payment.png": "Payment Administration",
  "Admin/Review.png": "Client Review Moderation",
  "Admin/Statistik Rusdi.png": "Lawyer Performance Statistics",
  "Admin/Verifikasi Lawyer.png": "Lawyer Verification Queue",
  "Client/Analisis Kasus.png": "AI Case Analysis",
  "Client/boooking.png": "Consultation Booking",
  "Client/Call.png": "Audio Consultation Call",
  "Client/Cari Lawyer.png": "Find a Lawyer Directory",
  "Client/Chat BOT AI.png": "Open Legal AI Chatbot",
  "Client/Dokumen per kasus.png": "Case Document Management",
  "Client/Pembayaran.png": "Client Payment Flow",
  "Client/Profile.png": "Client Profile",
  "Client/Pusat bantuan .png": "Help Center",
  "Client/Rating.png": "Consultation Rating & Feedback",
  "Client/Rekomendasi Lawyer.png": "AI Lawyer Recommendations",
  "Client/Riwayat Kasus.png": "Client Case History",
  "Client/Sesi Konsul.png": "Consultation Session Overview",
  "Client/Video Call.png": "Video Consultation Room",
  "Lawyer/Call.png": "Lawyer Audio Call Session",
  "Lawyer/Client.png": "Assigned Clients Directory",
  "Lawyer/Dashboard.png": "Lawyer Workspace Dashboard",
  "Lawyer/Jam Konsul.png": "Consultation Schedule Settings",
  "Lawyer/Pendapatan.png": "Earnings & Payout Tracking",
  "Lawyer/Profile.png": "Lawyer Public Profile",
  "Lawyer/Riwayat.png": "Consultation History",
  "Lawyer/Sesi Konsul.png": "Active Consultation Session",
  "Lawyer/Verifikasi Pembayaran.png": "Payment Verification",
  "Lawyer/Video Call.png": "Lawyer Video Consultation Room",
};

function formatImageItems(
  projectTitle: string,
  assets: AssetManifestItem[],
  kind: ProjectKind
): ProjectImageItem[] {
  return assets.map((asset, idx) => {
    const key = asset.subGroup
      ? `${asset.subGroup}/${asset.filename}`
      : asset.filename;
    const mappedCaption = YDA_CAPTION_MAP[key];
    const frameNumber = String(idx + 1).padStart(2, "0");

    if (mappedCaption) {
      return {
        ...asset,
        caption: mappedCaption,
        alt: `${projectTitle} — ${asset.subGroup ?? "Interface"} view: ${mappedCaption}`,
      };
    }

    const caption =
      kind === "photography"
        ? `Frame ${frameNumber}`
        : `Screen ${frameNumber}`;

    return {
      ...asset,
      caption,
      alt: `${projectTitle} — ${caption}`,
    };
  });
}

function pickThumbnail(
  slug: string,
  items: ProjectImageItem[]
): ProjectImageItem {
  const configuredPath = PROJECT_THUMBNAIL_PATHS[slug];
  const found = items.find((item) => item.publicPath === configuredPath);
  return found ?? items[0];
}

const ydaAdmin = formatImageItems(
  "YDA LAW OFFICE & Partners",
  getProjectAssets("yda-law-office", "Admin"),
  "technical"
);
const ydaClient = formatImageItems(
  "YDA LAW OFFICE & Partners",
  getProjectAssets("yda-law-office", "Client"),
  "technical"
);
const ydaLawyer = formatImageItems(
  "YDA LAW OFFICE & Partners",
  getProjectAssets("yda-law-office", "Lawyer"),
  "technical"
);
const ydaAll = [...ydaClient, ...ydaLawyer, ...ydaAdmin];

const greenstepsImages = formatImageItems(
  "GreenSteps",
  getProjectAssets("greensteps"),
  "technical"
);

const pandyndyImages = formatImageItems(
  "PANDYNDY STUDIO",
  getProjectAssets("pandyndy-studio"),
  "technical"
);

const wifiCarImages = formatImageItems(
  "WiFi Controlled Car",
  getProjectAssets("wifi-controlled-car"),
  "technical"
);

const cosplayImages = formatImageItems(
  "Cosplay Photography",
  getProjectAssets("cosplay-photography"),
  "photography"
);

const stageImages = formatImageItems(
  "Stage Photography",
  getProjectAssets("stage-photography"),
  "photography"
);

const prewedImages = formatImageItems(
  "Pre-Wed Photography",
  getProjectAssets("pre-wed-photography"),
  "photography"
);

const streetImages = formatImageItems(
  "Street Photography",
  getProjectAssets("street-photography"),
  "photography"
);

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    slug: "yda-law-office",
    title: "YDA LAW OFFICE & Partners",
    kind: "technical",
    category: "AI-Powered Legal Consultation Platform",
    date: "June 2026",
    shortDescription:
      "Developed an AI-powered legal consultation platform featuring case analysis, lawyer recommendations, an open chatbot, and online consultation services.",
    technologies: ["React", "TypeScript", "Supabase", "Google Gemini"],
    thumbnail: pickThumbnail("yda-law-office", ydaAll),
    coverImage: pickThumbnail("yda-law-office", ydaAll),
    overview:
      "YDA LAW OFFICE & Partners is a multi-role legal consultation web platform built to connect clients, legal practitioners, and platform administrators inside one unified workflow. The platform integrates Google Gemini for AI-assisted case analysis, lawyer matching, and an open legal chatbot alongside online consultation booking and session tools.",
    purpose:
      "Streamline early-stage legal triage and online legal consultation by combining automated case analysis and lawyer recommendations with structured scheduling, document organization, and consultation sessions.",
    opportunity:
      "Prospective legal clients often struggle to identify which legal specialization matches their case before booking a consultation, while lawyers and administrators need dedicated views to manage verification, schedules, payments, and case history.",
    implementationSummary:
      "Architected with React and TypeScript on the front end, Supabase for backend data and authentication flows, and Google Gemini for case analysis, open chatbot interactions, and lawyer recommendation logic. The interface is organized into three role-specific experiences: Admin (8 views), Client (14 views), and Lawyer (10 views).",
    images: ydaAll,
    interfaceGroups: [
      {
        id: "client",
        title: "Client Interface",
        description:
          "End-user legal workflow covering AI case analysis, open chatbot assistance, lawyer discovery and recommendations, consultation booking, case documents, payments, audio/video sessions, and post-session ratings.",
        images: ydaClient,
      },
      {
        id: "lawyer",
        title: "Lawyer Interface",
        description:
          "Practitioner workspace featuring dashboard overviews, client lists, consultation schedules, active audio/video sessions, payment verification, earnings tracking, case history, and profile management.",
        images: ydaLawyer,
      },
      {
        id: "admin",
        title: "Admin Interface",
        description:
          "Operations console for platform oversight, lawyer verification, case categories, case history logs, payment tracking, review moderation, and practitioner statistics.",
        images: ydaAdmin,
      },
    ],
  },
  {
    index: "02",
    slug: "greensteps",
    title: "GreenSteps",
    kind: "technical",
    category: "Environmental Community Web Platform",
    date: "June 2025",
    shortDescription:
      "Developed a web-based environmental community platform featuring activity sharing, eco-friendly missions, reward points, contributor rankings, and educational articles.",
    technologies: ["Next.js", "React", "TypeScript"],
    thumbnail: pickThumbnail("greensteps", greenstepsImages),
    coverImage: pickThumbnail("greensteps", greenstepsImages),
    overview:
      "GreenSteps is a web-based environmental community platform designed to encourage everyday sustainability through shared community participation, structured eco-friendly missions, and accessible educational resources.",
    purpose:
      "Give community members a central digital space to log environmental activities, complete guided eco-missions, earn reward points, view contributor rankings, and read environmental articles.",
    opportunity:
      "Sustaining participation in environmental initiatives benefits from visible community progress, mission-based structure, and recognition mechanisms such as points and contributor leaderboards.",
    implementationSummary:
      "Built with Next.js, React, and TypeScript across a responsive desktop web interface, organizing mission discovery, community activity sharing, contributor rankings, and educational content into clear interactive views.",
    images: greenstepsImages,
    showcaseVideo: {
      src: "/videos/greensteps-showcase.mp4",
      poster: pickThumbnail("greensteps", greenstepsImages).publicPath,
      caption: "GreenSteps Showcase Video",
      label: "Video Showcase · MP4",
    },
  },
  {
    index: "03",
    slug: "pandyndy-studio",
    title: "PANDYNDY STUDIO",
    kind: "technical",
    category: "E-Commerce Clothing Website Prototype",
    date: "December 2024",
    shortDescription:
      "Developed a front-end clothing e-commerce website featuring product catalogs, product details, checkout interfaces, customer chat, and user profiles.",
    technologies: ["HTML", "CSS", "Bootstrap"],
    thumbnail: pickThumbnail("pandyndy-studio", pandyndyImages),
    coverImage: pickThumbnail("pandyndy-studio", pandyndyImages),
    overview:
      "PANDYNDY STUDIO is a front-end e-commerce clothing website prototype showcasing a structured storefront flow from apparel browsing to checkout and account management.",
    purpose:
      "Design and implement a clean, functional apparel shopping prototype that connects product discovery, detailed item views, checkout screens, direct customer chat, and user profiles.",
    implementationSummary:
      "Built as a front-end prototype using semantic HTML, custom CSS styling, and Bootstrap grid and UI components across catalog, product detail, checkout, customer chat, and profile pages.",
    images: pandyndyImages,
  },
  {
    index: "04",
    slug: "wifi-controlled-car",
    title: "WiFi Controlled Car",
    kind: "technical",
    category: "IoT-Based Smart Car Using NodeMCU ESP8266",
    date: "January 2024",
    shortDescription:
      "Built a four-wheel robotic car controlled remotely through WiFi using NodeMCU ESP8266, an L298N motor driver, and Blynk, with mobile-based direction and speed controls.",
    technologies: ["NodeMCU ESP8266", "L298N", "Blynk", "IoT"],
    thumbnail: pickThumbnail("wifi-controlled-car", wifiCarImages),
    coverImage: pickThumbnail("wifi-controlled-car", wifiCarImages),
    overview:
      "A four-wheel robotic vehicle prototype controlled wirelessly over WiFi, combining embedded microcontroller hardware with a mobile control interface.",
    purpose:
      "Demonstrate practical wireless hardware control by integrating microcontroller networking, dual H-bridge motor actuation, and real-time mobile input for direction and speed adjustments.",
    implementationSummary:
      "Assembled on a four-wheel chassis powered by a NodeMCU ESP8266 microcontroller wired to an L298N motor driver, paired with a Blynk mobile interface for wireless directional steering and speed control over WiFi.",
    images: wifiCarImages,
  },
  {
    index: "05",
    slug: "cosplay-photography",
    title: "Cosplay Photography",
    kind: "photography",
    category: "Photography Collection",
    shortDescription:
      "Character portrait and costume documentation series focused on framing, lighting contrast, and subject presence.",
    technologies: ["Adobe Lightroom", "Adobe Photoshop"],
    thumbnail: pickThumbnail("cosplay-photography", cosplayImages),
    secondaryThumbnail: cosplayImages[1],
    coverImage: pickThumbnail("cosplay-photography", cosplayImages),
    overview:
      "A curated collection of 21 cosplay portraits capturing costume craftsmanship, character expression, and intentional lighting balance across indoor and outdoor settings.",
    purpose:
      "Document character styling and visual storytelling through portrait framing and post-processing color discipline.",
    implementationSummary:
      "Photographed across mixed natural and ambient lighting environments and finished in Adobe Lightroom and Adobe Photoshop for tone and color consistency.",
    images: cosplayImages,
  },
  {
    index: "06",
    slug: "stage-photography",
    title: "Stage Photography",
    kind: "photography",
    category: "Photography Collection",
    shortDescription:
      "Live performance and stage documentation capturing movement, dramatic lighting, and atmospheric moments.",
    technologies: ["Adobe Lightroom", "Adobe Photoshop"],
    thumbnail: pickThumbnail("stage-photography", stageImages),
    secondaryThumbnail: stageImages[1],
    coverImage: pickThumbnail("stage-photography", stageImages),
    overview:
      "A collection of 10 stage photographs documenting live performances, stage lighting dynamics, and expressive motion in real time.",
    purpose:
      "Preserve the energy and atmosphere of live stage moments under fast-changing lighting conditions.",
    implementationSummary:
      "Captured live in mixed horizontal and vertical compositions and graded in Adobe Lightroom and Adobe Photoshop to preserve highlight detail and stage contrast.",
    images: stageImages,
  },
  {
    index: "07",
    slug: "pre-wed-photography",
    title: "Pre-Wed Photography",
    kind: "photography",
    category: "Photography Collection",
    shortDescription:
      "Editorial couple portraiture exploring natural light, calm composition, and visual storytelling.",
    technologies: ["Adobe Lightroom", "Adobe Photoshop"],
    thumbnail: pickThumbnail("pre-wed-photography", prewedImages),
    secondaryThumbnail: prewedImages[0],
    coverImage: pickThumbnail("pre-wed-photography", prewedImages),
    overview:
      "An 8-frame couple portraiture series composed around natural light, relaxed framing, and quiet environmental balance.",
    purpose:
      "Create timeless, understated couple imagery that lets emotion and composition lead without heavy visual clutter.",
    implementationSummary:
      "Shot primarily in portrait orientation with a wide landscape anchor frame, color-balanced in Adobe Lightroom and Adobe Photoshop.",
    images: prewedImages,
  },
  {
    index: "08",
    slug: "street-photography",
    title: "Street Photography",
    kind: "photography",
    category: "Photography Collection",
    shortDescription:
      "Candid urban frames observing everyday light, shadow, geometry, and fleeting human moments.",
    technologies: ["Adobe Lightroom", "Adobe Photoshop"],
    thumbnail: pickThumbnail("street-photography", streetImages),
    secondaryThumbnail: streetImages[2],
    coverImage: pickThumbnail("street-photography", streetImages),
    overview:
      "A 5-frame vertical street photography series focused on urban atmosphere, architectural lines, and unscripted moments.",
    purpose:
      "Practice observational visual storytelling and disciplined vertical framing in everyday public spaces.",
    implementationSummary:
      "Composed exclusively in 2:3 vertical framing and toned in Adobe Lightroom and Adobe Photoshop.",
    images: streetImages,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const idx = PROJECTS.findIndex((project) => project.slug === slug);
  const safeIndex = idx === -1 ? 0 : idx;
  const prev = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIndex + 1) % PROJECTS.length];
  return { prev, next };
}
