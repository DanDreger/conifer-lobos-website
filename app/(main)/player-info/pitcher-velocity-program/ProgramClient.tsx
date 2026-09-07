"use client";

import { useState, useCallback } from "react";
import {
  PHASES, buildSession, liftMap, LIFTS, RAMP_FULL, LIB, VIDEOS,
  lookupMovement, TOTAL_LIFTS,
  type Block, type Item, type DayClass, type DayTypeId, type LiftAssignment,
} from "@/lib/program/winter-build";

/* Full class strings so Tailwind's scanner keeps them. */
const DAY_STYLE: Record<DayClass, string> = {
  off: "bg-[#ECEFF0] text-[#98A3A9]",
  recovery: "bg-[#DFEDF2] text-[#2F6C82]",
  hybridB: "bg-[#DCEDE6] text-[#26654F]",
  hybridA: "bg-[#F7EBD1] text-[#8A5F0F]",
  velocity: "bg-[#F8DED8] text-[#9C2B18]",
  mound: "bg-[#E7E3F4] text-[#4B3D86]",
  pen: "bg-[#DBE9F3] text-[#1A5074]",
};

const LEGEND: [DayClass, string][] = [
  ["off", "Off / rest"], ["recovery", "Recovery ≤60%"], ["hybridB", "Hybrid B 70–80%"],
  ["hybridA", "Hybrid A max tolerance"], ["velocity", "Velocity 100%"],
  ["mound", "Mound blending"], ["pen", "Command / bullpen"],
];

const BALL_COLOR: Record<string, string> = {
  blue: "text-[#2E5FA3] border-[#2E5FA3]",
  red: "text-[#B5303B] border-[#B5303B]",
  yellow: "text-[#A8871F] border-[#A8871F]",
  grey: "text-[#6B747A] border-[#6B747A]",
  green: "text-[#1B5E20] border-[#1B5E20]",
  black: "text-[#242A2E] border-[#242A2E]",
};

const TABS = ["Calendar", "Short Weeks", "Lifting", "Movements"] as const;
type Tab = (typeof TABS)[number];

