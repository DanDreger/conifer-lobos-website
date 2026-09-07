import type { Metadata } from "next";
import Link from "next/link";
import PlayerEquipment from "@/components/shared/PlayerEquipment";
import CommunicationPolicy from "@/components/shared/CommunicationPolicy";
import { TOTAL_WEEKS } from "@/lib/program/winter-build";

export const metadata: Metadata = {
  title: "Player Info | Conifer Lobos Baseball",
  description:
    "Off-season development programs for Conifer Lobos players — pitcher throwing velocity, hitting power development, and a supplement for multi-sport athletes.",
  alternates: { canonical: "/player-info" },
};

const anchorNav = [
  { id: "pitcher-velocity", label: "Throwing Velocity" },
  { id: "hitting-power", label: "Hitting Power" },
  { id: "multi-sport", label: "Multi-Sport" },
  { id: "equipment", label: "Equipment" },
  { id: "communication", label: "Communication" },
];

type Program = {
  id: string;
  eyebrow: string;
  title: string;
  status: "live" | "coming";
  blurb: string;
  points: [string, string][];
  href?: string;
};

const programs: Program[] = [
  {
    id: "pitcher-velocity",
    eyebrow: "The Winter Build",
    title: "Pitcher Throwing Velocity Program",
    status: "live",
    blurb: `A ${TOTAL_WEEKS}-week off-season program that puts throwing and lifting in one calendar. Open the day, do what it says, in the order it says — warm-up, plyo drills, long toss, weighted balls, arm recovery, lift. Every movement links to a verified demo video, so nobody has to guess what a drill looks like.`,
    points: [
      ["Built to finish", "Designed so a player who only gets 12 of the 16 weeks still completes the on-ramp, a full velocity block, and a retest — and leaves with a number."],
      ["Screened before you start", "Three movement screens gate entry. Fail two and you don't begin until you've done the correctives."],
      ["Short weeks planned for", "A whole section on what to keep when you only get three days instead of six. A 3-day week is not a compressed 5-day week."],
    ],
    href: "/player-info/pitcher-velocity-program",
  },
  {
    id: "hitting-power",
    eyebrow: "In development",
    title: "Hitting Power Development Program",
    status: "coming",
    blurb:
      "An off-season program for hitters built on the same principle as the throwing program: rotational power is trained, not wished for. Bat speed work, med ball and plyo sequencing, and a strength block that supports it — laid out day by day so a player knows exactly what today is.",
    points: [
      ["Same structure, different skill", "Day-by-day calendar, movement library with video, and a plan for weeks when a player only gets a few sessions in."],
      ["Overload and underload", "The same variable-resistance principle that drives velocity work, applied to bat speed."],
      ["Coming for the off-season", "Being written now. Check back, or ask a coach where it stands."],
    ],
  },
  {
    id: "multi-sport",
    eyebrow: "In development",
    title: "Baseball Supplement for Multi-Sport Athletes",
    status: "coming",
    blurb:
      "For players in a fall or winter sport who can't run a full off-season baseball block. A lower-volume maintenance track that keeps arm health and throwing patterns intact through another season, then hands off cleanly into the full program when that sport ends.",
    points: [
      ["Built around another season", "Assumes you're already training and competing somewhere else. Adds the minimum that protects your arm, not a second full program."],
      ["Arm care first", "The J-Band and recovery work that carries over regardless of what sport you're playing."],
      ["A clean handoff", "Ends where the full velocity program's on-ramp begins, so you don't start from zero in the spring."],
    ],
  },
];

export default function PlayerInfoPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] py-20">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-dancing text-[#C8EFCA] text-3xl mb-2">For Players</p>
          <h1 className="font-barlow-condensed font-black text-white uppercase text-6xl leading-none">
            Player Info
          </h1>
          <p className="font-barlow text-white/70 text-base leading-relaxed mt-4">
            Off-season development programs, gear, and the rules for how we communicate. If you want to be better in
            March than you were in October, this is where that happens.
          </p>
          <div className="flex flex-wrap gap-2 mt-7">
            {anchorNav.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-white/70 hover:text-white border border-white/20 hover:border-white/50 rounded px-3 py-1.5 transition-colors"
              >
                {a.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      {programs.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={`${i % 2 === 0 ? "bg-white" : "bg-[#F5F0E4]"} py-16 scroll-mt-14`}
        >
          <div className="max-w-3xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-2">
              <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E]">
                {p.eyebrow}
              </p>
              {p.status === "coming" && (
                <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] border border-[#9E9E9E] text-[#9E9E9E] px-2 py-0.5 rounded">
                  Coming soon
                </span>
              )}
            </div>
            <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-4">{p.title}</h2>
            <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed mb-7">{p.blurb}</p>

            <div className="grid gap-3.5 sm:grid-cols-3 mb-7">
              {p.points.map(([h, body]) => (
                <div key={h} className={`${i % 2 === 0 ? "bg-[#F5F0E4]" : "bg-white"} border border-[#e0d8c8] rounded-lg px-5 py-4`}>
                  <h3 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-base mb-1.5">{h}</h3>
                  <p className="font-barlow text-sm text-[#4A4A4A] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>

            {p.href ? (
              <Link
                href={p.href}
                className="inline-block bg-[#1B5E20] hover:bg-[#1B5E20]/85 text-white font-barlow font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded transition-colors"
              >
                View the full program →
              </Link>
            ) : (
              <span className="inline-block border border-[#e0d8c8] text-[#9E9E9E] font-barlow font-semibold text-sm uppercase tracking-wide px-6 py-3 rounded">
                Program in development
              </span>
            )}
          </div>
        </section>
      ))}

      {/* Shared with /parent-info — single source, canonical lives on Parent Info */}
      <PlayerEquipment bg="bg-white" />
      <CommunicationPolicy bg="bg-[#F5F0E4]" />

      <section className="bg-white py-12">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow text-[#4A4A4A] text-[15px] leading-relaxed">
            Parents — FAQs, expectations, checklists, and the player code of ethics live on{" "}
            <Link href="/parent-info" className="text-[#1B5E20] font-semibold hover:underline">
              Parent Info
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
