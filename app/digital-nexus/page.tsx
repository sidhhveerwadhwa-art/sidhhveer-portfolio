import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Jai Hind Digital Nexus",
  description: "Head of Marketing at Jai Hind Digital Nexus.",
  path: "/digital-nexus",
});

export default function DigitalNexusPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="College Events"
      org="Jai Hind Digital Nexus"
      role="Head of Marketing"
      period="Add dates"
      accent="#1f1f1f"
      summary="Head of Marketing at Jai Hind Digital Nexus, running brand partnerships. Send over the specifics — what you ran, the campaigns, the numbers — and I'll fill this in and swap the placeholder visuals for your own."
      highlights={[]}
    />
  );
}
