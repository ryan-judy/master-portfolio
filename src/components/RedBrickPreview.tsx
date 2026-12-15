"use client";

import { useState } from "react";

type RedBrickTab = "Mechanics" | "Milestone 1" | "4-Year Arc";

interface PreviewEntry {
  title: string;
  tag: string;
  detail: string;
}

const DATA: Record<RedBrickTab, PreviewEntry[]> = {
  Mechanics: [
    {
      title: "Brick-Slide",
      tag: "Hold Space",
      detail:
        "Skim low across Athens bricks to slip under gaps and dodge projectiles.",
    },
    {
      title: "Pop-Leap",
      tag: "Release Space",
      detail:
        "Spring upward out of a slide over puddles, carts, or into a glide.",
    },
    {
      title: "Binder Swat",
      tag: "Left Click / J",
      detail:
        "Swing The Trapper Keeper to bat paper airplanes and flip switches.",
    },
    {
      title: "Umbrella Glide",
      tag: "Hold R-Click",
      detail:
        "Block projectiles or hold mid-air after a Pop-Leap to glide across drops.",
    },
  ],
  "Milestone 1": [
    {
      title: "James Hall",
      tag: "Opening",
      detail:
        "Move-in lobby with RA Madison, Bobcat ID keycard, and Room 225 puzzle.",
    },
    {
      title: "Boyd Dining Hall",
      tag: "Hub",
      detail:
        "Grab bagels (+2 Energy), meet Alex & Chelsea, and get the 1992 Campus Map.",
    },
    {
      title: "West Green",
      tag: "Overworld",
      detail:
        "Campus lore plaques, Lost Flyers quest, low-arch Golden Brick, and Campus Goose.",
    },
    {
      title: "Old Brick Hall",
      tag: "Dungeon 1",
      detail:
        "5-room Ellis Hall dungeon with AV cart plates, rolling chairs, and Trapper Keeper.",
    },
  ],
  "4-Year Arc": [
    {
      title: "Ch. 1 · Freshman",
      tag: "Dungeons 1–3",
      detail:
        "Move-in, Dorm, Old Brick Hall, College Green, Alden Library, and Quad Bash.",
    },
    {
      title: "Ch. 2 · Sophomore",
      tag: "Dungeons 4–6",
      detail:
        "Nighttime College Green, Court Street Uptown, Baker Center, and Bio Hall.",
    },
    {
      title: "Ch. 3 · Junior",
      tag: "Dungeons 7–9",
      detail:
        "Palmer Street off-campus house, The Union, and TV Studio / Media Hall.",
    },
    {
      title: "Ch. 4 · Senior",
      tag: "Dungeons 10–11",
      detail:
        "Full 1992 Athens map, The Ridges iron gate, Senioritis Aura, and Convo finale.",
    },
  ],
};

const TABS: RedBrickTab[] = ["Mechanics", "Milestone 1", "4-Year Arc"];

export function RedBrickPreview() {
  const [activeTab, setActiveTab] = useState<RedBrickTab>("Mechanics");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const entries = DATA[activeTab];

  const handleTabChange = (tab: RedBrickTab) => {
    setActiveTab(tab);
    setSelectedIndex(0);
  };

  return (
    <div className="flex h-full flex-col bg-paper">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-rule bg-paper-soft px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
            Red Brick · Design Preview
          </span>
        </div>
        <span className="font-mono text-[10px] text-ink-muted">
          1992 Athens Map
        </span>
      </div>

      {/* Category Switcher */}
      <div
        role="tablist"
        aria-label="Red Brick game overview tabs"
        className="grid grid-cols-3 border-b border-rule bg-paper-bright"
      >
        {TABS.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab)}
              className={`border-r border-rule px-2 py-2 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors last:border-r-0 ${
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

      {/* Interactive Card List (matches CurrentsPreview rhythm) */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 bg-paper/60 p-4">
        {entries.map((entry, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={entry.title}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`w-full border px-3.5 py-2.5 text-left transition-all ${
                isSelected
                  ? "border-ink bg-paper-bright shadow-[2px_2px_0_0_#171614]"
                  : "border-rule bg-paper-bright/85 hover:border-rule-strong hover:bg-paper-bright"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                      isSelected ? "bg-accent" : "bg-rule-strong"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate text-sm font-medium text-ink">
                    {entry.title}
                  </span>
                </div>
                <span className="shrink-0 border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                  {entry.tag}
                </span>
              </div>
              <p className="mt-1 pl-3.5 text-xs leading-relaxed text-ink-secondary">
                {entry.detail}
              </p>
            </button>
          );
        })}
      </div>

      {/* Footer Strip */}
      <div className="flex items-center justify-between gap-2 border-t border-rule bg-paper-soft/75 px-4 py-2.5 font-mono text-[10px] text-ink-muted">
        <span>1990s Athens, OH · 2.5D Pixel Art</span>
        <span>Click tabs to explore</span>
      </div>
    </div>
  );
}
