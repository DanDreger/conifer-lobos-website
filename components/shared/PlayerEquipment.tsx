// Single source of truth for the equipment checklist.
// Rendered on /parent-info (canonical) and /player-info.
const requiredGear = [
  "Batting Helmet (Black)",
  "Baseball Bat",
  "Baseball Glove",
  "Home and Road Jerseys (provided by Conifer)",
  "Baseball Pants — White with green piping (home) / Grey with black piping (road)",
  "Baseball Belt (Green)",
  "Baseball Socks (Black)",
  "Molded cleats (home) or any cleats (road)",
  "Black Undershirt With Sleeves",
  "Athletic Sunglasses",
  "Athletic Cup",
  "Cold Weather Layers (no short sleeves below 50°)",
  "Water/Snacks",
  "Sunscreen",
  "Jaeger Band",
  "Conifer Baseball Hat",
];

const optionalGear = [
  "Batting Gloves",
  "Evo Shield",
  "Leg Guards",
  "Eye Black",
  "Sliding Shorts",
  "Sliding Mitt",
  "Bullpen Baseball",
  "Shoulder Tube",
];

const notAcceptable = [
  "Ear Pods / Headphones",
  "Phones During Games",
  "Food or Snacks delivered to the dugout by family",
];

export default function PlayerEquipment({ bg = "bg-[#F5F0E4]" }: { bg?: string }) {
  return (
    <section id="equipment" className={`${bg} py-16 scroll-mt-14`}>
      <div className="max-w-3xl mx-auto px-4">
        <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
          Gear
        </p>
        <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-6">
          Player Equipment
        </h2>
        <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed mb-8">
          Baseball is one of the most gear-intensive sports. Here&apos;s what every Conifer player needs at every game.
        </p>

        <h3 className="font-barlow font-semibold text-[#111111] text-base mb-3">Required Gear</h3>
        <ul className="space-y-2 mb-8">
          {requiredGear.map((item, i) => (
            <li key={i} className="flex items-start gap-3 font-barlow text-[#4A4A4A] text-sm">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#C8EFCA] flex items-center justify-center text-[#1B5E20] text-xs font-bold mt-0.5">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>

        <h3 className="font-barlow font-semibold text-[#111111] text-base mb-3">Optional Gear</h3>
        <ul className="space-y-2 mb-8">
          {optionalGear.map((item, i) => (
            <li key={i} className="font-barlow text-[#4A4A4A] text-sm pl-8 list-none">
              — {item}
            </li>
          ))}
        </ul>

        <h3 className="font-barlow font-semibold text-[#111111] text-base mb-3">Not Acceptable</h3>
        <ul className="space-y-2 mb-8">
          {notAcceptable.map((item, i) => (
            <li key={i} className="flex items-start gap-3 font-barlow text-[#4A4A4A] text-sm">
              <span className="flex-shrink-0 text-red-500 font-bold mt-0.5">✕</span>
              {item}
            </li>
          ))}
        </ul>

        <div className="bg-white border border-[#e0d8c8] rounded-xl p-6 mb-6">
          <h3 className="font-barlow font-semibold text-[#111111] text-base mb-3">Team Hats</h3>
          <ul className="space-y-1 font-barlow text-[#4A4A4A] text-sm">
            <li><strong>Home:</strong> White crown hat</li>
            <li><strong>Road:</strong> All black hat with green C</li>
            <li><strong>L3:</strong> White crown hat only</li>
          </ul>
          <p className="font-barlow text-[#4A4A4A] text-sm mt-3">
            Cost ~$20/hat. Make checks out to <strong>Conifer Baseball Boosters</strong>.
          </p>
        </div>

        <div className="bg-white border border-[#e0d8c8] rounded-xl p-6">
          <h3 className="font-barlow font-semibold text-[#111111] text-base mb-3">Spirit Gear</h3>
          <ul className="space-y-2 font-barlow text-[#4A4A4A] text-sm">
            <li>
              <strong>Renegade B&amp;H Sports</strong> (Lakewood) — brick &amp; mortar + online
            </li>
            <li>
              <strong>Valley Sports</strong> — online, Proline and Under Armour gear
            </li>
            <li>
              <a
                href="https://coniferbaseball.itemorder.com/shop/home/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1B5E20] hover:underline font-semibold"
              >
                Team Store →
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
