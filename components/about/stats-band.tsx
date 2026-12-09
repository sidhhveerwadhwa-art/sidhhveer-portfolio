import Link from "next/link";
import type { ReactNode } from "react";

type Brand = { name: string; note: string; href: string; logo?: string; wordmark?: string };

const BRANDS: Brand[] = [
  { name: "Hindustan Unilever", note: "Internship", href: "/hul", logo: "/logos/hul.webp" },
  { name: "Minimalist", note: "HUL brand", href: "/hul", wordmark: "minimalist" },
  { name: "Nexxus", note: "HUL brand", href: "/hul", wordmark: "NEXXUS" },
  { name: "Lakmé Fashion Week", note: "Volunteer", href: "/lakme-fashion-week", logo: "/logos/lakme-fashion-week.webp" },
  { name: "Hobby and Me", note: "Freelance", href: "/hobby-and-me", logo: "/logos/hobby-and-me.webp" },
  { name: "Jai Hind Business Conclave", note: "VP Marketing", href: "/jbc", logo: "/logos/jbc.webp" },
  { name: "Jai Hind Digital Nexus", note: "Head of Marketing", href: "/digital-nexus", logo: "/logos/digital-nexus.webp" },
  { name: "FMBH", note: "Hospitality", href: "/fmbh", logo: "/logos/fmbh.webp" },
];

/** "Worked with" wall — every brand and team, one tap from its story. */
export function StatsBand(): ReactNode {
  return (
    <section aria-label="Brands and teams I've worked with" className="mx-auto w-full max-w-275 px-6 sm:px-10">
      <div className="mb-6 flex items-end justify-between gap-6">
        <p className="font-serif text-[1.9rem] leading-[1.05] font-medium tracking-tight text-foreground sm:text-[2.4rem]">
          Brands &amp; teams
          <br className="sm:hidden" /> I&rsquo;ve worked with
          <span className="text-[#F5A524]">.</span>
        </p>
        <span className="text-foreground/40 hidden font-mono text-[10px] tracking-[0.24em] uppercase sm:block">
          Tap any to see the work
        </span>
      </div>

      <div className="border-foreground/10 grid grid-cols-2 overflow-hidden rounded-3xl border sm:grid-cols-4">
        {BRANDS.map((b) => (
          <Link
            key={b.name}
            href={b.href}
            className="focus-ring group border-foreground/10 relative flex aspect-[4/3] flex-col items-center justify-center gap-3 border-r border-b p-5 transition-colors duration-300 hover:bg-foreground/[0.05] [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r sm:[&:nth-child(4n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-last-child(-n+4)]:border-b-0"
          >
            <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white grayscale transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-105 group-hover:grayscale-0 sm:h-20 sm:w-20">
              {b.logo ? (
                <img src={b.logo} alt="" className="h-full w-full object-cover" draggable={false} />
              ) : (
                <span className="px-1 text-center font-serif text-[13px] leading-none font-semibold tracking-tight text-[#141416] sm:text-[15px]">
                  {b.wordmark}
                </span>
              )}
            </span>
            <span className="flex flex-col items-center text-center">
              <span className="text-foreground/85 text-[13px] font-medium tracking-tight sm:text-[14px]">
                {b.name}
              </span>
              <span className="text-foreground/40 group-hover:text-[#F5A524] font-mono text-[9.5px] tracking-[0.18em] uppercase transition-colors">
                {b.note}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
