"use client";

import { useState } from "react";
import { CAPABILITIES } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

type CompanyLens =
  | "All"
  | "Bread Financial"
  | "Ohio State"
  | "CrossCountry Mortgage"
  | "Antenna Group";

const LENSES: CompanyLens[] = [
  "All",
  "Bread Financial",
  "Ohio State",
  "CrossCountry Mortgage",
  "Antenna Group",
];

// Maps each organization lens strictly to capabilities verified for that role
const LENS_SKILLS: Record<Exclude<CompanyLens, "All">, Set<string>> = {
  "Bread Financial": new Set([
    "Digital Strategy",
    "Web Governance",
    "Content Strategy",
    "SEO / AEO / GEO",
    "Workflow & Sprint Ops",
    "Data & Analytics",
    "Adobe Experience Manager (AEM)",
    "Adobe Experience Platform (AEP)",
    "Salesforce Marketing Cloud",
    "Adobe Workfront",
    "Jira",
    "Google Analytics 4 & GTM",
    "Adobe Brand Visibility (LLM Optimizer)",
    "Adobe Agentic AI",
    "Accessibility (WCAG)",
    "GraphQL",
    "REST APIs",
  ]),
  "Ohio State": new Set([
    "Digital Strategy",
    "Website & Audience Research",
    "Web Governance",
    "UX Strategy",
    "Content Strategy",
    "Information Architecture",
    "Design System Governance",
    "SEO / AEO / GEO",
    "Technical & Local SEO",
    "Conversion Optimization",
    "A/B Testing & Personalization",
    "Paid Media & Attribution",
    "Campaign Management",
    "Data & Analytics",
    "Drupal & Acquia",
    "Google Analytics 4 & GTM",
    "AB Tasty",
    "BrightEdge",
    "SEMrush",
    "Google Search Console",
    "Accessibility (WCAG)",
    "Google Ads",
  ]),
  "CrossCountry Mortgage": new Set([
    "Digital Strategy",
    "UX Strategy",
    "Content Strategy",
    "Information Architecture",
    "Technical & Local SEO",
    "Conversion Optimization",
    "Paid Media & Attribution",
    "Inbound & Email Marketing",
    "Campaign Management",
    "Marketing Automation",
    "CRM Strategy",
    "Audience Segmentation",
    "Data & Analytics",
    "Kentico",
    "Salesforce",
    "Google Analytics 4 & GTM",
    "SEMrush",
    "Google Search Console",
    "Google Ads",
    "Meta Business Suite",
    "HTML5 & Semantic Markup",
    "CSS3 & Responsive Design",
    "JavaScript",
  ]),
  "Antenna Group": new Set([
    "Digital Strategy",
    "Website & Audience Research",
    "UX Strategy",
    "Content Strategy",
    "Information Architecture",
    "Conversion Optimization",
    "Inbound & Email Marketing",
    "Data & Analytics",
    "WordPress",
    "HubSpot",
    "Google Analytics 4 & GTM",
    "SEMrush",
    "Google Search Console",
    "HTML5 & Semantic Markup",
    "CSS3 & Responsive Design",
    "JavaScript",
    "Accessibility (WCAG)",
    "Figma, Sketch & InVision",
  ]),
};

export function CapabilitiesMatrix() {
  const [activeLens, setActiveLens] = useState<CompanyLens>("All");

  const isHighlighted = (skill: string) => {
    if (activeLens === "All") return true;
    return LENS_SKILLS[activeLens].has(skill);
  };

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-t border-rule bg-paper-soft/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                03 / Capabilities
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                Strategy, enterprise platforms, and the code underneath.
              </h2>
            </div>

            <div className="flex flex-col gap-2 lg:items-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                Highlight stack by organization
              </span>
              <div
                role="tablist"
                aria-label="Highlight capabilities by organization"
                className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto"
              >
                {LENSES.map((lens) => {
                  const isActive = activeLens === lens;
                  return (
                    <button
                      key={lens}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLens(lens)}
                      className={`shrink-0 whitespace-nowrap border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                        isActive
                          ? "border-ink bg-ink text-paper"
                          : "border-rule bg-paper-bright text-ink-secondary hover:border-ink hover:text-ink"
                      }`}
                    >
                      {lens}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CAPABILITIES.map((column, colIdx) => (
            <Reveal key={column.index} delayMs={colIdx * 70}>
              <div className="flex h-full flex-col border border-rule bg-paper-bright p-6 sm:p-7">
                <div className="flex items-baseline justify-between border-b border-rule pb-4">
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-ink">
                    {column.title}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-accent">
                    {column.index}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {column.subtitle}
                </p>

                <div className="mt-6 space-y-6">
                  {column.groups.map((group) => (
                    <div key={group.label}>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                        {group.label}
                      </h4>
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => {
                          const active = isHighlighted(item);
                          const emphasized = activeLens !== "All" && active;
                          return (
                            <li
                              key={item}
                              className={`border px-2.5 py-1 text-xs transition-all duration-200 ${
                                emphasized
                                  ? "border-accent bg-paper font-medium text-ink shadow-[2px_2px_0_0_#B23A24]"
                                  : active
                                    ? "border-rule bg-paper text-ink"
                                    : "border-rule/60 bg-paper/40 text-ink-muted/45"
                              }`}
                            >
                              {item}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
