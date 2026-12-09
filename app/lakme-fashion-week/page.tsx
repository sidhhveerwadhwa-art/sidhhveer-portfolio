import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Lakmé Fashion Week",
  description: "Volunteering at Lakmé Fashion Week — backstage logistics and accreditation.",
  path: "/lakme-fashion-week",
});

export default function LakmeFashionWeekPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="Volunteering"
      org="Lakmé Fashion Week"
      role="Volunteer — Backstage & Accreditation"
      period="Volunteer"
      accent="#a1a1a6"
      summary="Volunteered at Lakmé Fashion Week, working on backstage logistics and on the accreditation desk — checking printing and assigning accreditations and ID cards to attendees."
      imageBefore={{
        src: "/lakme-fashion-week/backstage.webp",
        alt: "Backstage clothing racks at Lakmé Fashion Week",
        width: 1050,
        height: 1400,
      }}
      imageAfter={{
        src: "/lakme-fashion-week/accreditation-desk.webp",
        alt: "Accreditation desk with printed ID cards at Lakmé Fashion Week",
        width: 1050,
        height: 1400,
      }}
      highlights={[
        {
          title: "Backstage logistics",
          description: "Supported backstage logistics during the shows.",
        },
        {
          title: "Accreditation & ID cards",
          description:
            "Checked printing and assigned accreditations and ID cards to people at the event.",
        },
      ]}
    />
  );
}
