import Link from "next/link";
import type { ReactNode } from "react";

type Brand = { name: string; note: string; href: string; color: string; logo?: string; wordmark?: string };

const BRANDS: Brand[] = [
  { name: "Hindustan Unilever", color: "#1F36C7", note: "Internship", href: "/hul", logo: "/logos/hul.webp" },
  { name: "Minimalist", color: "#C9B79C", note: "HUL brand", href: "/hul", wordmark: "minimalist" },
  { name: "Nexxus", color: "#B8915A", note: "HUL brand", href: "/hul", wordmark: "NEXXUS" },
  { name: "Lakmé Fashion Week", color: "#E5484D", note: "Volunteer", href: "/lakme-fashion-week", logo: "/logos/lakme-fashion-week.webp" },
  { name: "Hobby and Me", color: "#01828F", note: "Freelance", href: "/hobby-and-me", logo: "/logos/hobby-and-me.webp" },
  { name: "Jai Hind Business Conclave", color: "#8B1E2B", note: "VP Marketing", href: "/jbc", logo: "/logos/jbc.webp" },
  { name: "Jai Hind Digital Nexus", color: "#2563EB", note: "Head of Marketing", href: "/digital-nexus", logo: "/logos/digital-nexus.webp" },
  { name: "FMBH", color: "#0F9D8C", note: "Hospitality", href: "/fmbh", logo: "/logos/fmbh.webp" },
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
            style={{ ["--brand" as string]: b.color }}
            className="focus-ring group border-foreground/10 relative flex aspect-[4/3] flex-col items-center justify-center gap-3 border-r border-b p-5 transition-colors duration-300 hover:bg-foreground/[0.05] [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r sm:[&:nth-child(4n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-last-child(-n+4)]:border-b-0"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: `radial-gradient(circle at 50% 40%, ${b.color}99, transparent 68%)` }}
            />
            <span className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-12px_var(--brand)] ring-2 ring-[var(--brand)]/0 transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-105 sm:h-20 sm:w-20">
              {b.logo ? (
                <img src={b.logo} alt="" className="h-full w-full object-cover" draggable={false} />
              ) : (
                <span className="px-1 text-center font-serif text-[13px] leading-none font-semibold tracking-tight text-[#141416] sm:text-[15px]">
                  {b.wordmark}
                </span>
              )}
            </span>
            <span className="relative flex flex-col items-center text-center">
              <span className="text-foreground/85 text-[13px] font-medium tracking-tight sm:text-[14px]">
                {b.name}
              </span>
              <span className="text-foreground/40 group-hover:text-foreground/80 font-mono text-[9.5px] tracking-[0.18em] uppercase transition-colors">
                {b.note}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
