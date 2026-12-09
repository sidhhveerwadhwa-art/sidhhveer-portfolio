import { CollegeEvents } from "@/components/about/college-events";
import { Education } from "@/components/about/education";
import { Languages } from "@/components/about/languages";
import { StatsBand } from "@/components/about/stats-band";
import { ProfessionalExperience } from "@/components/about/professional-experience";
import {
  LEFT_PHOTOS,
  ProofRail,
  ProofStrip,
  RIGHT_PHOTOS,
} from "@/components/about/proof-rail";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { Hero } from "@/components/hero/hero";
import { MarqueeBand } from "@/components/layout/marquee-band";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Home",
  description: `Welcome to ${siteConfig.name}. ${siteConfig.description}`,
  path: "/",
});

export default function HomePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col gap-20 sm:gap-28">
      <Hero />

      <MarqueeBand />

      <StatsBand />

      <section
        id="professional-experience"
        className="mx-auto w-full max-w-300 scroll-mt-28 px-6 sm:px-10"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)_minmax(0,1fr)] lg:gap-10">
          <ProofRail photos={LEFT_PHOTOS} className="hidden lg:flex" />
          <FadeIn className="home-sections flex min-w-0 flex-col gap-14">
            <ProfessionalExperience />
            <ProofStrip
              photos={[...LEFT_PHOTOS, ...RIGHT_PHOTOS]}
              className="lg:hidden"
            />
            <CollegeEvents />
            <Education />
            <Skills />
            <Stack />
            <Languages />
          </FadeIn>
          <ProofRail photos={RIGHT_PHOTOS} className="hidden lg:flex" />
        </div>
      </section>

      <div className="h-12 sm:h-16" />
    </main>
  );
}
