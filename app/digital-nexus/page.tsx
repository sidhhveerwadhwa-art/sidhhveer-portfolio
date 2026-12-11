import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Jai Hind Digital Nexus",
  description: "Inaugural Head of Marketing at Jai Hind Digital Nexus.",
  path: "/digital-nexus",
});

export default function DigitalNexusPage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="College Events"
      org="Jai Hind Digital Nexus"
      role="Inaugural Head of Marketing"
      period="Dec 2024 – Jun 2025"
      accent="#a1a1a6"
      summary="Served as the inaugural Head of Marketing for the first edition of Jai Hind Digital Nexus, a flagship event celebrating the Bachelor of Digital Strategy programme, leading marketing initiatives, sponsorship acquisition and brand partnerships for a multi-format event featuring digital-focused competitions, industry panels and sessions with business leaders."
      stats={[
        { value: "₹50K+", label: "sponsorship funding raised" },
        { value: "1st", label: "edition, as inaugural Head of Marketing" },
        { value: "2", label: "major brands onboarded: Lakmé & Imagicaa" },
      ]}
      imageBefore={{
        src: "/digital-nexus/digital-nexus-2.webp",
        alt: "Jai Hind Digital Nexus core team",
        width: 1600,
        height: 1200,
      }}
      imageAfter={{
        src: "/digital-nexus/nexus-hod.webp",
        alt: "Sidhhveer announced as Head of Department, Jai Hind Digital Nexus",
        width: 819,
        height: 1100,
      }}
      highlights={[
        {
          stat: "Lakmé · Imagicaa",
          title: "Brand partnerships",
          description:
            "Successfully onboarded prominent brands, including Lakmé and Imagicaa, as event partners.",
        },
        {
          stat: "₹50K+",
          title: "Sponsorship funding",
          description:
            "Generated ₹50,000+ in sponsorship funding through brand partnerships and fundraising initiatives.",
        },
        {
          title: "Event execution",
          description:
            "Contributed to the execution and promotion of a multi-format event featuring digital-focused competitions, industry panel discussions and sessions with business and industry leaders.",
        },
        {
          title: "Positioning",
          description:
            "Supported the event's positioning as a platform connecting students with emerging trends in digital business, marketing and technology.",
        },
      ]}
    />
  );
}
