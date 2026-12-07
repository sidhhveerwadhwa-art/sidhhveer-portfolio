import { CollegeEvents } from "@/components/about/college-events";
import { Education } from "@/components/about/education";
import { ProfessionalExperience } from "@/components/about/professional-experience";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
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

      <section
        id="professional-experience"
        className="mx-auto w-full max-w-160 scroll-mt-28 px-6 sm:px-10"
      >
        <FadeIn className="flex flex-col gap-10">
          <ProfessionalExperience />
          <CollegeEvents />
          <Education />
          <Skills />
          <Stack />
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
