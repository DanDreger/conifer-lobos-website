"use client";

import { useState } from "react";

interface Minute {
  _id: string;
  title: string;
  date: string;
  file?: { asset?: { url?: string } };
}

function formatDate(dateStr: string) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function MinutesList({ minutes }: { minutes: Minute[] }) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? minutes : minutes.slice(0, 5);
  const hasMore = minutes.length > 5;

  if (minutes.length === 0) {
    return (
      <p className="font-barlow text-[#9E9E9E] text-sm">
        Minutes will be posted after each meeting.
      </p>
    );
  }

  return (
    <>
      <ul>
        {shown.map((m) => (
          <li
            key={m._id}
            className="flex items-center justify-between gap-4 py-3 border-b border-[#e0d8c8] last:border-0"
          >
            <div className="min-w-0">
              <p className="font-barlow font-semibold text-[#111111] text-sm leading-tight truncate">
                {m.title}
              </p>
              <p className="font-barlow text-[#9E9E9E] text-xs mt-0.5">
                {formatDate(m.date)}
              </p>
            </div>
            {m.file?.asset?.url ? (
              <a
                href={m.file.asset.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 font-barlow font-semibold text-xs uppercase text-[#1B5E20] hover:underline whitespace-nowrap"
              >
                Download →
              </a>
            ) : (
              <span className="flex-shrink-0 font-barlow text-xs text-[#c0b8a8] whitespace-nowrap">
                PDF pending
              </span>
            )}
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 font-barlow font-semibold text-xs uppercase text-[#1B5E20] hover:underline"
        >
          {expanded ? "Show less ↑" : `View all ${minutes.length} →`}
        </button>
      )}
    </>
  );
}
