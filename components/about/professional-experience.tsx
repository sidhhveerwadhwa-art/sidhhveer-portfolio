import type { ReactNode } from "react";

import { ExperienceList, type ExperienceEntry } from "./experience-list";

const ENTRIES: ExperienceEntry[] = [
  {
    company: "Hindustan Unilever Limited",
    role: "Marketing Intern — Minimalist & Nexxus",
    period: "Add dates",
    brand: "#1F36C7",
    href: "/projects#hul",
  },
];

export function ProfessionalExperience(): ReactNode {
  return (
    <ExperienceList
      title="Professional Experience"
      entries={ENTRIES}
      collapsedCount={ENTRIES.length}
    />
  );
}
