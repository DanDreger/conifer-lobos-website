"use client";

import Link from "next/link";
import { useState } from "react";

type NavLink = { label: string; href: string };
type NavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "menu"; label: string; links: NavLink[] };

const navItems: NavItem[] = [
  {
    kind: "menu",
    label: "Our Pack",
    links: [
      { label: "Varsity", href: "/team#varsity" },
      { label: "JV", href: "/team#jv" },
      { label: "L3", href: "/team#l3" },
      { label: "Coaches", href: "/team#coaches" },
      { label: "Boosters", href: "/boosters" },
      { label: "Future Lobos", href: "/future-lobos" },
    ],
  },
  { kind: "link", label: "Schedule & Events", href: "/schedule" },
  { kind: "link", label: "Fundraising", href: "/fundraising" },
  {
    kind: "menu",
    label: "Player Info",
    links: [
      { label: "Pitcher Throwing Velocity", href: "/player-info#pitcher-velocity" },
      { label: "Hitting Power Development", href: "/player-info#hitting-power" },
      { label: "Multi-Sport Supplement", href: "/player-info#multi-sport" },
    ],
  },
  { kind: "link", label: "Parent Info", href: "/parent-info" },
  { kind: "link", label: "Photos", href: "/photos" },
];

const Chevron = ({ className = "" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenMenu(null);
  };

  return (
    <nav className="bg-[#111111] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none" onClick={closeAll}>
          <span className="font-dancing text-[#C8EFCA] text-2xl leading-none">Lobos</span>
          <span className="font-barlow-condensed text-white text-[10px] uppercase tracking-[0.15em] leading-none mt-0.5">
            Conifer Baseball
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) =>
            item.kind === "link" ? (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/80 hover:text-white font-barlow font-semibold text-sm uppercase tracking-wide transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <div key={item.label} className="relative group">
                <button className="flex items-center gap-1 text-white/80 hover:text-white font-barlow font-semibold text-sm uppercase tracking-wide transition-colors">
                  {item.label}
                  <Chevron className="w-3 h-3 mt-px" />
                </button>
                {/* Dropdown — CSS hover, no JS needed on desktop */}
                <div className="absolute top-full left-0 mt-1 min-w-[230px] bg-[#111111] border border-white/10 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                  {item.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2 text-sm font-barlow font-semibold uppercase text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )
          )}

          <Link
            href="#contact"
            className="bg-[#1B5E20] hover:bg-[#1B5E20]/85 text-white font-barlow font-semibold text-sm uppercase px-4 py-2 rounded transition-colors"
          >
            Donate
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111111] border-t border-white/10 px-4 pb-4 space-y-1">
          {navItems.map((item) =>
            item.kind === "link" ? (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-white/80 font-barlow font-semibold text-sm uppercase"
                onClick={closeAll}
              >
                {item.label}
              </Link>
            ) : (
              <div key={item.label}>
                <button
                  className="flex items-center justify-between w-full py-2 text-white/80 font-barlow font-semibold text-sm uppercase"
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  aria-expanded={openMenu === item.label}
                >
                  {item.label}
                  <Chevron className={`w-3 h-3 transition-transform ${openMenu === item.label ? "rotate-180" : ""}`} />
                </button>
                {openMenu === item.label && (
                  <div className="pl-3 space-y-1 pb-1">
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block py-1 text-sm font-barlow font-semibold uppercase text-white/60 hover:text-white"
                        onClick={closeAll}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          )}

          <div className="pt-2">
            <Link
              href="#contact"
              className="block text-center bg-[#1B5E20] text-white font-barlow font-semibold text-sm uppercase px-4 py-2 rounded"
              onClick={closeAll}
            >
              Donate
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
