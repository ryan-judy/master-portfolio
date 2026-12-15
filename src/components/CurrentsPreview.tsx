"use client";

import { useState } from "react";

type MediaTab = "Watching" | "Reading" | "Listening" | "Playing";

interface SampleMediaItem {
  title: string;
  creator: string;
  progress: number;
  status: string;
}

const SAMPLE_MEDIA: Record<MediaTab, SampleMediaItem[]> = {
  Watching: [
    { title: "Severance (S2)", creator: "Apple TV+", progress: 75, status: "Ep 6 / 8" },
    { title: "Andor (S2)", creator: "Disney+", progress: 100, status: "Finished" },
    { title: "Slow Horses", creator: "Apple TV+", progress: 40, status: "In queue" },
  ],
  Reading: [
    { title: "The Design of Everyday Things", creator: "Don Norman", progress: 85, status: "Ch 6" },
    { title: "Thinking in Systems", creator: "Donella Meadows", progress: 50, status: "Halfway" },
    { title: "Shape Up", creator: "Ryan Singer", progress: 100, status: "Finished" },
  ],
  Listening: [
    { title: "Acquired: NVIDIA", creator: "Podcast", progress: 65, status: "2h 14m" },
    { title: "Syntax.fm", creator: "Web Dev Podcast", progress: 100, status: "Weekly" },
    { title: "Khruangbin: A LA SALA", creator: "Album", progress: 100, status: "On rotation" },
  ],
  Playing: [
    { title: "Hades II", creator: "Supergiant Games", progress: 60, status: "In progress" },
    { title: "Balatro", creator: "LocalThunk", progress: 90, status: "Endless" },
    { title: "Zelda: Tears of the Kingdom", creator: "Nintendo", progress: 100, status: "Completed" },
  ],
};

const TABS: MediaTab[] = ["Watching", "Reading", "Listening", "Playing"];

export function CurrentsPreview() {
  const [activeTab, setActiveTab] = useState<MediaTab>("Watching");
  const items = SAMPLE_MEDIA[activeTab];

  return (
    <div className="flex h-full flex-col justify-between bg-paper-soft/65 p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Interactive UI Preview
          </span>
          <span className="font-mono text-[10px] text-forest">
            4 media streams
          </span>
        </div>

        {/* Media Type Tabs */}
        <div
          role="tablist"
          aria-label="Currents media categories"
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

        {/* Dynamic Media List */}
        <ul className="mt-3.5 space-y-2.5">
          {items.map((item) => (
            <li
              key={item.title}
              className="border border-rule bg-paper-bright px-3.5 py-2.5 transition-colors hover:border-rule-strong"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="truncate text-sm font-medium text-ink">
                  {item.title}
                </p>
                <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink-muted">
                  {item.status}
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <span className="text-xs text-ink-muted">{item.creator}</span>
                <div className="h-1 w-24 overflow-hidden bg-paper-soft">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${item.progress}%`,
                      backgroundColor:
                        item.progress === 100 ? "#2F5D46" : "#B23A24",
                    }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-rule pt-3 font-mono text-[10px] text-ink-muted">
        <span>Unified Queue · React + Full-Stack</span>
        <span>Click tabs to explore</span>
      </div>
    </div>
  );
}
