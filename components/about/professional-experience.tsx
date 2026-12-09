import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ExperienceList, type ExperienceEntry } from "./experience-list";

const MORE_ENTRIES: ExperienceEntry[] = [
  {
    company: "Hobby and Me",
    role: "Creative Content & Blog Writer",
    period: "Freelance project",
    brand: "#3a3a3e",
    href: "/hobby-and-me",
    logoSrc: "/logos/hobby-and-me.webp",
  },
  {
    company: "Lakmé Fashion Week",
    role: "Volunteer — Backstage & Accreditation",
    period: "Volunteer",
    brand: "#3a3a3e",
    href: "/lakme-fashion-week",
    logoSrc: "/logos/lakme-fashion-week.webp",
  },
];

const HIGHLIGHTS = [
  { stat: "8+", label: "competitors mapped across SKUs, actives & price" },
  { stat: "2", label: "brands managed — Minimalist & Nexxus" },
  { stat: "10 hr", label: "consumer connect field session in Thane" },
];

/**
 * HUL is the headline role of the portfolio, so it gets a featured card
 * (photo, stats, link) instead of a single list row.
 */
export function ProfessionalExperience(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Professional Experience
      </h3>
      <Link
        href="/hul"
        className="focus-ring group border-foreground/10 bg-foreground/[0.04] hover:border-foreground/25 block overflow-hidden rounded-4xl border p-2.5 transition-all duration-300 hover:-translate-y-0.5 sm:p-3"
      >
        <div className="bg-foreground/5 relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
          <Image
            src="/hul/hul-office.webp"
            alt="House of Lakmé at the Hindustan Unilever campus"
            fill
            sizes="(min-width: 1024px) 620px, 100vw"
            className="object-cover object-[50%_64%] transition-transform duration-700 group-hover:scale-[1.03]"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
          />
          <span className="bg-background/80 border-foreground/15 absolute top-3 left-3 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-foreground/80 uppercase backdrop-blur">
            Featured role
          </span>
          <div className="absolute right-4 bottom-4 left-4 flex items-end gap-3 sm:right-5 sm:bottom-5 sm:left-5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-white ring-1 ring-white/20 sm:h-14 sm:w-14">
              <img
                src="/logos/hul.webp"
                alt=""
                width={56}
                height={56}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </span>
            <div className="min-w-0">
              <p className="font-serif text-[1.55rem] leading-[1.05] font-medium tracking-tight text-white sm:text-[2rem]">
                Hindustan Unilever Limited
              </p>
              <p className="mt-1 text-[13px] tracking-tight text-white/75 sm:text-[14px]">
                Branding & Marketing Intern — Minimalist & Nexxus
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 px-1 pt-3 sm:gap-3">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.label}
              className="border-foreground/8 bg-background/60 rounded-2xl border p-3 sm:p-4"
            >
              <p className="font-serif text-[1.6rem] leading-none font-medium tracking-tight text-foreground sm:text-[2rem]">
                {h.stat}
              </p>
              <p className="text-foreground/55 mt-1.5 text-[11.5px] leading-snug tracking-tight sm:text-[13px]">
                {h.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between px-2 pt-3 pb-1">
          <span className="text-foreground/45 font-mono text-[10px] tracking-[0.2em] uppercase">
            Apr 2026 – Jun 2026 · Mumbai
          </span>
          <span className="text-foreground/70 group-hover:text-foreground inline-flex items-center gap-1 text-[13px] font-medium tracking-tight transition-colors">
            View role
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
      <ExperienceList entries={MORE_ENTRIES} collapsedCount={MORE_ENTRIES.length} />
    </div>
  );
}
