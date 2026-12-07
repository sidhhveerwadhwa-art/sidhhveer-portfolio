import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Family Managed Business Hub",
  description: "Hospitality Member at the Family Managed Business Hub (FMBH).",
  path: "/fmbh",
});

export default function FmbhPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="College Events"
      org="Family Managed Business Hub (FMBH)"
      role="Hospitality Member"
      period="Dec 2025 – Mar 2026"
      accent="#0F9D8C"
      summary="Served on the hospitality organising committee for FMBH, making sure everything was ready on the day and looking after senior and VIP guests throughout the event."
      highlights={[]}
    />
  );
}
