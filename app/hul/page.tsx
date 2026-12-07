import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hindustan Unilever Limited",
  description: "Marketing internship at HUL across Minimalist and Nexxus.",
  path: "/hul",
});

export default function HulPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="Professional Experience"
      org="Hindustan Unilever Limited"
      role="Marketing Intern — Minimalist & Nexxus"
      period="Add dates"
      accent="#1F36C7"
      summary="A marketing internship at Hindustan Unilever Limited, working across two of its brands: Minimalist and Nexxus. Send over the specifics — what you worked on, the campaigns you touched, anything measurable — and I'll fill this in and swap the placeholder visuals for your own."
      highlights={[]}
    />
  );
}
