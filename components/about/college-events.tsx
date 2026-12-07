import type { ReactNode } from "react";

import { ExperienceList, type ExperienceEntry } from "./experience-list";

const ENTRIES: ExperienceEntry[] = [
  {
    company: "Jai Hind Business Conclave",
    role: "VP Marketing",
    period: "2024 – Jun 2026",
    brand: "#FFD600",
  },
  {
    company: "Jai Hind Digital Nexus",
    role: "Head of Marketing",
    period: "Add dates",
    brand: "#1f1f1f",
  },
  {
    company: "Salon Soirée",
    role: "Marketing Manager",
    period: "Add dates",
    brand: "#444444",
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
