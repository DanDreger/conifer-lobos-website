import type { Metadata } from "next";
import Link from "next/link";
import ProgramClient from "./ProgramClient";
import { TOTAL_WEEKS, TOTAL_LIFTS } from "@/lib/program/winter-build";

export const metadata: Metadata = {
  title: "Pitcher Throwing Velocity Program | Conifer Lobos Baseball",
  description:
    "The Winter Build — a 16-week off-season throwing velocity program for Conifer Lobos pitchers. Driveline throwing protocols and Champion strength programming in one day-by-day calendar.",
  alternates: { canonical: "/player-info/pitcher-velocity-program" },
};

const RULES: [string, string][] = [
  ["Rest days are rest days", "Don't throw. Not with your buddy, not in the yard. Warm-up and recovery are 55–85% of the program by time. The work happens while you're recovering from it."],
  ["Throw first, lift second", "Every single time. Throwing is the skill and it gets your freshest nervous system. Your lift will feel worse because of it — that's the trade, and it's the right one."],
  ["Do this and nothing else", "No other velo program, no showcases, no pitching in games while you're on it. A pro team ran weighted balls three days a week with no warm-up and no recovery; 60% of the pitchers got hurt."],
  ["First throw 80%, rest are max", "Every time you pick up a new ball weight, the first throw is a feel-out at about 80%. Everything after is as hard as you can throw."],
  ["Plyo balls and weighted baseballs are different tools", "Plyo balls are constraint drills at submaximal effort — they teach movement. Weighted baseballs are max-intent pulldowns. Never throw a 2 kg plyo ball as hard as you can."],
  ["Sore is not hurt", "Soreness in the forearm, lat, and back of the shoulder is expected. Sharp pain in the elbow or front of the shoulder, pain that worsens throw to throw, or anything that changes how you throw — stop and tell a coach that day."],
];

const SCREENS: [string, string, string][] = [
  ["Squat test", "Upper leg well below parallel, pain-free, held 5–10 seconds.", "Daily in warm-up: foam roll calves/quads/hamstrings/IT band/hip flexors, seated 90/90 3×15s per leg, cradle walks 2×10 each, wall quad stretch 2×15s each, Ichiro stretch 3×15s, cobra pose 3×15s, bodyweight box squats 3×10."],
  ["Shoulder extension", "On your back, thumbs touch the ground overhead with no arch in the low back and no bent elbows.", "Daily: foam roll t-spine/lat/posterior shoulder/pecs, external rotation band holds 3×10 per arm, cobra pose 3×15s, band pullapart series 10 reps each, Cuban press 3×10 with wrist weights."],
  ["Internal rotation (GIRD)", "Both shoulders show similar total internal + external rotation, no discomfort. Needs a trainer or PT.", "Daily: foam roll, cross-body stretch 3×15s each side, modified sleeper stretch 3×15s, plyo upward tosses 3×10, rebounders 2×10 with 1 and 2 kg. Never stretch the throwing shoulder into external rotation."],
];

export default function PitcherVelocityProgramPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] py-16">
        <div className="max-w-5xl mx-auto px-4">
          <Link href="/player-info" className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#C8EFCA] hover:text-white transition-colors">
            ← Player Info
          </Link>
          <p className="font-dancing text-[#C8EFCA] text-3xl mt-4 mb-1">The Winter Build</p>
          <h1 className="font-barlow-condensed font-black text-white uppercase text-5xl md:text-6xl leading-none">
            Pitcher Throwing Velocity Program
          </h1>
          <p className="font-barlow text-white/70 text-base leading-relaxed max-w-2xl mt-4">
            {TOTAL_WEEKS} weeks. Throwing and lifting in one calendar — open the day, do what it says, in the order it
            says. Built so a player who only gets through 12 weeks still finishes the on-ramp, a velocity block, and a
            retest.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-7">
            {[[`${TOTAL_WEEKS}`, "weeks"], ["5–6", "days a week"], [`${TOTAL_LIFTS}`, "lift sessions"], ["12", "week value floor"]].map(([n, l]) => (
              <div key={l}>
                <p className="font-barlow-condensed font-black text-[#C8EFCA] text-3xl leading-none">{n}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/50 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Start here */}
      <section className="bg-[#F5F0E4] py-14">
        <div className="max-w-5xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">Read this first</p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-6">The Six Rules</h2>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {RULES.map(([h, body]) => (
              <div key={h} className="bg-white border border-[#e0d8c8] rounded-lg px-5 py-4">
                <h3 className="font-barlow-condensed font-bold uppercase tracking-wide text-[#111111] text-lg mb-1.5">{h}</h3>
                <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mt-12 mb-6">
            Before You Throw A Single Ball
          </h2>
          <div className="overflow-x-auto bg-white border border-[#e0d8c8] rounded-lg">
            <table className="w-full text-sm min-w-[620px]">
              <thead>
                <tr className="bg-[#F5F0E4]">
                  {["Screen", "Pass looks like", "If you fail"].map((h) => (
                    <th key={h} className="text-left font-mono text-[10px] uppercase tracking-[0.1em] font-semibold text-[#9E9E9E] px-4 py-2.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-barlow text-[#4A4A4A]">
                {SCREENS.map(([name, pass, fail]) => (
                  <tr key={name} className="border-t border-[#e8e4da]">
                    <td className="px-4 py-3 align-top font-semibold text-[#111111] whitespace-nowrap">{name}</td>
                    <td className="px-4 py-3 align-top">{pass}</td>
                    <td className="px-4 py-3 align-top">{fail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-l-[3px] border-[#B3341F] bg-white px-4 py-3.5 mt-4">
            <p className="font-barlow text-[14.5px] text-[#4A4A4A] leading-relaxed">
              <strong className="text-[#111111]">Fail two or more categories and you don&apos;t start.</strong> Retest
              every fifth day in whatever you failed. Still failing after two or three retests, or coming off any arm
              injury or surgery, means a doctor or PT clears you first — and you finish their program before you start
              this one.
            </p>
          </div>
        </div>
      </section>

      <ProgramClient />

      <section className="bg-[#111111] py-10">
        <div className="max-w-5xl mx-auto px-4">
          <p className="font-barlow text-white/50 text-[13px] leading-relaxed">
            Throwing programming adapted from Driveline Baseball&apos;s <em>Hacking the Kinetic Chain — Advanced
            Pitching</em> (2017), <em>Ballistic Training for Pitchers: 8-Week On-Ramp</em> (2016), and{" "}
            <em>Ballistic Training Methods for Pitchers</em> (2014); where those conflict, the 2017 material governs.
            Strength programming from Champion Physical Therapy + Performance&apos;s <em>12-Week Youth Advanced
            Baseball Strength Program</em>. This is a coaching reference, not medical advice — get cleared before you
            start, and stop if something hurts.
          </p>
        </div>
      </section>
    </>
  );
}
