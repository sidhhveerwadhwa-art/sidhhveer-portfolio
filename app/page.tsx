import { CollegeEvents } from "@/components/about/college-events";
import { ProfessionalExperience } from "@/components/about/professional-experience";
import { Skills } from "@/components/about/skills";
import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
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

      <section className="mx-auto w-full max-w-[40rem] px-6 sm:px-10">
        <FadeIn>
          <ProfessionalExperience />
        </FadeIn>
      </section>

      <Projects
        withHeadline
        category="personal"
        heading="Home projects"
        subheading="Independent and freelance work, built outside of coursework."
      />

      <Projects
        withHeadline
        category="college"
        heading="College projects"
        subheading="Assignments, case studies and decks from my marketing coursework."
      />

      <section className="mx-auto w-full max-w-[40rem] px-6 sm:px-10">
        <FadeIn className="flex flex-col gap-10">
          <CollegeEvents />
          <Skills />
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
