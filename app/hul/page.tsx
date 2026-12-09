import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hindustan Unilever Limited",
  description: "Branding & Marketing Internship at HUL — Minimalist & Nexxus.",
  path: "/hul",
});

export default function HulPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="Professional Experience"
      org="Hindustan Unilever Limited"
      role="Branding & Marketing Intern — Minimalist & Nexxus"
      period="Apr 2026 – Jun 2026"
      accent="#a1a1a6"
      summary="A branding and marketing internship at Hindustan Unilever Limited in Mumbai, managing work across two brands — Minimalist and Nexxus. It spanned competitive analysis, market research, consumer field work, category expansion research and influencer data for Nexxus."
      imageBefore={{
        src: "/hul/hul-1.webp",
        alt: "Presenting consumer research at Hindustan Unilever Limited",
        width: 1600,
        height: 900,
      }}
      imageAfter={{
        src: "/hul/hul-2.webp",
        alt: "At the HUL Mumbai office",
        width: 1023,
        height: 1280,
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
            "Conducted a 10-hour offline field research session in Thane, engaging with 16+ consumers to understand product perceptions, usage behaviour and category awareness.",
        },
        {
          title: "Consumer insights",
          description:
            "Participated in online consumer-connect sessions and translated field observations into structured internal reports for the face moisturiser and face cleanser categories.",
        },
        {
          title: "Nexxus influencer data",
          description:
            "Structured and completed missing influencer datasets for Nexxus, applying CPR and CPV calculations across entries.",
        },
        {
          title: "Category expansion research",
          description:
            "Researched adjacent FMCG categories to identify potential product verticals, market opportunities and whitespace areas.",
        },
      ]}
    />
  );
}
