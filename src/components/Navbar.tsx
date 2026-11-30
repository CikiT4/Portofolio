"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";

const SECTION_IDS = ["home", "work", "about", "contact"] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isVisible, setIsVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setHasScrolled(currentY > 16);

      if (currentY <= 80) {
        setIsVisible(true);
      } else if (currentY > lastScrollY + 6) {
        setIsVisible(false);
        setMobileOpen(false);
      } else if (currentY < lastScrollY - 6) {
        setIsVisible(true);
      }
      lastScrollY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(pathname.startsWith("/work") ? "work" : "");
      return;
    }

    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [isHome, pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (!isHome) return;

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const id = href.slice(hashIndex + 1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `#${id}`);
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        hasScrolled
          ? "border-b border-[#E2E2DF] bg-[#F7F7F5]/95 backdrop-blur-xs"
          : "border-b border-transparent bg-[#F7F7F5]/90"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/#home")}
          className="group flex items-baseline gap-2 text-sm font-bold tracking-[-0.02em] text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
        >
          <span>HAYDEN NOVARIYO.</span>
          <span className="hidden font-mono text-[11px] font-normal uppercase tracking-widest text-[#858585] sm:inline">
            ID
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-1">
          {SITE_PROFILE.navigation.map((item, idx) => {
            const sectionKey = item.href.replace("/#", "");
            const isActive = activeSection === sectionKey;
            return (
              <div key={item.label} className="flex items-center">
                {idx > 0 && (
                  <span aria-hidden="true" className="px-2 text-xs text-[#C9C9C4]">
                    /
                  </span>
                )}
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-2 py-2 text-xs font-medium tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                    isActive
                      ? "text-[#171717]"
                      : "text-[#6E6E6E] hover:text-[#171717]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-2 bottom-1 h-px bg-[#171717] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center border border-[#E2E2DF] bg-[#F7F7F5] text-[#171717] transition-colors hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#E2E2DF] bg-[#F7F7F5] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#E2E2DF]">
            {SITE_PROFILE.navigation.map((item, idx) => {
              const sectionKey = item.href.replace("/#", "");
              const isActive = activeSection === sectionKey;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex min-h-[48px] items-center justify-between py-3 text-sm font-medium tracking-[0.12em] transition-colors ${
                      isActive ? "text-[#171717]" : "text-[#666666] hover:text-[#171717]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#858585]">
                      0{idx + 1}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
