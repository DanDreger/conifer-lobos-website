import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legendary Lobos | Conifer Lobos Baseball",
};

export default function LegendaryLobosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-dancing text-[#C8EFCA] text-3xl mb-2">Alumni</p>
          <div className="w-10 h-[3px] bg-[#1B5E20] mb-4" />
          <h1 className="font-barlow-condensed font-extrabold text-white uppercase text-6xl">
            Legendary Lobos
          </h1>
        </div>
      </section>

      {/* Under Construction */}
      <section className="bg-[#F5F0E4] py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-4">
            Under Construction
          </h2>
          <p className="font-barlow text-[#4A4A4A]">Check back soon.</p>
        </div>
      </section>
    </>
  );
}
