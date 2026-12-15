"use client";

import { useState } from "react";
import {
  PASSION_PROJECTS,
  PROJECTS,
  type ProjectCategory,
} from "@/data/portfolio";
import { ArrowUpRight, MinusIcon, PlusIcon } from "@/components/Icons";
import { CurrentsPreview } from "@/components/CurrentsPreview";
import { Reveal } from "@/components/Reveal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Fintech",
  "Higher Ed",
  "Clean Energy",
];

function countForCategory(category: ProjectCategory): number {
  if (category === "All") return PROJECTS.length;
  return PROJECTS.filter((p) => p.category === category).length;
}

export function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-rule py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Header + Editorial Filter Tabs */}
        <Reveal>
          <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                01 / Selected Work
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                Websites and user experiences I&apos;ve worked on.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by sector"
              className="no-scrollbar flex shrink-0 flex-nowrap gap-x-5 overflow-x-auto border-b border-rule pb-px"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`-mb-px inline-flex shrink-0 items-baseline gap-1.5 whitespace-nowrap border-b-2 pb-2.5 text-sm transition-colors ${
                      isActive
                        ? "border-accent font-medium text-ink"
                        : "border-transparent text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span>{category}</span>
                    <span className="font-mono text-[10px] tabular-nums opacity-65">
                      {countForCategory(category)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Bento Case Grid */}
        {filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProjects.map((project, idx) => {
              const isExpanded = expandedId === project.id;
              const isFlagshipWide = activeCategory === "All" && idx === 0;

              return (
                <Reveal
                  key={project.id}
                  delayMs={Math.min(idx * 65, 220)}
                  className={isFlagshipWide ? "lg:col-span-2" : ""}
                >
                  <article className="group flex h-full flex-col justify-between border border-rule bg-paper-bright transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-[4px_4px_0_0_#171614]">
                    <div>
                      {/* Bespoke Brand-Toned Architectural Plate Header */}
                      <div
                        className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3 sm:px-6"
                        style={{
                          borderTopWidth: "3px",
                          borderTopColor: project.accentHex,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-medium tabular-nums text-accent">
                            {project.index}
                          </span>
                          <span className="text-xs font-medium text-ink">
                            {project.organization}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                          {project.sector} · {project.period}
                        </span>
                      </div>

                      {/* Main Card Body */}
                      <div
                        className={`p-5 sm:p-6 ${
                          isFlagshipWide
                            ? "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
                            : ""
                        }`}
                      >
                        <div className={isFlagshipWide ? "lg:col-span-8" : ""}>
                          <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-[1.75rem]">
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition-colors hover:text-accent"
                            >
                              {project.title}
                            </a>
                          </h3>
                          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                            {project.summary}
                          </p>
                        </div>

                        <div
                          className={
                            isFlagshipWide
                              ? "border-t border-rule pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
                              : "mt-5 border-t border-rule/80 pt-4"
                          }
                        >
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                            Scope &amp; Stack
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {project.scope.map((tag) => (
                              <span
                                key={tag}
                                className="border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Smooth Expandable Engagement Notes + Card Footer */}
                    <div>
                      <div
                        id={`brief-${project.id}`}
                        className="accordion-content"
                        data-open={isExpanded}
                      >
                        <div className="accordion-inner">
                          <div className="border-t border-rule bg-paper-soft/75 px-5 py-4 sm:px-6">
                            <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                              <div>
                                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                                  Role
                                </dt>
                                <dd className="mt-1 font-medium text-ink">
                                  {project.role}
                                </dd>
                              </div>
                              <div>
                                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                                  Primary Focus
                                </dt>
                                <dd className="mt-1 leading-relaxed text-ink-secondary">
                                  {project.focus}
                                </dd>
                              </div>
                            </dl>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-rule px-5 py-3.5 sm:px-6">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link editorial-link inline-flex min-w-0 items-center gap-1.5 text-sm font-medium text-ink"
                        >
                          <span className="truncate">
                            Visit {project.domain}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => toggleExpand(project.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`brief-${project.id}`}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-ink"
                        >
                          {isExpanded ? (
                            <>
                              Hide brief
                              <MinusIcon className="h-3 w-3" />
                            </>
                          ) : (
                            <>
                              Project brief
                              <PlusIcon className="h-3 w-3" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Dedicated Subsection: Passion Projects */}
        <div
          id="passion-projects"
          className="mt-20 scroll-mt-24 border-t border-rule pt-16 sm:mt-24 sm:pt-20"
        >
          <Reveal>
            <div className="flex flex-col gap-4 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  Passion Projects
                </p>
                <h3 className="mt-3 font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                  Apps, games, and side builds.
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
                Personal projects I build outside of day-to-day enterprise work
                to stay hands-on with code, product design, and interactive
                experiences.
              </p>
            </div>
          </Reveal>

          <div className="space-y-8">
            {PASSION_PROJECTS.map((project, idx) => {
              const hasRotationShelf = project.id === "currents";

              return (
                <Reveal key={project.id} delayMs={idx * 70}>
                  <article className="border border-rule bg-paper-bright transition-all hover:border-ink hover:shadow-[5px_5px_0_0_#171614]">
                    {hasRotationShelf ? (
                      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-rule">
                        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                              <span className="inline-flex items-center gap-2 text-forest">
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-forest"
                                  aria-hidden="true"
                                />
                                {project.status}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.organization}</span>
                              <span aria-hidden="true">·</span>
                              <span>{project.sector}</span>
                            </div>

                            <h4 className="mt-4 font-serif text-2xl font-normal tracking-tight text-ink sm:text-[2rem]">
                              {project.title}
                            </h4>

                            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                              {project.summary}
                            </p>

                            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-rule pt-5 text-sm sm:grid-cols-2">
                              <div>
                                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                                  Role
                                </dt>
                                <dd className="mt-1 text-ink">
                                  {project.role}
                                </dd>
                              </div>
                              <div>
                                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                                  Stack &amp; Focus
                                </dt>
                                <dd className="mt-1 text-ink-secondary">
                                  {project.scope.join(" · ")}
                                </dd>
                              </div>
                            </dl>
                          </div>

                          {project.url && (
                            <div className="mt-7 flex flex-wrap items-center gap-5">
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
                              >
                                Preview live app
                                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                              </a>
                              {project.domain && (
                                <span className="font-mono text-xs text-ink-muted">
                                  {project.domain}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="border-t border-rule lg:col-span-6 lg:border-t-0">
                          <CurrentsPreview />
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-rule">
                        <div className="p-6 sm:p-8 lg:col-span-8">
                          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                            <span className="inline-flex items-center gap-2 text-accent">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-accent"
                                aria-hidden="true"
                              />
                              {project.status}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.organization}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.sector}</span>
                          </div>

                          <h4 className="mt-4 font-serif text-2xl font-normal tracking-tight text-ink sm:text-[2rem]">
                            {project.title}
                          </h4>

                          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                            {project.summary}
                          </p>
                        </div>

                        <div className="flex flex-col justify-between gap-6 border-t border-rule bg-paper-soft/45 p-6 sm:p-8 lg:col-span-4 lg:border-t-0">
                          <div className="space-y-5">
                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                                Role
                              </p>
                              <p className="mt-1 text-sm text-ink">
                                {project.role}
                              </p>
                            </div>

                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                                Stack &amp; Focus
                              </p>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {project.scope.map((tag) => (
                                  <span
                                    key={tag}
                                    className="border border-rule bg-paper-bright px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {project.note && (
                            <p className="border-t border-rule pt-4 font-mono text-[11px] text-ink-muted">
                              {project.note}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
