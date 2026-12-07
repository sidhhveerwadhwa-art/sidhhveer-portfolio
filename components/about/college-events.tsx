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
