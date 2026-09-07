// Single source of truth for the communication policy.
// Rendered on /parent-info (canonical) and /player-info.
const jeffcoRules = [
  "Players may not communicate directly with a coach 1:1 via text or social media DMs.",
  "Players using text must include at least 2 adults on the thread.",
  "Coaches are never allowed to interact with players via social media.",
  "SportsYou is the only approved platform for direct player messaging.",
];

const hierarchy = [
  { title: "Player-First", detail: "Players address coaches directly with questions or concerns." },
  { title: "Parent Involvement", detail: "If unresolved, parents respectfully request an appointment with coaching staff." },
  { title: "Collaborative Problem-Solving", detail: "Approach concerns with openness, respect, and commitment to the player's growth." },
  { title: "Administrative Support", detail: "If still unresolved, bring to the Athletic Director in collaboration with the Head Coach." },
];

export default function CommunicationPolicy({ bg = "bg-[#F5F0E4]" }: { bg?: string }) {
  return (
    <section id="communication" className={`${bg} py-16 scroll-mt-14`}>
      <div className="max-w-3xl mx-auto px-4">
        <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
          Staying Connected
        </p>
        <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-8">
          Communication &amp; Apps
        </h2>

        <div className="mb-8">
          <h3 className="font-barlow font-semibold text-[#111111] text-base mb-4">Jeffco Communication Policy</h3>
          <ul className="space-y-3">
            {jeffcoRules.map((rule, i) => (
              <li key={i} className="flex items-start gap-3 font-barlow text-[#4A4A4A] text-sm leading-relaxed">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#C8EFCA] flex items-center justify-center text-[#1B5E20] text-xs font-bold mt-0.5">
                  ✓
                </span>
                {rule}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="font-barlow font-semibold text-[#111111] text-base mb-4">Apps to Download</h3>
        <div className="space-y-4 mb-8">
          <div className="bg-white border border-[#e0d8c8] rounded-xl p-5">
            <p className="font-barlow font-semibold text-[#111111] text-sm">SportsYou</p>
            <p className="font-barlow text-[#4A4A4A] text-sm mt-1 leading-relaxed">
              District-approved communication app. You&apos;ll be added to the team roster after registering for spring baseball. Subgroups are created for Varsity, JV, and L3 after team assignments.
            </p>
          </div>
          <div className="bg-white border border-[#e0d8c8] rounded-xl p-5">
            <p className="font-barlow font-semibold text-[#111111] text-sm">Arbiter</p>
            <p className="font-barlow text-[#4A4A4A] text-sm mt-1 leading-relaxed">
              Replaces rSchool for game scheduling, umpire assigning, and game status. Download to stay current on reschedules, cancellations, and postponements.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#e0d8c8] rounded-xl p-5 mb-8">
          <p className="font-barlow font-semibold text-[#111111] text-sm">Weekly Email</p>
          <p className="font-barlow text-[#4A4A4A] text-sm mt-1 leading-relaxed">
            One email per week, sent Sunday nights, with all current info and happenings. Make sure your email is on file with the Boosters.
          </p>
        </div>

        <div>
          <h3 className="font-barlow font-semibold text-[#111111] text-base mb-4">Conifer Communication Policy</h3>
          <div className="space-y-3">
            {hierarchy.map((step, i) => (
              <div key={i} className="flex items-start gap-4 bg-white border border-[#e0d8c8] rounded-xl p-5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B5E20] flex items-center justify-center text-white font-barlow font-bold text-sm">
                  {i + 1}
                </span>
                <div>
                  <p className="font-barlow font-semibold text-[#111111] text-sm">{step.title}</p>
                  <p className="font-barlow text-[#4A4A4A] text-sm mt-0.5 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
