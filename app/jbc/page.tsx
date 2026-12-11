import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Jai Hind Business Conclave",
  description: "Marketing Vice President at the Jai Hind Business Conclave.",
  path: "/jbc",
});

export default function JbcPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="College Events"
      org="Jai Hind Business Conclave"
      role="Marketing Vice President"
      period="Jun 2025 – Jun 2026"
      accent="#a1a1a6"
      summary="Led marketing, sponsorship acquisition and brand partnership initiatives across multiple college events, including the flagship conclave at Taj President, Mumbai. Earlier, served on the PR Organising Committee (2024), managing college outreach and institutional participation."
      stats={[
        { value: "~₹7.75L", label: "in sponsorships across 4 events" },
        { value: "Taj", label: "first five-star venue for the conclave" },
        { value: "2", label: "billboard zones negotiated: Bandra & Worli" },
      ]}
      imageBefore={{
        src: "/jbc/jbc-team-celebration.webp",
        alt: "JBC core team celebrating on stage at the Jai Hind Business Conclave",
        width: 1280,
        height: 853,
      }}
      imageAfter={{
        src: "/jbc/jbc-poster.webp",
        alt: "Sidhhveer Wadhwa announced as Student Joint Secretary, Marketing, JBC",
        width: 987,
        height: 1200,
      }}
      highlights={[
        {
          stat: "₹15K",
          title: "Character Day · July 2025",
          description: "Raised approximately ₹15,000 through sponsorships.",
        },
        {
          stat: "₹30K",
          title: "Case Study Competition · September 2025",
          description: "Secured approximately ₹30,000 in sponsorship funding.",
        },
        {
          stat: "₹30K",
          title: "Jingle Ball Carnival · December 2025",
          description:
            "Generated approximately ₹30,000 through sponsorships and partnerships.",
        },
        {
          stat: "₹7 lakh",
          title: "JBC Flagship Conclave · 5 June 2026",
          description:
            "Collaborated with the core team to secure approximately ₹7 lakh in sponsorship funding for the flagship event at Taj President, Mumbai.",
        },
        {
          stat: "2 zones",
          title: "Billboard negotiations",
          description:
            "Independently negotiated billboard placement deals across Bandra and Worli to enhance event visibility.",
        },
        {
          title: "PR Organising Committee · 2024",
          description:
            "Managed college outreach and coordinated institutional participation for the conclave.",
        },
      ]}
    />
  );
}
