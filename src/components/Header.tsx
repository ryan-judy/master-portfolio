"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";
import { BrandMark } from "@/components/BrandMark";
import { CommandPalette } from "@/components/CommandPalette";

const NAV_LINKS = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#capabilities", id: "capabilities", label: "Capabilities" },
  { href: "#about", id: "about", label: "About" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);
  const [columbusTime, setColumbusTime] = useState<string>("");

  // Live Columbus, Ohio clock (client-only to avoid SSR hydration mismatch)
  useEffect(() => {
    function updateClock() {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date());
        setColumbusTime(formatted);
      } catch {
        setColumbusTime("");
      }
    }
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // Reading progress bar + active section spy
  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <a
              href="#top"
              aria-label={`${SITE.name} home`}
              className="group inline-flex items-center gap-2.5"
            >
              <BrandMark className="h-8 w-8 shrink-0 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:shadow-[2px_2px_0_0_#B23A24]" />
              <span className="flex items-baseline gap-1 font-serif text-[1.22rem] leading-none tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                <span className="font-medium">Ryan</span>
                <span className="italic font-normal">Judy</span>
                <span
                  className="ml-0.5 inline-block h-1.5 w-1.5 bg-accent"
                  aria-hidden="true"
                />
              </span>
            </a>
            <span
              className="hidden h-4 w-px bg-rule lg:inline-block"
              aria-hidden="true"
            />
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted lg:inline">
              Columbus, OH{columbusTime ? ` · ${columbusTime} ET` : ""}
            </span>
          </div>

          <div className="hidden items-center gap-6 sm:flex">
            <nav aria-label="Primary" className="flex items-center gap-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative py-1 text-sm transition-colors ${
                      isActive
                        ? "font-medium text-ink"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick jump menu"
              className="inline-flex items-center gap-2 border border-rule bg-paper-bright px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <span>Jump</span>
              <kbd className="text-[10px] text-ink">⌘K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick jump menu"
              className="border border-rule bg-paper-bright px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted"
            >
              Jump
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="font-mono text-xs uppercase tracking-[0.12em] text-ink"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Razor-thin reading progress rail */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent"
        >
          <div
            className="h-full bg-accent transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-rule bg-paper-bright px-6 py-4 shadow-sm sm:hidden"
          >
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-1 text-base transition-colors ${
                      activeSection === link.id
                        ? "font-medium text-accent"
                        : "text-ink hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </>
  );
}
