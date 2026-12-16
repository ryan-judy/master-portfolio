"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PASSION_PROJECTS, PROJECTS, SITE } from "@/data/portfolio";
import { ArrowUpRight } from "@/components/Icons";

interface CommandItem {
  id: string;
  group: "Sections" | "Selected Work" | "Links";
  label: string;
  subtitle: string;
  href: string;
  external?: boolean;
}

const COMMAND_ITEMS: CommandItem[] = [
  { id: "sec-top", group: "Sections", label: "Overview", subtitle: "Top of page & introduction", href: "#top" },
  { id: "sec-work", group: "Sections", label: "Selected Work", subtitle: "Websites & user experiences", href: "#work" },
  { id: "sec-passion", group: "Sections", label: "Passion Projects", subtitle: "Currents app & A Campus Tale game", href: "#passion-projects" },
  { id: "sec-exp", group: "Sections", label: "Experience & Education", subtitle: "2014-Present career ledger", href: "#experience" },
  { id: "sec-cap", group: "Sections", label: "Capabilities", subtitle: "Interactive strategy, MarTech & web matrix", href: "#capabilities" },
  { id: "sec-about", group: "Sections", label: "About", subtitle: "Background & perspective", href: "#about" },
  { id: "sec-contact", group: "Sections", label: "Contact", subtitle: "Start a conversation", href: "#contact" },
  ...PASSION_PROJECTS.map((p) => ({
    id: `passion-${p.id}`,
    group: "Selected Work" as const,
    label: p.title,
    subtitle: `${p.sector}${p.domain ? ` · ${p.domain}` : ` · ${p.status}`}`,
    href: p.url ?? "#passion-projects",
    external: Boolean(p.url),
  })),
  ...PROJECTS.map((p) => ({
    id: `proj-${p.id}`,
    group: "Selected Work" as const,
    label: p.title,
    subtitle: `${p.organization} · ${p.domain}`,
    href: p.url,
    external: true,
  })),
  {
    id: "link-linkedin",
    group: "Links",
    label: "LinkedIn Profile",
    subtitle: SITE.linkedinDisplay,
    href: SITE.linkedin,
    external: true,
  },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_ITEMS;
    return COMMAND_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        const item = filtered[activeIndex];
        onClose();
        if (item.external) {
          window.open(item.href, "_blank", "noopener,noreferrer");
        } else {
          const target = document.querySelector(item.href);
          target?.scrollIntoView({ behavior: "smooth" });
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-20 backdrop-blur-[2px] sm:pt-28"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border border-ink bg-paper-bright shadow-[8px_8px_0_0_rgba(23,22,20,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5">
          <span className="font-mono text-xs text-accent">/</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or link..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="border border-rule px-1.5 py-0.5 font-mono text-[10px] uppercase text-ink-muted hover:border-ink hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-rule/70">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-ink-muted">
              No matches for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => onClose()}
                  className={`flex items-center justify-between gap-4 px-4 py-3 transition-colors ${
                    isSelected ? "bg-ink text-paper" : "text-ink hover:bg-paper-soft"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                          isSelected ? "text-paper/70" : "text-ink-muted"
                        }`}
                      >
                        {item.group}
                      </span>
                      <span className="truncate text-sm font-medium">
                        {item.label}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 truncate text-xs ${
                        isSelected ? "text-paper/75" : "text-ink-muted"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                  {item.external ? (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <span className="font-mono text-[10px] uppercase opacity-60">
                      ↵
                    </span>
                  )}
                </a>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-rule bg-paper-soft/70 px-4 py-2 font-mono text-[10px] text-ink-muted">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>ryan-judy.com</span>
        </div>
      </div>
    </div>
  );
}
