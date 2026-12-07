import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Jai Hind Business Conclave",
  description: "VP Marketing at the Jai Hind Business Conclave.",
  path: "/jbc",
});

export default function JbcPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="College Events"
      org="Jai Hind Business Conclave"
      role="VP Marketing"
      period="2024 – Jun 2026"
      accent="#FFD600"
      summary="VP Marketing at the Jai Hind Business Conclave, leading content and partnerships. Send over the specifics — what you ran, the campaigns, the numbers — and I'll fill this in and swap the placeholder visuals for your own."
      highlights={[]}
    />
  );
}
