import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CollegeEvents } from "@/components/about/college-events";
import { ProfessionalExperience } from "@/components/about/professional-experience";
import { Skills } from "@/components/about/skills";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Work",
  description: "Professional experience, college leadership, and skills.",
  path: "/work",
});

export default function WorkPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-[40rem] px-6 pt-40 pb-16 sm:px-10 sm:pt-56 sm:pb-24">
        <FadeIn className="flex flex-col gap-5 pb-10 text-center sm:pb-14">
          <h1 className="font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight text-foreground md:text-[3rem]">
            Work
          </h1>
          <p className="text-foreground/65 mx-auto max-w-[36ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
            Professional experience, college leadership, and the skills I
            bring to both.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="flex flex-col gap-10">
          <ProfessionalExperience />
          <CollegeEvents />
          <Skills />
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
