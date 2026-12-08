import Image from "next/image";
import type { Metadata } from "next";
import { client, urlFor } from "@/lib/sanity";
import { boardMembersQuery, meetingMinutesQuery } from "@/lib/queries";
import { getSeasonYear } from "@/lib/season";

export const metadata: Metadata = { title: "Boosters | Conifer Lobos Baseball" };
export const revalidate = 60;

async function getData() {
  const [boardMembers, minutes] = await Promise.all([
    client.fetch(boardMembersQuery).catch(() => []),
    client.fetch(meetingMinutesQuery).catch(() => []),
  ]);
  return { boardMembers, minutes };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const ROLE_ORDER = [
  "Treasurer",
  "Secretary",
  "Senior Rep",
  "Junior Rep",
  "Sophomore Rep",
  "Freshman Rep",
];

const resources = [
  {
    title: "Mission Statement",
    description: "The Conifer Lobos Baseball Boosters mission and core values.",
    href: "/docs/mission-statement.pdf",
  },
  {
    title: "Booster Bylaws",
    description: "Governing structure, elections, financial oversight, and meeting procedures.",
    href: "/docs/booster-bylaws.pdf",
  },
  {
    title: "Board Member Duties",
    description: "Responsibilities for each board officer position.",
    href: "/docs/board-member-duties.pdf",
  },
  {
    title: "Financial Aid",
    description: "Information about financial assistance for families who need support.",
    href: "/docs/financial-aid.pdf",
  },
];

export default async function BoostersPage() {
  const { boardMembers, minutes } = await getData();
  const seasonYear = getSeasonYear();

  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-dancing text-[#C8EFCA] text-3xl mb-2">Supporting</p>
          <div className="w-10 h-[3px] bg-[#1B5E20] mb-4" />
          <h1 className="font-barlow-condensed font-black text-white uppercase text-6xl">
            Our Boosters
          </h1>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-[#F5F0E4] py-16">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Our Mission
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-6">
            Who We Are
          </h2>
          <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed">
            The Conifer Lobos Baseball Boosters is a parent-led organization
            dedicated to supporting the student-athletes of Conifer High
            School&apos;s baseball program. We fund equipment, uniforms,
            tournaments, and team events — providing every player the resources
            they need to compete at the highest level in Jeffco 5A.
          </p>
          <p className="font-barlow text-[#4A4A4A] text-base leading-relaxed mt-4">
            We believe in building character on and off the field, fostering a
            community of dedicated athletes, supportive families, and passionate
            coaches.
          </p>
        </div>
      </section>

      {/* Board Members */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            {seasonYear - 1}–{seasonYear}
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-10">
            Board Members
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* President — always shown as open vacancy */}
            <div className="bg-[#F5F0E4] border border-[#e0d8c8] rounded-xl p-5 flex items-center gap-4 opacity-70">
              <div className="w-14 h-14 rounded-full bg-[#e0d8c8] flex-shrink-0 flex items-center justify-center">
                <span className="font-barlow-condensed font-bold text-[#9E9E9E] text-xl uppercase">P</span>
              </div>
              <div>
                <p className="font-barlow font-semibold text-[#9E9E9E] text-sm italic">Position Open</p>
                <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#1B5E20] mt-0.5">
                  President
                </p>
              </div>
            </div>

            {/* CMS-driven roles in defined order */}
            {ROLE_ORDER.map((role) => {
              const member = boardMembers.find((m: any) => m.role === role);
              if (!member) return null;
              return (
                <div
                  key={member._id}
                  className="bg-[#F5F0E4] border border-[#e0d8c8] rounded-xl p-5 flex items-center gap-4"
                >
                  {member.photo ? (
                    <Image
                      src={urlFor(member.photo).width(112).height(112).fit("crop").url()}
                      alt={member.name}
                      width={56}
                      height={56}
                      unoptimized
                      className="rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-[#1B5E20] flex-shrink-0 flex items-center justify-center">
                      <span className="font-barlow-condensed font-bold text-white text-xl uppercase">
                        {member.name[0]}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="font-barlow font-semibold text-[#111111] text-sm">
                      {member.name}
                    </p>
                    <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#1B5E20] mt-0.5">
                      {member.role}
                    </p>
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="font-barlow text-[#9E9E9E] text-xs hover:text-[#1B5E20] transition-colors"
                      >
                        {member.email}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="bg-[#F5F0E4] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Downloads
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-10">
            Resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {resources.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#e0d8c8] rounded-xl p-6 flex flex-col gap-3 hover:border-[#1B5E20] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#C8EFCA] flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#1B5E20]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-barlow font-semibold text-[#111111] text-sm group-hover:text-[#1B5E20] transition-colors">
                    {r.title}
                  </p>
                  <p className="font-barlow text-[#9E9E9E] text-xs mt-1 leading-relaxed">
                    {r.description}
                  </p>
                </div>
                <span className="font-barlow font-semibold text-xs uppercase text-[#1B5E20] mt-auto">
                  Download PDF →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Meeting Minutes */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Documents
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-10">
            Meeting Minutes
          </h2>
          {minutes.length === 0 ? (
            <p className="font-barlow text-[#9E9E9E]">
              Meeting minutes will be posted here.
            </p>
          ) : (
            <div className="space-y-3">
              {minutes.map((m: any) => (
                <div
                  key={m._id}
                  className="bg-[#F5F0E4] border border-[#e0d8c8] rounded-xl p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-barlow font-semibold text-[#111111] text-sm">
                      {m.title}
                    </p>
                    <p className="font-barlow text-[#9E9E9E] text-xs mt-0.5">
                      {m.date && formatDate(m.date)}
                    </p>
                  </div>
                  {m.file?.asset?.url && (
                    <a
                      href={m.file.asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 bg-[#1B5E20] text-white font-barlow font-semibold uppercase text-xs px-3 py-1.5 rounded hover:bg-[#1B5E20]/85 transition-colors"
                    >
                      Download PDF
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-[#F5F0E4] py-16">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-2">
            Get in Touch
          </p>
          <h2 className="font-barlow-condensed font-bold uppercase text-[#111111] text-4xl mb-8">
            Contact Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white border border-[#e0d8c8] rounded-xl p-6">
              <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-1">
                Mailing Address
              </p>
              <p className="font-barlow font-semibold text-[#111111]">Conifer Baseball Boosters</p>
              <p className="font-barlow text-[#4A4A4A] text-sm">P. O. Box 125</p>
              <p className="font-barlow text-[#4A4A4A] text-sm">Conifer, CO 80433-0125</p>
            </div>
            <div className="bg-white border border-[#e0d8c8] rounded-xl p-6">
              <p className="font-barlow font-semibold uppercase text-[11px] tracking-[0.1em] text-[#9E9E9E] mb-1">
                Email
              </p>
              <p className="font-barlow font-semibold text-[#111111] mb-1">General</p>
              <a
                href="mailto:coniferbaseballboosters@gmail.com"
                className="font-barlow text-[#1B5E20] hover:underline text-sm"
              >
                coniferbaseballboosters@gmail.com
              </a>
              <p className="font-barlow font-semibold text-[#111111] mt-3 mb-1">Treasurer</p>
              <a
                href="mailto:cbb.treas@gmail.com"
                className="font-barlow text-[#1B5E20] hover:underline text-sm"
              >
                cbb.treas@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