/* ---------------- exercise row with inline movement detail ---------------- */
function ExerciseRow({ item }: { item: Item }) {
  const [open, setOpen] = useState(false);
  const mv = lookupMovement(item.nm);
  const video = mv?.k ? VIDEOS[mv.k] : null;

  return (
    <div className="border-t border-[#e8e4da] first:border-t-0 px-4 py-2.5">
      <div className="flex items-baseline justify-between gap-4">
        {mv ? (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="flex items-baseline gap-1.5 text-left font-barlow font-semibold text-[15px] text-[#111111] hover:text-[#1B5E20] transition-colors"
          >
            <span className={`text-[9px] text-[#1B5E20] transition-transform ${open ? "rotate-90" : ""}`}>▶</span>
            {item.nm}
            {item.pair && (
              <span className="ml-1 border border-[#1B5E20] text-[#1B5E20] text-[9px] uppercase tracking-wide px-1 font-barlow">
                contrast pair
              </span>
            )}
          </button>
        ) : (
          <span className="font-barlow font-semibold text-[15px] text-[#111111]">
            {item.nm}
            {item.pair && (
              <span className="ml-1 border border-[#1B5E20] text-[#1B5E20] text-[9px] uppercase tracking-wide px-1">
                contrast pair
              </span>
            )}
          </span>
        )}
        <span className="font-mono text-xs text-[#4A4A4A] tabular-nums whitespace-nowrap">{item.dose}</span>
      </div>

      {item.balls && (
        <div className="flex flex-wrap gap-1 mt-1.5">
          {item.balls.map(([c, label], i) => (
            <span key={i} className={`border text-[9px] font-mono font-semibold uppercase tracking-wide px-1.5 py-0.5 ${BALL_COLOR[c]}`}>
              {label}
            </span>
          ))}
        </div>
      )}
      {item.cue && <p className="font-barlow italic text-[13px] text-[#9E9E9E] mt-1 leading-snug">{item.cue}</p>}

      {open && mv && (
        <div className="mt-2 border-l-2 border-[#1B5E20] bg-[#F7F5EF] px-3.5 py-3">
          <p className="font-barlow text-[13.5px] text-[#4A4A4A] leading-relaxed">{mv.d}</p>
          {mv.m && <p className="font-barlow italic text-[13px] text-[#9E9E9E] mt-2 leading-relaxed">Watch for: {mv.m}</p>}
          {video ? (
            <a
              href={video.u}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2.5 border border-[#1B5E20] text-[#1B5E20] hover:bg-[#1B5E20] hover:text-white transition-colors font-mono text-[10.5px] uppercase tracking-wide px-2.5 py-1.5"
            >
              ▶ {video.t}
              <span className="border-l border-current pl-2 opacity-75">{video.s}</span>
            </a>
          ) : (
            <p className="font-mono text-[10px] uppercase tracking-wide text-[#9E9E9E] mt-2.5">
              No verified video for this movement
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function BlockCard({ block }: { block: Block }) {
  return (
    <div className="bg-white border border-[#e0d8c8] rounded-lg mb-4 overflow-hidden">
      <div className="flex items-baseline gap-2 bg-[#F5F0E4] px-4 py-2 border-b border-[#e0d8c8]">
        {block.n && <span className="font-mono text-[11px] font-semibold text-[#1B5E20]">{block.n}</span>}
        <h4 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-base">{block.t}</h4>
        {block.rpe && <span className="ml-auto font-mono text-[10px] uppercase tracking-wide text-[#9E9E9E]">{block.rpe}</span>}
      </div>
      {block.body && <p className="font-barlow text-[14.5px] text-[#4A4A4A] px-4 py-3 leading-relaxed">{block.body}</p>}
      {block.items?.map((it, i) => <ExerciseRow key={i} item={it} />)}
      {block.cue && <p className="font-barlow text-[13.5px] text-[#4A4A4A] bg-[#F7F5EF] px-4 py-2.5 border-t border-[#e8e4da]">{block.cue}</p>}
      {block.note && <p className="font-barlow text-[13.5px] text-[#4A4A4A] bg-[#F7F5EF] px-4 py-2.5 border-t border-[#e8e4da]">{block.note}</p>}
    </div>
  );
}

function LiftCard({ lift, noPower }: { lift: LiftAssignment; noPower?: boolean }) {
  const phase = LIFTS[lift.phase];
  const s = phase[lift.letter];
  const ordinal = ["first", "second", "third", "fourth"][lift.weekInPhase - 1];
  return (
    <div className="bg-white border border-[#c9b78f] rounded-lg mb-4 overflow-hidden">
      <div className="flex flex-wrap items-baseline gap-2 bg-[#F0E7D8] px-4 py-2 border-b border-[#c9b78f]">
        <span className="font-mono text-[11px] font-semibold text-[#1B5E20]">6</span>
        <h4 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-base">
          Lift {lift.letter} · {s.type}
        </h4>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wide text-[#9E9E9E]">
          {phase.name} · wk {lift.weekInPhase} of 4 · session {lift.session}
        </span>
      </div>
      <p className="font-barlow text-[13.5px] text-[#4A4A4A] bg-[#F7F5EF] px-4 py-2.5 border-b border-[#e8e4da]">
        Sets written like <span className="font-mono">3,3,4,4</span> progress across the four weeks of the phase.
        You&apos;re in <strong>week {lift.weekInPhase}</strong>, so take the {ordinal} number.
      </p>
      {noPower ? (
        <p className="font-barlow text-[13.5px] text-[#4A4A4A] bg-[#FBEEEA] border-l-[3px] border-[#B3341F] px-4 py-2.5">
          <strong>Reaction/Power block is cut today.</strong> Med ball rotational work on the same day as pulldowns is
          double-dipping rotational power. Go straight to Resistance.
        </p>
      ) : s.power.length > 0 && (
        <>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#9E9E9E] px-4 pt-3 pb-1">Reaction / Power</p>
          {s.power.map((it, i) => <ExerciseRow key={i} item={it} />)}
        </>
      )}
      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#9E9E9E] px-4 pt-3 pb-1">Resistance</p>
      {s.res.map((it, i) => <ExerciseRow key={i} item={it} />)}
      {s.energy.length > 0 && (
        <>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#9E9E9E] px-4 pt-3 pb-1">Energy Systems</p>
          {s.energy.map((it, i) => <ExerciseRow key={i} item={it} />)}
        </>
      )}
    </div>
  );
}

/* ---------------- day drawer ---------------- */
function DayDrawer({
  week, day, type, block, onClose,
}: { week: number; day: number; type: DayTypeId; block: string; onClose: () => void }) {
  const s = buildSession(type, block);
  const lift = liftMap[`${week}-${day}`];

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/55 flex justify-end"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-[#F7F5EF] w-full max-w-[580px] h-full overflow-y-auto shadow-2xl" role="dialog" aria-modal="true">
        <div className="sticky top-0 z-10 bg-white border-b border-[#e0d8c8] px-5 py-4 flex items-start gap-4">
          <div className="flex-1">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#9E9E9E] mb-1">
              Week {week} · Day {day}
            </p>
            <h2 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-2xl">
              {s ? s.label : "Off"}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex-shrink-0 w-8 h-8 border border-[#e0d8c8] text-[#4A4A4A] hover:bg-[#F5F0E4] text-xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="px-5 py-5 pb-20">
          {!s ? (
            <div className="text-center py-16">
              <h3 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#4A4A4A] text-3xl mb-2">Rest Day</h3>
              <p className="font-barlow text-[#9E9E9E]">
                Don&apos;t throw. Not in the yard, not with your buddy.
                <br />This is when the adaptation happens.
              </p>
            </div>
          ) : (
            <>
              <p className="font-barlow text-[15.5px] text-[#4A4A4A] leading-relaxed mb-5">{s.desc}</p>
              {s.blocks.map((b, i) => <BlockCard key={i} block={b} />)}
              {lift && <LiftCard lift={lift} noPower={s.noPower} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- main ---------------- */
export default function ProgramClient() {
  const [tab, setTab] = useState<Tab>("Calendar");
  const [open, setOpen] = useState<{ w: number; d: number; t: DayTypeId; b: string } | null>(null);
  const close = useCallback(() => setOpen(null), []);

  let weekNo = 0;

  return (
    <>
      {/* Tabs */}
      <div className="sticky top-14 z-40 bg-white border-b border-[#e0d8c8]">
        <div className="max-w-5xl mx-auto px-4 flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              aria-selected={tab === t}
              role="tab"
              className={`flex-shrink-0 font-barlow-condensed font-semibold uppercase tracking-wide text-base px-3 py-3 border-b-[3px] transition-colors ${
                tab === t ? "border-[#1B5E20] text-[#111111]" : "border-transparent text-[#9E9E9E] hover:text-[#111111]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {tab === "Calendar" && (
          <>
            <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed max-w-2xl mb-5">
              Tap any day for the complete session in order — warm-up, throwing, weighted balls, arm recovery, lift.
              Days are numbered 1–7, not Mon–Sun, so you can start the week whenever works.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {LEGEND.map(([cls, label]) => (
                <span key={cls} className={`font-mono text-[10.5px] uppercase tracking-wide px-2 py-1 border border-current ${DAY_STYLE[cls]}`}>
                  {label}
                </span>
              ))}
              <span className="font-mono text-[10.5px] uppercase tracking-wide px-2 py-1 border border-[#8A6D3B] text-[#8A6D3B] bg-[#F0E7D8]">
                A/B/C/D = lift session
              </span>
            </div>

            {PHASES.map((ph, pi) => (
              <div key={ph.name} className="bg-white border border-[#e0d8c8] rounded-lg mb-5 overflow-hidden">
                <div className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 border-b border-[#e0d8c8] ${ph.milestone ? "bg-[#F0E7D8]" : "bg-[#F5F0E4]"}`}>
                  <h3 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-lg">{ph.name}</h3>
                  <span className="font-mono text-[11px] text-[#9E9E9E] tracking-wide">{ph.weeks}</span>
                  <p className="font-barlow text-[13.5px] text-[#4A4A4A] leading-snug flex-1 basis-60">{ph.goal}</p>
                </div>

                {pi === 0 && (
                  <div className="hidden md:grid grid-cols-[58px_repeat(7,1fr)] bg-[#F5F0E4] border-b border-[#e8e4da]">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#9E9E9E] px-3 py-1.5">Week</span>
                    {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                      <span key={d} className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#9E9E9E] py-1.5 text-center">Day {d}</span>
                    ))}
                  </div>
                )}

                {ph.rows.map((row) => {
                  weekNo++;
                  const w = weekNo;
                  return (
                    <div key={w} className="md:grid md:grid-cols-[58px_repeat(7,1fr)] border-t border-[#e8e4da] first:border-t-0">
                      <div className="font-mono text-[11px] font-semibold text-[#9E9E9E] tracking-wide bg-[#F5F0E4] md:bg-transparent px-3 py-2 md:flex md:items-center md:justify-center md:border-r md:border-[#e8e4da]">
                        WK {w}
                      </div>
                      {row.map((cell, di) => {
                        const [type, blk] = cell;
                        const s = buildSession(type, blk ?? ph.block);
                        const lift = liftMap[`${w}-${di + 1}`];
                        const retest = (w === 12 && di === 5) || (w === 16 && di === 5);
                        if (!s) {
                          return (
                            <div key={di} className={`${DAY_STYLE.off} md:min-h-[62px] flex md:flex-col items-center md:justify-center gap-2 px-4 py-2.5 md:px-1 border-t md:border-t-0 md:border-l border-[#e8e4da] font-barlow-condensed font-semibold uppercase text-sm md:text-[13px] tracking-wide`}>
                              <span className="md:hidden font-mono text-[10px] opacity-70 min-w-[34px]">Day {di + 1}</span>
                              <span>Off</span>
                            </div>
                          );
                        }
                        return (
                          <button
                            key={di}
                            onClick={() => setOpen({ w, d: di + 1, t: type, b: blk ?? ph.block })}
                            className={`${DAY_STYLE[s.cls]} md:min-h-[62px] flex md:flex-col items-center md:justify-center gap-2 md:gap-0.5 px-4 py-2.5 md:px-1 text-left md:text-center border-t md:border-t-0 md:border-l border-[#e8e4da] font-barlow-condensed font-semibold uppercase text-sm md:text-[13px] tracking-wide hover:brightness-95 transition-all`}
                          >
                            <span className="md:hidden font-mono text-[10px] opacity-70 min-w-[34px]">Day {di + 1}</span>
                            <span className="leading-tight">{s.label}</span>
                            <span className="font-mono text-[9px] font-medium opacity-80 tracking-wide">{s.rpe}</span>
                            {retest && <span className="text-[10px] tracking-wide">★ retest</span>}
                            {lift && (
                              <span className="md:mt-0.5 md:ml-0 ml-auto font-mono text-[9px] font-semibold tracking-wide border border-[#8A6D3B] text-[#8A6D3B] bg-[#F0E7D8] px-1.5">
                                LIFT {lift.letter}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ))}
          </>
        )}

        {tab === "Short Weeks" && (
          <>
            <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed max-w-2xl mb-5">
              Some weeks you&apos;ll get all five or six days. Some weeks you&apos;ll get three. Here&apos;s how to
              decide what survives — and the rule underneath all of it.
            </p>
            <div className="border-l-[3px] border-[#B3341F] bg-white px-4 py-3.5 mb-8">
              <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">
                <strong className="text-[#111111]">A 3-day week is not a compressed 5-day week.</strong> You do not
                stack the missing sessions into the days you have. You keep the top of the list and delete the rest.
                Cramming a week into three days is how you get hurt in the week you were already too busy.
              </p>
            </div>

            <h3 className="font-barlow-condensed font-bold uppercase text-[#111111] text-2xl border-b-2 border-[#111111] pb-1.5 mb-4">
              Priority order
            </h3>
            <div className="overflow-x-auto bg-white border border-[#e0d8c8] rounded-lg mb-8">
              <table className="w-full text-sm min-w-[560px]">
                <thead>
                  <tr className="bg-[#F5F0E4]">
                    {["Tier", "What", "When it gets cut"].map((h) => (
                      <th key={h} className="text-left font-mono text-[10px] uppercase tracking-[0.1em] font-semibold text-[#9E9E9E] px-4 py-2.5">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-barlow text-[#4A4A4A]">
                  {[
                    ["1", <>The week&apos;s <strong>Velocity day</strong>, with its lower-body lift<br /><span className="text-[13px] text-[#9E9E9E]">During the on-ramp: the week&apos;s highest-numbered throwing day</span></>, <><strong>Never.</strong> This is the training stimulus and the test.</>],
                    ["2", <>One <strong>Hybrid B day</strong>, at least 48 hours from Tier 1</>, <>Never in a 3-day week. Throwing fitness is what makes the velocity day good.</>],
                    ["3", <>The <strong>second high-intent day</strong> — Hybrid A or Plyo Velocity</>, <>First thing to go when you drop to two days.</>],
                    ["4", <><strong>Recovery days</strong></>, <>Cut freely when short on time. Do the J-Bands anyway.</>],
                    ["5", <>The <strong>third and fourth lifts</strong></>, <>Cut before anything throwing-related. Strength serves velocity, not the reverse.</>],
                  ].map(([tier, what, cut], i) => (
                    <tr key={i} className="border-t border-[#e8e4da]">
                      <td className="px-4 py-3 font-mono font-semibold text-[#1B5E20] align-top">{tier}</td>
                      <td className="px-4 py-3 align-top">{what}</td>
                      <td className="px-4 py-3 align-top">{cut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="font-barlow-condensed font-bold uppercase text-[#111111] text-2xl border-b-2 border-[#111111] pb-1.5 mb-4">
              The common cases
            </h3>
            <div className="grid gap-3.5 sm:grid-cols-2 mb-8">
              {[
                ["3 days", <><strong>Tier 1 + Tier 2 + Tier 3</strong>, with at least one full day between each. Example: Velocity Tue, Hybrid B Thu, Hybrid A Sat. Keep the lift on the velocity day; drop the others.</>],
                ["2 days", <><strong>Tier 1 + Tier 2 only.</strong> Velocity and one Hybrid B, spaced as far apart as the week allows. One lift, on the velocity day.</>],
                ["1 day", <>Take the <strong>Hybrid B</strong>, not the velocity day. One max-effort session with no surrounding throwing fitness is a bad trade. Maintain, don&apos;t push.</>],
                ["Zero days — travel or sick", <>J-Bands and band pullaparts wherever you are. They&apos;re not throwing, they cost ten minutes, and they keep you from starting over.</>],
              ].map(([h, body], i) => (
                <div key={i} className="bg-white border border-[#e0d8c8] rounded-lg px-5 py-4">
                  <h4 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-lg mb-1.5">{h}</h4>
                  <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>

            <h3 className="font-barlow-condensed font-bold uppercase text-[#111111] text-2xl border-b-2 border-[#111111] pb-1.5 mb-4">
              Rules that hold no matter how short the week is
            </h3>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {[
                ["Never two 100% days back to back", "If the only two days you have are consecutive, one of them becomes a Hybrid B. Don't run velocity twice in 48 hours to catch up."],
                ["Never cut the warm-up or the recovery", "Short on time means less throwing volume, not fewer bookends. Cut long toss distance, cut a plyo set, cut pulldown reps. Not the J-Bands, not the 30-minute recovery block."],
                ["Don't move skipped lifts onto rest days", "A missed lift is gone. The rotation advances one letter on your next throwing day. Backfilling onto rest days destroys the point of the structure."],
                ["Don't chase the calendar", "Miss a week and you pick up where you left off, not where the calendar says. The program is a sequence, not a schedule. Sixteen weeks of work in eighteen weeks is fine."],
              ].map(([h, body], i) => (
                <div key={i} className="bg-white border border-[#e0d8c8] rounded-lg px-5 py-4">
                  <h4 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-lg mb-1.5">{h}</h4>
                  <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "Lifting" && (
          <>
            <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed max-w-2xl mb-5">
              Champion&apos;s 12-week Advanced Baseball program, folded into the throwing calendar. Four sessions —
              A and C lower, B and D upper — run as a rotating queue that advances one letter each lift day.
              {" "}<strong className="text-[#111111]">{TOTAL_LIFTS} lift days</strong> across the 16 weeks.
            </p>
            <div className="grid gap-3.5 sm:grid-cols-2 mb-8">
              {[
                ["Phase 1 lands on the on-ramp", "Weeks 1–5. The highest-volume block — 10-rep goblet squats, 8-rep trap bar deadlifts. The phase that makes you sore for three days, landing when you're throwing at 80% and nothing depends on fresh legs."],
                ["Phase 3 starts exactly at Week 9", "Same week velocity building starts. Reps drop to 3–5 at a 7–8 RPE cap, paired with jumps. Lower tonnage than Phase 1, higher neural output — it potentiates pulldowns instead of competing with them."],
                ["Three lifts a week, sometimes four", "You lift on throwing days only. Four a week during the on-ramp when throwing is easy, three during the velocity block when throwing is the priority. The program self-regulates."],
                ["The queue, not the calendar", "Miss a lift and you don't make it up — the letter advances next throwing day. Champion's set progressions (3,3,4,4) follow the session number, printed on every day card."],
              ].map(([h, body], i) => (
                <div key={i} className="bg-white border border-[#e0d8c8] rounded-lg px-5 py-4">
                  <h4 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-lg mb-1.5">{h}</h4>
                  <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>

            <h3 className="font-barlow-condensed font-bold uppercase text-[#111111] text-2xl border-b-2 border-[#111111] pb-1.5 mb-3">
              What got cut, and why
            </h3>
            <p className="font-barlow text-[#4A4A4A] text-[15px] leading-relaxed max-w-2xl mb-4">
              Champion has its own arm care. Driveline&apos;s wins on throwing days because it&apos;s tuned to that
              day&apos;s throwing load. Running both is the &ldquo;doing too much&rdquo; failure the 8-Week On-Ramp
              names by name.
            </p>
            <div className="overflow-x-auto bg-white border border-[#e0d8c8] rounded-lg mb-8">
              <table className="w-full text-sm min-w-[520px]">
                <thead>
                  <tr className="bg-[#F5F0E4]">
                    {["Cut from Champion", "Because"].map((h) => (
                      <th key={h} className="text-left font-mono text-[10px] uppercase tracking-[0.1em] font-semibold text-[#9E9E9E] px-4 py-2.5">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-barlow text-[#4A4A4A]">
                  {[
                    ["Shoulder External + Internal Rotation at 0 and at 90", "Duplicates the J-Band routine you already did twice that day."],
                    ["Prone T · Prone T + Y · Prone T+Y + Band ER", "Duplicates the band pullapart series in Driveline's recovery block."],
                    ["Side Lying ER (Phase 2 A/C, Phase 3 A/C)", "Literally the same exercise as Driveline's side-lying ER tosses."],
                    ["Regeneration block (foam roll / lax ball / stick)", "Already in the Driveline warm-up, at the front of the session."],
                    ["RAMP items 3–12, on throwing days only", "You just did a full dynamic warm-up, J-Bands, wrist weights, foam roll, and lacrosse ball. Keep Chil's Pose breathing, the deadbug, and any screen correctives. Full RAMP on a lift-only day."],
                    ["Reaction/Power block, on Velocity days only", "Med ball rotational shotput and overhead slams on the same day as pulldowns is double-dipping rotational power. Pulldowns win. Kept on every other lift day."],
                  ].map(([cut, why], i) => (
                    <tr key={i} className="border-t border-[#e8e4da]">
                      <td className="px-4 py-3 align-top line-through text-[#9E9E9E]">{cut}</td>
                      <td className="px-4 py-3 align-top">{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {([1, 2, 3] as const).map((pn) => {
              const P = LIFTS[pn];
              return (
                <div key={pn} className="mb-8">
                  <h3 className="font-barlow-condensed font-bold uppercase text-[#111111] text-2xl border-b-2 border-[#111111] pb-1.5 mb-2">{P.name}</h3>
                  <p className="font-barlow text-[15px] text-[#4A4A4A] mb-4">{P.focus}</p>
                  {(["A", "B", "C", "D"] as const).map((L) => {
                    const s = P[L];
                    return (
                      <div key={L} className="bg-white border border-[#e0d8c8] rounded-lg mb-4 overflow-hidden">
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 bg-[#F5F0E4] px-4 py-2.5 border-b border-[#e0d8c8]">
                          <h4 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-lg">Lift {L}</h4>
                          <span className="font-mono text-[11px] text-[#9E9E9E] tracking-wide uppercase">{s.type}</span>
                          <p className="font-barlow text-[13.5px] text-[#4A4A4A] flex-1 basis-60">Sets like 3,3,4,4 progress across the four weeks of the phase.</p>
                        </div>
                        {s.power.length > 0 && (
                          <>
                            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#9E9E9E] px-4 pt-3 pb-1">Reaction / Power</p>
                            {s.power.map((it, i) => <ExerciseRow key={i} item={it} />)}
                          </>
                        )}
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#9E9E9E] px-4 pt-3 pb-1">Resistance</p>
                        {s.res.map((it, i) => <ExerciseRow key={i} item={it} />)}
                        {s.energy.length > 0 && (
                          <>
                            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#9E9E9E] px-4 pt-3 pb-1">Energy Systems</p>
                            {s.energy.map((it, i) => <ExerciseRow key={i} item={it} />)}
                          </>
                        )}
                      </div>
                    );
                  })}
                  <div className="border-l-[3px] border-[#1B5E20] bg-white px-4 py-3">
                    <p className="font-barlow text-[13.5px] text-[#4A4A4A] leading-relaxed">
                      <strong className="text-[#111111]">Full RAMP</strong> (lift-only days — on throwing days
                      you&apos;ve already warmed up): {RAMP_FULL.map((r) => `${r.nm} ${r.dose}`).join(" · ")}.
                    </p>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {tab === "Movements" && (
          <>
            <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed max-w-2xl mb-4">
              Every throwing movement in the program, once, with a video where a verified one exists.
            </p>
            <div className="border-l-[3px] border-[#1B5E20] bg-white px-4 py-3.5 mb-4">
              <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">
                <strong className="text-[#111111]">Every link here was opened and checked</strong> — the channel name
                on each one is the actual publisher, and the title is the actual title. A movement with no verified
                video gets no link rather than a guess.
              </p>
            </div>
            <div className="border-l-[3px] border-[#B3341F] bg-white px-4 py-3.5 mb-6">
              <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">
                <strong className="text-[#111111]">Ignore any other &ldquo;full plyo routine&rdquo; video you find.</strong>{" "}
                Several channels publish their own band-and-plyo routines that look like this program but sequence and
                load the drills differently. Driveline&apos;s documented protocol is{" "}
                <a href={VIDEOS.plyoRoutine.u} target="_blank" rel="noopener noreferrer" className="text-[#1B5E20] font-semibold hover:underline">
                  the Plyo Ball Routine article
                </a>{" "}
                — reverse throws first, pivot pickoffs second, walking windups last. That&apos;s the order here.
              </p>
            </div>
            <p className="font-barlow text-[14.5px] text-[#9E9E9E] mb-6">
              Lift movements aren&apos;t listed — Champion&apos;s demo library is the source for those and it
              isn&apos;t public.
            </p>

            {LIB.map((g) => (
              <div key={g.g} className="mb-8">
                <h3 className="font-barlow-condensed font-bold uppercase text-[#111111] text-2xl border-b-2 border-[#111111] pb-1.5 mb-4">{g.g}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {g.items.map((it) => {
                    const v = it.k ? VIDEOS[it.k] : null;
                    return (
                      <div key={it.n} className="bg-white border border-[#e0d8c8] rounded-lg px-5 py-4">
                        <h4 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-lg">{it.n}</h4>
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#9E9E9E] mb-2">{it.c}</p>
                        <p className="font-barlow text-sm text-[#4A4A4A] leading-relaxed mb-2">{it.d}</p>
                        {it.m && <p className="font-barlow italic text-sm text-[#9E9E9E] leading-relaxed mb-2">Watch for: {it.m}</p>}
                        {v ? (
                          <a href={v.u} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wide text-[#1B5E20] font-medium hover:underline">
                            ▶ {v.t}
                            <span className="border border-[#e0d8c8] text-[#9E9E9E] px-1.5 py-0.5">{v.s}</span>
                          </a>
                        ) : (
                          <span className="font-mono text-[10.5px] uppercase tracking-wide text-[#9E9E9E]">No verified video</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {open && <DayDrawer week={open.w} day={open.d} type={open.t} block={open.b} onClose={close} />}
    </>
  );
}
