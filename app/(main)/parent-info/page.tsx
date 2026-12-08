import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import { faqsQuery, keyDatesQuery } from "@/lib/queries";
import { getSeasonYear } from "@/lib/season";
import { PortableText } from "@portabletext/react";
import PlayerEquipment from "@/components/shared/PlayerEquipment";
import CommunicationPolicy from "@/components/shared/CommunicationPolicy";

export const metadata: Metadata = {
  title: "Parent Info | Conifer Lobos Baseball",
  description:
    "Everything Conifer Lobos baseball parents need: FAQs, equipment, expectations, checklists, communication policy, and the player code of ethics.",
  alternates: { canonical: "/parent-info" },
};
export const revalidate = 60;

async function getData() {
  const [faqs, keyDates] = await Promise.all([
    client.fetch(faqsQuery).catch(() => []),
    client.fetch(keyDatesQuery).catch(() => []),
  ]);
  return { faqs, keyDates };
}

const anchorNav = [
  { id: "faqs", label: "FAQs" },
  { id: "equipment", label: "Equipment" },
  { id: "parent-expectations", label: "Parent Expectations" },
  { id: "checklists", label: "Checklists" },
  { id: "communication", label: "Communication" },
  { id: "player-rules", label: "Player Rules" },
];

export default async function ParentInfoPage() {
  const { faqs, keyDates } = await getData();
  const seasonYear = getSeasonYear();

  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-dancing text-[#C8EFCA] text-3xl mb-2">For Families</p>
          <div className="w-10 h-[3px] bg-[#1B5E20] mb-4" />
          <h1 className="font-barlow-condensed font-black text-white uppercase text-6xl">
            Parent Info
          </h1>
          <div className="flex flex-wrap gap-3 mt-8">
            {anchorNav.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="font-barlow font-semibold uppercase text-xs text-white/70 hover:text-white border border-white/20 hover:border-white/50 px-3 py-1.5 rounded transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs — CMS driven */}
      <section id="faqs" className="bg-white py-16 scroll-mt-14">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Common Questions
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-10">
            Parent FAQs
          </h2>
          {faqs.length === 0 ? (
            <p className="font-barlow text-[#9E9E9E]">FAQs coming soon.</p>
          ) : (
            <div className="space-y-6">
              {faqs.map((faq: any) => (
                <div key={faq._id} className="border-b border-[#e0e0e0] pb-6">
                  <p className="font-barlow font-semibold text-[#111111] text-base mb-2">
                    {faq.question}
                  </p>
                  <div className="font-barlow text-[#4A4A4A] text-sm leading-relaxed prose prose-sm max-w-none">
                    <PortableText value={faq.answer} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Equipment */}
      <PlayerEquipment bg="bg-[#F5F0E4]" />

      <section id="parent-expectations" className="bg-white py-16 scroll-mt-14">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Code of Conduct
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-6">
            Parent Expectations &amp; Code of Conduct
          </h2>
          <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed mb-8">
            By having a child in the Conifer Baseball program, parents agree to the following code of conduct.
          </p>

          <ol className="space-y-3 mb-8">
            {[
              "I will help foster a positive environment by maintaining positive dialogue with all participants and fans at all practices and games.",
              "I commit to keeping negative opinions about coaching staff, players, umpiring crews, and opposing fans to myself.",
              "I will complete my obligations for volunteering as designated by the head coach, administration, and Baseball Boosters.",
              "I will pay all team/program fees and expenses on time and without inconvenience.",
              "I will maintain control of my emotions during all Conifer events I attend.",
              "I will refrain from using obscene, profane, or abusive language while attending team activities.",
              "The use of drugs, alcohol, or tobacco is strictly prohibited on all team sites.",
              "I commit to refraining from this activity while attending all team events.",
              "I understand that volunteering my time or donating money to the program in no way improves my son's chances at playing time or starting lineup status.",
              "I commit to resolving issues through the designated process outlined by Conifer administration and coaching staff.",
              "I agree to abide by the Conifer Communication Policy: Players address coaches directly → Parents request appointment if unresolved → Bring to Athletic Director if still unresolved → Parents may not engage coaches before, during, or immediately after games (must wait 12 hours).",
              "During practice and games, parents will not offer coaching or criticism to any players on the field.",
              "Parents will not criticize umpires, trainers, school administrators, or other designated personnel during Conifer games.",
            ].map((rule, i) => (
              <li key={i} className="flex items-start gap-3 font-barlow text-[#4A4A4A] text-sm leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#C8EFCA] flex items-center justify-center text-[#1B5E20] text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                {rule}
              </li>
            ))}
          </ol>

          <p className="font-barlow text-[#4A4A4A] text-sm mb-6">
            Parents must agree to these terms before their child&apos;s first day of practice.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfMXxzxSXQqoncdVEsXhevKh1JOVK5wjKWYbriYewP-JJAIKw/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#1B5E20] hover:bg-[#1B5E20]/85 text-white font-barlow font-semibold uppercase text-sm px-6 py-3 rounded transition-colors"
          >
            Parent Agreement Form
          </a>
        </div>
      </section>

      {/* Player Rules */}
      <section id="checklists" className="bg-[#F5F0E4] py-16 scroll-mt-14">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Season Prep
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-8">
            Player &amp; Parent Checklist
          </h2>

          {/* Important Dates callout — CMS driven */}
          <div className="bg-[#C8EFCA] border border-[#7BC47F] rounded-xl p-6 mb-8">
            <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#1B5E20] mb-4">
              Important {seasonYear} Dates
            </p>
            {keyDates.length === 0 ? (
              <p className="font-barlow text-[#4A4A4A] text-sm">Dates will be announced soon.</p>
            ) : (
              <ul className="space-y-2">
                {keyDates.map((item: any) => {
                  const d = new Date(item.date + "T12:00:00");
                  const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                  return (
                    <li key={item._id} className="flex items-start gap-3 font-barlow text-sm">
                      <span className="flex-shrink-0 font-semibold text-[#1B5E20] w-20">{label}</span>
                      <span className="text-[#4A4A4A]">
                        {item.label}
                        {item.notes && <span className="text-[#9E9E9E]"> — {item.notes}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <ul className="space-y-3">
            {[
              { text: "Register for Baseball", href: "https://students.arbitersports.com/programs/2026-spring-athletic-registration-6" },
              { text: "Sign Player Standards / Ethics Doc", href: "https://docs.google.com/forms/d/e/1FAIpQLSf2NnSQL1oEP2-JGZEaYCa4wLyIoHnGhmfxOVg0JLQ--zaUuQ/viewform" },
              { text: "Sign Parent Standards / Ethics Doc", href: "https://docs.google.com/forms/d/e/1FAIpQLSfMXxzxSXQqoncdVEsXhevKh1JOVK5wjKWYbriYewP-JJAIKw/viewform" },
              { text: "Complete a pre-season sports physical and submit to school" },
              { text: "Order Team Gear", href: "https://coniferbaseball.itemorder.com/shop/home/" },
              { text: "Purchase Required Equipment (see Equipment section above)" },
              { text: "Purchase Hats — $20/hat, checks made out to Conifer Baseball Boosters" },
              { text: "$50 Jersey Deposit Check — bring to practice when teams are announced; must be a separate check (does not get cashed)" },
              { text: "Sign up for Slash Pickup — 2 half-days or 1 full day (players and parents)" },
              { text: "Sign up for 1 Snack Shack shift during a spring game" },
              { text: "Sell at least 15 Rockies vouchers" },
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 font-barlow text-[#4A4A4A] text-sm leading-relaxed">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#C8EFCA] flex items-center justify-center text-[#1B5E20] text-xs font-bold mt-0.5">
                  ✓
                </span>
                {item.href ? (
                  <span>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1B5E20] hover:underline font-semibold"
                    >
                      {item.text} →
                    </a>
                  </span>
                ) : (
                  item.text
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Communication */}
      <CommunicationPolicy bg="bg-white" />

      {/* Player Rules & Code of Ethics — moved to the bottom of the page */}
      <section id="player-rules" className="bg-[#F5F0E4] py-16 scroll-mt-14">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Standards
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-6">
            Player Rules &amp; Code of Ethics
          </h2>

          <h3 className="font-barlow font-semibold text-[#111111] text-base mb-4">Player Baseball Rules</h3>
          <ol className="space-y-3 mb-10">
            {[
              "Attendance to all scheduled practices and games are mandatory.",
              "Team practices begin at 4:00 PM unless otherwise designated. Punctuality expected.",
              "Unexcused tardiness/absences will affect starting position and playing time. Continued behavior could result in termination.",
              "Academically ineligible athletes are suspended from games for one week per Jeffco policy. Second offense = one week suspension. Third offense = separation from team.",
              "Players must bring to every practice and game: Hat, Glove, Cleats, Warm layers, Proper Uniform (gameday), Proper Baseball Pants, Bat, Athletic Cup, Sunglasses, Batting Helmet.",
              "Players are responsible for setting up the field prior to practice and cleaning up afterwards.",
              "Players are responsible for returning school-owned gear in a timely manner. Failures result in fines or replacement costs.",
              "Players are expected to be focused and attentive during practice and give maximum effort for all team sanctioned activities.",
              "When bus transportation is available, all players will ride the bus to and from the game. Parents can give verbal or written permission to take their son home. No other figure can excuse a player from the bus.",
              "All injuries must be reported to coaching staff and the Conifer trainer immediately.",
              "Players are expected to respect themselves, their school, their teammates, and the team at all times.",
              "Players must abide by the Conifer Communication Policy: (a) Address coaches directly with concerns. (b) If unresolved, parents request an appointment with coaches. (c) If still unresolved, bring to Athletic Director with Head Coach.",
            ].map((rule, i) => (
              <li key={i} className="flex items-start gap-3 font-barlow text-[#4A4A4A] text-sm leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#C8EFCA] flex items-center justify-center text-[#1B5E20] text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                {rule}
              </li>
            ))}
          </ol>

          <h3 className="font-barlow font-semibold text-[#111111] text-base mb-4">Code of Ethics</h3>
          <ol className="space-y-3 mb-8">
            {[
              "I will commit to train and perform to the best of my ability and maintain a positive attitude.",
              "Attend all practices and games on time unless prevented by injury, emergency, or reason approved in advance by my coach.",
              "I will maintain control of my emotions during all competition.",
              "I will treat teammates, opponents, referees, and the rules of the game with respect.",
              "I will refrain from using obscene, profane, or abusive language during all team activities.",
              "I will not use alcohol, drugs, or any tobacco products. Violating this policy results in serious disciplinary action.",
              "I will place the interests of the team before my own.",
              "I accept the team rules and will do my best academically.",
              "I make all foregoing commitments willingly, knowing my teammates, coaches, and Conifer High School are relying on me.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 font-barlow text-[#4A4A4A] text-sm leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1B5E20] flex items-center justify-center text-white text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf2NnSQL1oEP2-JGZEaYCa4wLyIoHnGhmfxOVg0JLQ--zaUuQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#1B5E20] hover:bg-[#1B5E20]/85 text-white font-barlow font-semibold uppercase text-sm px-6 py-3 rounded transition-colors"
          >
            Player Agreement Form
          </a>
        </div>
      </section>

      {/* Checklists */}
    </>
  );
}