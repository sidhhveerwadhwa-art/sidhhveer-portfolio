import type { ReactNode } from "react";

import { ExperienceList, type ExperienceEntry } from "./experience-list";

const ENTRIES: ExperienceEntry[] = [
  {
    company: "Hindustan Unilever Limited",
    role: "Branding & Marketing Intern — Minimalist & Nexus",
    period: "Apr 2026 – Jun 2026",
    brand: "#1F36C7",
    href: "/hul",
    logoSrc: "/logos/hul.webp",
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
