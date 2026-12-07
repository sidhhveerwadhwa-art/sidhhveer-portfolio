import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hindustan Unilever Limited",
  description: "Branding & Marketing Internship at HUL — Minimalist & Nexus.",
  path: "/hul",
});

export default function HulPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="Professional Experience"
      org="Hindustan Unilever Limited"
      role="Branding & Marketing Intern — Minimalist & Nexus"
      period="Apr 2026 – Jun 2026"
      accent="#1F36C7"
      summary="A branding and marketing internship at Hindustan Unilever Limited in Mumbai, working across the Minimalist and Nexus brands — spanning competitive analysis, market research, consumer field work, and category expansion research."
      imageBefore={{
        src: "/hul/hul-1.webp",
        alt: "Presenting consumer research at Hindustan Unilever Limited",
        width: 1600,
        height: 900,
      }}
      imageAfter={{
        src: "/hul/hul-2.webp",
        alt: "HUL's product category wall at the Mumbai office",
        width: 900,
        height: 1600,
      }}
      highlights={[
        {
          title: "Competitive analysis",
          description:
            "Mapped 8+ competitor brands, including La Roche-Posay, Cetaphil, The Ordinary, The Derma Co and Deconstruct, analysing SKUs, active ingredients and price points.",
        },
        {
          title: "Market research",
          description:
            "Tracked top-selling products across Nykaa and Amazon India to identify category demand patterns and competitor traction.",
        },
        {
          title: "Consumer connect",
          description:
            "Conducted an 8-hour offline field research session in Thane, engaging with 16+ consumers to understand product perceptions, usage behaviour and category awareness.",
        },
        {
          title: "Consumer insights",
          description:
            "Participated in online consumer-connect sessions and translated field observations into structured internal reports for the face moisturiser and face cleanser categories.",
        },
        {
          title: "Category expansion research",
          description:
            "Researched adjacent FMCG categories to identify potential product verticals, market opportunities and whitespace areas.",
        },
        {
          title: "Influencer data management",
          description:
            "Collaborated with HUL's Nexus team to clean, organise and structure influencer-related data.",
        },
      ]}
    />
  );
}
