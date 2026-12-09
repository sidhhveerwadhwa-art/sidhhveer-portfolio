import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hobby and Me",
  description: "Creative content and blog writing for Hobby and Me.",
  path: "/hobby-and-me",
});

export default function HobbyAndMePage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="Professional Experience"
      org="Hobby and Me"
      role="Creative Content & Blog Writer"
      period="Freelance project"
      accent="#a1a1a6"
      summary="Worked on a freelance project for Hobby and Me as a creative content and blog writer — writing blogs and designing creatives for the brand."
      imageBefore={{
        src: "/hobby-and-me/crochet-creative.webp",
        alt: "Crochet creative designed for Hobby and Me",
        width: 991,
        height: 1400,
      }}
      highlights={[
        {
          title: "Blog writing",
          description: "Wrote blogs for Hobby and Me as part of the project.",
        },
        {
          title: "Creatives",
          description: "Designed creatives for the brand's content.",
        },
      ]}
    />
  );
}
