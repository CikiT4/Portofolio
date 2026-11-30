import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_PROFILE } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_PROFILE.fullName} — Computer Science Student / Full Stack Developer`,
  description: SITE_PROFILE.hero.introduction,
  keywords: [
    "Hayden Novariyo Wira Alfisyahr",
    "Full Stack Developer",
    "Computer Science Student",
    "BINUS University Malang",
    "Next.js",
    "React",
    "TypeScript",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[#F7F7F5] text-[#171717] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#171717] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-wider focus:text-[#F7F7F5]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
