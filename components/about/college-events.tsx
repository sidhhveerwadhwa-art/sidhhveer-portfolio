import type { ReactNode } from "react";

import { ExperienceList, type ExperienceEntry } from "./experience-list";

const ENTRIES: ExperienceEntry[] = [
  {
    company: "Jai Hind Business Conclave",
    role: "Marketing Vice President",
    period: "Jun 2025 – Jun 2026",
    brand: "#FFD600",
    href: "/jbc",
    logoSrc: "/logos/jbc.webp",
  },
  {
    company: "Jai Hind Digital Nexus",
    role: "Inaugural Head of Marketing",
    period: "Dec 2024 – Jun 2025",
    brand: "#1f1f1f",
    href: "/digital-nexus",
    logoSrc: "/logos/digital-nexus.webp",
  },
  {
    company: "Family Managed Business Hub (FMBH)",
    role: "Hospitality Member",
    period: "Dec 2025 – Mar 2026",
    brand: "#0F9D8C",
    href: "/fmbh",
    logoSrc: "/logos/fmbh.webp",
  },
  {
    company: "Jai Hind College Admission Committee",
    role: "Committee Member",
    period: "Apr 2025 – Jul 2025",
    brand: "#1F36C7",
    href: "/admission-committee",
    logoSrc: "/logos/jai-hind-college.webp",
  },
];

export function CollegeEvents(): ReactNode {
  return (
    <ExperienceList
      title="College Events"
      entries={ENTRIES}
      collapsedCount={ENTRIES.length}
    />
  );
}
