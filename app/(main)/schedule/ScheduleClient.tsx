"use client";

import { useState } from "react";

type Game = {
  _id: string;
  opponent: string;
  date: string;
  location?: string;
  isHome: boolean;
  gameType?: string;
  result?: string;
  notes?: string;
};

type Tab = { label: string; value: string };

function formatGameDate(dateStr: string) {
  const d = new Date(dateStr);
  return {
    day: d.toLocaleDateString("en-US", { weekday: "short" }),
    date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    time: d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
  };
}

export default function ScheduleClient({ games }: { games: Game[] }) {
  const TABS: Tab[] = [
    { label: "Varsity", value: "varsity" },
    { label: "JV", value: "jv" },
    { label: "L3", value: "l3" },
  ].filter((t) => games.some((g) => g.gameType === t.value));

  const [active, setActive] = useState(TABS[0]?.value ?? "varsity");
  const filtered = games.filter((g) => g.gameType === active);

  if (games.length === 0) {
    return <p className="font-barlow text-[#9E9E9E]">Schedule coming soon.</p>;
  }

  return (
    <div>
      {/* Tabs */}
      {TABS.length > 1 && (
        <div className="flex gap-1 mb-6 border-b border-[#e0e0e0]">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActive(tab.value)}
              className={`font-barlow font-semibold uppercase text-sm px-5 py-2.5 -mb-px border-b-2 transition-colors ${
                active === tab.value
                  ? "border-[#1B5E20] text-[#1B5E20]"
                  : "border-transparent text-[#9E9E9E] hover:text-[#111111]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Game rows */}
      {filtered.length === 0 ? (
        <p className="font-barlow text-[#9E9E9E]">No games scheduled yet.</p>
      ) : (
        <div className="divide-y divide-[#e0e0e0] border border-[#e0e0e0] rounded-xl overflow-hidden">
          {filtered.map((game) => {
            const { day, date, time } = formatGameDate(game.date);
            return (
              <div
                key={game._id}
                className="flex items-center gap-4 px-5 py-4 bg-white hover:bg-[#F5F0E4] transition-colors"
              >
                {/* Date */}
                <div className="flex-shrink-0 w-20">
                  <p className="font-barlow-condensed font-bold text-[#1B5E20] text-lg uppercase leading-none">
                    {date}
                  </p>
                  <p className="font-barlow text-[#9E9E9E] text-xs mt-0.5">
                    {day} · {time}
                  </p>
                </div>

                {/* Opponent */}
                <div className="flex-1 min-w-0">
                  <p className="font-barlow font-semibold text-[#111111] text-sm truncate">
                    {game.opponent}
                  </p>
                  {game.location && (
                    <p className="font-barlow text-[#9E9E9E] text-xs mt-0.5 truncate">
                      {game.location}
                    </p>
                  )}
                  {game.notes && (
                    <p className="font-barlow text-[#9E9E9E] text-xs mt-0.5 italic truncate">
                      {game.notes}
                    </p>
                  )}
                </div>

                {/* Badges + result */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className={`font-barlow font-semibold text-xs px-2 py-0.5 rounded ${
                      game.isHome
                        ? "bg-[#C8EFCA] text-[#1B5E20]"
                        : "bg-[#F5F0E4] text-[#4A4A4A]"
                    }`}
                  >
                    {game.isHome ? "Home" : "Away"}
                  </span>
                  {game.result && (
                    <span
                      className={`font-barlow font-semibold text-xs px-2 py-0.5 rounded ${
                        game.result.startsWith("W")
                          ? "bg-[#C8EFCA] text-[#1B5E20]"
                          : "bg-[#f5e4e4] text-[#9e2020]"
                      }`}
                    >
                      {game.result}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
