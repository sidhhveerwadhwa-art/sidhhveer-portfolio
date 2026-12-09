import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  PenLine,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

/**
 * Project mockups are placeholders. Replace the images in public/projects with your own work.
 */

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  logoSlug?: string;
  title: string;
  description: string;
  meta: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  noExternalLink?: boolean;
};

const PROJECTS: Project[] = [
  {
    id: "gyansthan",
    icon: PenLine,
    iconLabel: "Gyansthan",
    title: "Gyansthan content & shoots",
    description:
      "Wrote educational, topic-driven content across formats and coordinated a team on production shoots for reels and social.",
    meta: "Content Writer Intern · Sep – Nov 2025",
  },
  {
    id: "hakim",
    icon: Layers,
    iconLabel: "Hakim Aalim presentation",
    title: "Hakim Aalim presentation",
    description: "A presentation on Hakim Aalim.",
    meta: "Presentation",
    image: "/projects/project-8.webp",
    imageAlt: "Hakim Aalim presentation preview",
    href: "https://www.canva.com/design/DAGrVvvrIgI/3VPsuN8w4YSxkj63AX8LRw/edit",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section id="my-work" className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              My work
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              From playful experiments to thoughtful systems, a look at the
              work I&rsquo;m proud to have shipped.
            </p>
          </FadeIn>
        ) : null}

        <div className="mx-auto grid max-w-190 grid-cols-1 gap-x-6 gap-y-10 pt-4 sm:grid-cols-2">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-16">
            <Link
              href="/projects"
              className="border-foreground/8 focus-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  const number = String(index + 1).padStart(2, "0");
  const card = (
    <article className="group relative h-full">
      {/* folder tab */}
      <span className="border-foreground/10 bg-foreground/[0.04] text-foreground/55 absolute -top-6 left-0 inline-flex h-6 items-center gap-1.5 rounded-t-lg border border-b-0 px-3 font-mono text-[10px] tracking-[0.2em] uppercase">
        No. {number}
      </span>
      <div className="border-foreground/10 bg-foreground/[0.04] group-hover:border-foreground/25 flex h-full flex-col gap-3 rounded-2xl rounded-tl-none border p-2.5 transition-all duration-300 group-hover:-translate-y-1 group-hover:-rotate-[0.6deg]">
        <div className="bg-foreground/5 ring-foreground/5 relative aspect-[4/3] w-full overflow-hidden rounded-xl ring-1">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
              className="object-cover grayscale-[35%] transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
              priority={index < 3}
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center gap-3"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, color-mix(in srgb, var(--foreground) 7%, transparent) 0 1px, transparent 1px 22px)",
              }}
            >
              <Icon className="text-foreground/50 h-6 w-6" aria-hidden="true" />
              <span className="text-foreground font-serif text-[1.9rem] leading-none tracking-tight">
                {project.iconLabel}
              </span>
            </div>
          )}
          <span className="bg-background/85 border-foreground/10 absolute top-2.5 left-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg border backdrop-blur">
            {project.logoSlug ? (
              <img
                src={`https://cdn.simpleicons.org/${project.logoSlug}/ececec`}
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5"
                draggable={false}
              />
            ) : (
              <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-1.5 px-1.5 pb-1.5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-foreground text-[16px] leading-[1.25] font-medium tracking-tight sm:text-[17px]">
              {project.title}
            </h3>
            {project.href ? (
              <ArrowUpRight
                className="text-foreground/40 group-hover:text-foreground mt-0.5 h-4 w-4 shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            ) : null}
          </div>
          <p className="text-foreground/60 line-clamp-2 text-[13.5px] leading-normal tracking-tight">
            {project.description}
          </p>
          <p className="text-foreground/40 mt-auto pt-2 font-mono text-[10px] tracking-[0.18em] uppercase">
            {project.meta}
          </p>
        </div>
      </div>
    </article>
  );
  return (
    <FadeIn
      id={project.id}
      delay={Math.min((index % 3) * 0.06, 0.2)}
      className="scroll-mt-28"
    >
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring block h-full rounded-2xl"
          aria-label={`${project.title} (opens in a new tab)`}
        >
          {card}
        </a>
      ) : (
        card
      )}
    </FadeIn>
  );
}
