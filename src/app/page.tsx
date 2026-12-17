import Image from "next/image";
import { Header } from "@/components/Header";
import { BrandMark } from "@/components/BrandMark";
import { SelectedWork } from "@/components/SelectedWork";
import { CapabilitiesMatrix } from "@/components/CapabilitiesMatrix";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { ArrowDown, ArrowUp, ArrowUpRight } from "@/components/Icons";
import {
  ABOUT,
  EDUCATION,
  EXPERIENCE,
  HERO,
  SITE,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header />

      <main>
        {/* Hero Masthead */}
        <section className="architectural-grid relative overflow-x-clip border-b border-rule pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {HERO.eyebrow}
                </p>

                <h1 className="mt-5 font-serif text-[2.55rem] leading-[1.05] font-normal tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.95rem]">
                  {HERO.headlineStart}{" "}
                  <em className="italic">{HERO.headlineItalic}</em>{" "}
                  {HERO.headlineEnd}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {HERO.lead}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center bg-ink px-5 py-3 text-sm font-medium text-paper transition-all hover:-translate-y-0.5 hover:bg-accent hover:shadow-[3px_3px_0_0_#171614]"
                  >
                    Start a conversation
                  </a>
                  <a
                    href="#work"
                    className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-ink"
                  >
                    Selected work
                    <ArrowDown className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Editorial Framed Portrait */}
              <div className="flex justify-start lg:col-span-4 lg:justify-end">
                <figure className="w-56 border border-ink bg-paper-bright p-2 shadow-[6px_6px_0_0_#171614] sm:w-64 lg:w-[276px]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-soft">
                    <Image
                      src="/ryan-judy-headshot.jpg"
                      alt="Ryan Judy"
                      fill
                      priority
                      sizes="(min-width: 1024px) 276px, (min-width: 640px) 256px, 224px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between gap-2 px-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-forest"
                        aria-hidden="true"
                      />
                      {SITE.name}
                    </span>
                    <span>Columbus, OH</span>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Full-Width 4-Column Ruled Dossier */}
            <dl className="mt-12 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
              {HERO.dossier.slice(0, 4).map((item) => (
                <div key={item.label} className="bg-paper-bright px-4 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 01 / Selected Work */}
        <SelectedWork />

        {/* 02 / Experience & Education (Sticky Left Rail) */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-rule py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Sticky Left Column */}
              <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  02 / Experience
                </p>
                <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                  A decade across fintech, higher education, and agency teams.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  A decade focused on websites and user experiences, from
                  launching real estate sites and governing osu.edu to
                  supporting enterprise customer platforms at Bread Financial.
                </p>

                {/* Education Compact Block */}
                <div className="mt-10 border-t border-rule pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Education &amp; Training
                  </p>
                  <div className="mt-4 space-y-5">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.institution}
                        className="border-l-2 border-rule pl-4 transition-colors hover:border-accent"
                      >
                        <p className="font-mono text-[11px] tabular-nums text-ink-muted">
                          {edu.period}
                        </p>
                        <h3 className="mt-0.5 font-serif text-lg font-normal text-ink">
                          {edu.institution}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                          {edu.credential}
                          {edu.note ? ` · ${edu.note}` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Experience Ledger */}
              <div className="space-y-4 lg:col-span-8">
                {EXPERIENCE.map((item, idx) => (
                  <Reveal key={`${item.company}-${item.period}`} delayMs={idx * 55}>
                    <article className="group relative border border-rule bg-paper-bright p-6 transition-all duration-200 hover:border-ink hover:shadow-[4px_4px_0_0_#171614] sm:p-7">
                      <span
                        aria-hidden="true"
                        className="absolute top-0 bottom-0 left-0 w-[3px] bg-transparent transition-colors group-hover:bg-accent"
                      />

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-medium text-ink">
                          {item.company}
                        </p>
                        <div className="flex items-center gap-2">
                          {item.current && (
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-forest">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-forest"
                                aria-hidden="true"
                              />
                              Current
                            </span>
                          )}
                          <span className="font-mono text-xs tabular-nums text-ink-muted">
                            {item.period}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-ink">
                        {item.role}
                      </h3>

                      <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-rule/80 pt-4">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="border border-rule bg-paper px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03 / Interactive Capabilities Matrix */}
        <CapabilitiesMatrix />

        {/* 04 / About */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-rule py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                04 / {ABOUT.eyebrow}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <h2 className="font-serif text-3xl leading-[1.18] font-normal tracking-tight text-ink sm:text-[2.25rem]">
                    {ABOUT.pullQuote}
                  </h2>
                  <div className="mt-8 flex flex-wrap gap-6 text-sm">
                    <a
                      href={SITE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1.5 font-medium text-ink"
                    >
                      LinkedIn profile
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="space-y-5 text-[16px] leading-[1.72] text-ink-secondary lg:col-span-7">
                  {ABOUT.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 05 / Contact */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-rule bg-paper-soft/55 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    05 / Contact
                  </p>
                  <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink sm:text-[2.75rem]">
                    Let&apos;s work together.
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
                    Whether you&apos;re redesigning a website, rethinking a user
                    experience, untangling web governance, or connecting
                    marketing technology across teams, send a note and
                    let&apos;s talk.
                  </p>

                  <dl className="mt-8 divide-y divide-rule border-t border-b border-rule text-sm">
                    <div className="grid grid-cols-12 py-3.5">
                      <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        Location
                      </dt>
                      <dd className="col-span-8 text-ink">{SITE.location}</dd>
                    </div>
                    <div className="grid grid-cols-12 py-3.5">
                      <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        LinkedIn
                      </dt>
                      <dd className="col-span-8">
                        <a
                          href={SITE.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link inline-flex items-center gap-1 text-ink"
                        >
                          {SITE.linkedinDisplay}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </dd>
                    </div>
                    <div className="grid grid-cols-12 py-3.5">
                      <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        Status
                      </dt>
                      <dd className="col-span-8 text-ink">{SITE.availability}</dd>
                    </div>
                  </dl>
                </div>

                <div className="border border-rule bg-paper-bright p-6 sm:p-8 lg:col-span-7">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer / Colophon */}
      <footer className="border-t border-rule bg-paper py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
            <span className="inline-flex items-center gap-2">
              <BrandMark className="h-6 w-6 shrink-0" />
              <span className="font-serif text-base font-medium text-ink">
                Ryan <span className="italic font-normal">Judy</span>
              </span>
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              © {SITE.copyrightYear} · {SITE.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-ink-muted">
            <a href="#work" className="transition-colors hover:text-ink">
              Work
            </a>
            <a href="#experience" className="transition-colors hover:text-ink">
              Experience
            </a>
            <a
              href="#capabilities"
              className="transition-colors hover:text-ink"
            >
              Capabilities
            </a>
            <a href="#about" className="transition-colors hover:text-ink">
              About
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-mono uppercase tracking-[0.1em] text-ink transition-colors hover:text-accent"
            >
              Top
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
