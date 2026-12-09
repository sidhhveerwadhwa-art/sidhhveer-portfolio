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
      accent="#a1a1a6"
      summary="Served as a Hospitality Committee Member for FMBH at Jai Hind College, managing guest hospitality and on-ground coordination for college events to ensure a seamless experience for distinguished guests, business professionals and attendees."
      highlights={[
        {
          title: "Crowd management",
          description:
            "Facilitated crowd management for 300+ attendees within the auditorium, alongside 50–80 guests participating in external high-tea and networking gatherings.",
        },
        {
          title: "Guest reception & coordination",
          description:
            "Assisted in guest reception, attendee guidance and hospitality operations, maintaining smooth movement between event venues and networking spaces.",
        },
        {
          title: "Professional engagement",
          description:
            "Interacted with senior professionals, business leaders and distinguished guests, supporting relationship-building and professional engagement.",
        },
        {
          title: "Event-day coordination",
          description:
            "Coordinated with the hospitality team to manage event-day requirements, guest assistance and overall attendee experience.",
        },
      ]}
    />
  );
}
