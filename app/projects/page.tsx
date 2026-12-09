import { Projects } from "@/components/projects/projects";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "College Projects",
  description: "College projects and case studies.",
  path: "/projects",
});

export default function ProjectsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="relative mx-auto w-full max-w-275 px-6 pt-36 pb-16 sm:px-10 sm:pt-44 sm:pb-20">
        <span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute top-24 left-1/2 -z-10 -translate-x-1/2 font-serif text-[8rem] leading-none whitespace-nowrap text-transparent opacity-60 select-none sm:text-[13rem]"
        >
          The work
        </span>
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.28em] text-foreground/55 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFB547]/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFB547]" />
            </span>
            Selected projects
          </p>
          <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
            College projects
          </h1>
          <p className="max-w-[33ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
            Experiments, collaborations, and projects I&rsquo;m especially proud to have shipped.
          </p>
        </FadeIn>
      </section>
      <Projects />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
