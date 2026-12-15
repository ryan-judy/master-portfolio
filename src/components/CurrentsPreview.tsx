"use client";

import { useState } from "react";

type MediaTab = "Watching" | "Reading" | "Listening" | "Playing";

type ItemTone = "active" | "done" | "queued";

interface RotationItem {
  title: string;
  meta: string;
  status: string;
  tone: ItemTone;
  note?: string;
}

const ROTATION: Record<MediaTab, RotationItem[]> = {
  Watching: [
    {
      title: "Mad Men",
      meta: "AMC · Rewatch",
      status: "In progress",
      tone: "active",
    },
    {
      title: "The Murder of JonBenét Ramsey",
      meta: "Netflix",
      status: "Finished",
      tone: "done",
    },
    {
      title: "Dune: Prophecy",
      meta: "HBO / Max",
      status: "Up next",
      tone: "queued",
    },
  ],
  Reading: [
    {
      title: "Public Access Afterworld",
      meta: "Jane Schoenbrun · Novel",
      status: "Reading",
      tone: "active",
      note: "Speculative horror/mystery from the filmmaker behind I Saw the TV Glow.",
    },
  ],
  Listening: [
    {
      title: "Lost Weekend",
      meta: "Phoebe Bridgers · Album",
      status: "On rotation",
      tone: "active",
    },
    {
      title: "Brennan Wedl",
      meta: "Brennan Wedl · Album",
      status: "On rotation",
      tone: "active",
    },
    {
      title: "Worst Christmas Ever!",
      meta: "Sufjan Stevens · Holiday",
      status: "Seasonal spin",
      tone: "done",
    },
  ],
  Playing: [
    {
      title: "GTA VI",
      meta: "Rockstar Games",
      status: "Playing",
      tone: "active",
    },
    {
      title: "Onimusha: Way of the Sword",
      meta: "Capcom",
      status: "Playing",
      tone: "active",
    },
    {
      title: "The Witcher 3: Wild Hunt",
      meta: "CD Projekt Red",
      status: "Playing",
      tone: "active",
    },
  ],
};

const TABS: MediaTab[] = ["Watching", "Reading", "Listening", "Playing"];

function dotClassForTone(tone: ItemTone): string {
  if (tone === "done") return "bg-forest";
  if (tone === "active") return "bg-accent";
  return "bg-rule-strong";
}

export function CurrentsPreview() {
  const [activeTab, setActiveTab] = useState<MediaTab>("Watching");
  const items = ROTATION[activeTab];

  return (
    <div className="flex h-full flex-col justify-between bg-paper-soft/65 p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-forest"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
              Currently in Rotation
            </span>
          </div>
          <span className="font-mono text-[10px] text-ink-muted">
            Tracked in Currents
          </span>
        </div>

        {/* Media Type Tabs */}
        <div
          role="tablist"
          aria-label="What Ryan is watching, reading, listening to, and playing"
          className="grid grid-cols-4 border border-rule bg-paper-bright"
        >
          {TABS.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`border-r border-rule py-2 text-center font-mono text-[10px] uppercase tracking-[0.06em] transition-colors last:border-r-0 ${
                  isActive
                    ? "bg-ink text-paper"
                    : "text-ink-muted hover:bg-paper-soft hover:text-ink"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Dynamic Personal Media List */}
        <ul className="mt-3.5 space-y-2.5">
          {items.map((item) => (
            <li
              key={item.title}
              className="border border-rule bg-paper-bright px-3.5 py-3 transition-colors hover:border-rule-strong"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClassForTone(
                      item.tone
                    )}`}
                    aria-hidden="true"
                  />
                  <p className="truncate text-sm font-medium text-ink">
                    {item.title}
                  </p>
                </div>
                <span className="shrink-0 border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                  {item.status}
                </span>
              </div>
              <p className="mt-1 pl-3.5 text-xs text-ink-muted">{item.meta}</p>
              {item.note && (
                <p className="mt-2 border-t border-rule/70 pt-2 pl-3.5 text-xs leading-relaxed text-ink-secondary">
                  {item.note}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-rule pt-3 font-mono text-[10px] text-ink-muted">
        <span>What I&apos;m into right now</span>
        <span>Click tabs to browse</span>
      </div>
    </div>
  );
}
