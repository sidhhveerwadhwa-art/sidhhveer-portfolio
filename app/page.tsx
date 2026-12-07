import { CollegeEvents } from "@/components/about/college-events";
import { Education } from "@/components/about/education";
import { ProfessionalExperience } from "@/components/about/professional-experience";
import { QuickStats } from "@/components/about/quick-stats";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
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

      <section className="mx-auto w-full max-w-160 px-6 sm:px-10">
        <FadeIn>
          <QuickStats />
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-160 px-6 sm:px-10">
        <FadeIn className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
          <div className="space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
            <p>
              A <strong className="font-semibold text-foreground">marketing student</strong> at Jai Hind College, Mumbai, studying Digital Strategy. I care about <strong className="font-semibold text-foreground">brand thinking</strong> and <strong className="font-semibold text-foreground">clear, honest campaigns</strong>, and I like the work where strategy meets the craft.
            </p>
            <p>
              I started out in content and brand work, then moved into running marketing for student organisations and a marketing internship at Hindustan Unilever across the Minimalist and Nexus brands. Each one taught me something different about how a brand meets its customer.
            </p>
            <p>
              Heading into <strong className="font-semibold text-foreground">FMCG and brand management</strong> in India, with an MBA planned around 2030. I&rsquo;m always open to <strong className="font-semibold text-foreground">brand, marketing and strategy conversations</strong>.
            </p>
          </div>
        </FadeIn>
      </section>

      <section
        id="professional-experience"
        className="mx-auto w-full max-w-160 scroll-mt-28 px-6 sm:px-10"
      >
        <FadeIn className="flex flex-col gap-10">
          <Skills />
          <Education />
          <Stack />
          <ProfessionalExperience />
          <CollegeEvents />
        </FadeIn>
      </section>

      <Projects viewMoreVisible />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
