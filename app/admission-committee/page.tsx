import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RoleDetail } from "@/components/work/role-detail";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Jai Hind College Admission Committee",
  description: "Admission Committee Member at Jai Hind College.",
  path: "/admission-committee",
});

export default function AdmissionCommitteePage(): ReactNode {
  return (
    <RoleDetail
      eyebrow="College Events"
      org="Jai Hind College Admission Committee"
      role="Admission Committee Member"
      period="Apr 2025 – Jul 2025"
      accent="#a1a1a6"
      summary="Served on a 5-member team facilitating admissions at Jai Hind College — document verification, applicant communication, and guiding prospective students through courses, subjects and college facilities."
      imageBefore={{
        src: "/proof/admission-team-photo.webp",
        alt: "Jai Hind College Admission Committee team",
        width: 1600,
        height: 1200,
      }}
      highlights={[
        {
          title: "Admissions facilitation",
          description:
            "Assisted in facilitating admissions for 130+ students as part of a 5-member team.",
        },
        {
          title: "Document verification",
          description:
            "Coordinated online and offline document verification and applicant communication.",
        },
        {
          title: "Campus tours",
          description:
            "Conducted campus tours and guided prospective students through courses, subjects and college facilities.",
        },
        {
          title: "Student support",
          description:
            "Assisted with student queries, hospitality and admission operations during vacations and regular college days.",
        },
      ]}
    />
  );
}
