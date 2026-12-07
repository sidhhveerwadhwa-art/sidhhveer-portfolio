import {
  ArrowRight,
  Bot,
  Briefcase,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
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
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  href?: string;
};

const PROJECTS: Project[] = [
  {
    id: "salon",
    icon: Briefcase,
    iconLabel: "Salon Soirée",
    title: "Salon Soirée marketing documents",
    description:
      "Marketing documents for Salon Soirée, a dine-in salon concept at Jai Hind College.",
    meta: "Marketing Manager, Jai Hind College",
    imageRatio: 1024 / 768,
    image: "/projects/project-1.webp",
    imageAlt: "Salon Soirée marketing documents preview",
    href: "https://docs.google.com/presentation/d/11-a47ZYe6t1jcKb2kofHnTipiSmVSMY4DiNB8aft948/edit?slide=id.p#slide=id.p",
  },
  {
    id: "jarvis",
    icon: Bot,
    iconLabel: "Project Jarvis",
    title: "Project Jarvis presentation",
    description:
      "Presentation for Project Jarvis, a custom AI assistant built for one workflow.",
    meta: "IIDE assignment, 2026",
    imageRatio: 1024 / 768,
    image: "/projects/project-2.webp",
    imageAlt: "Project Jarvis presentation preview",
    href: "https://www.canva.com/design/DAHTBJwJbx0/fxbOy-wN9PdX6S3Uc906BA/edit",
  },
  {
    id: "lbm",
    icon: Sparkles,
    iconLabel: "Luxury Brand Management",
    title: "Luxury brand management presentation",
    description:
      "Luxury brand management deck, a Swarovski case study with a pet product line proposal.",
    meta: "Luxury Brand Management, College",
    imageRatio: 1024 / 768,
    image: "/projects/project-3.webp",
    imageAlt: "Luxury brand management presentation preview",
    href: "https://www.canva.com/design/DAHU3EcXX8g/VMWpjM5pRKtvJzsRZXtn4Q/edit",
  },
  {
    id: "paypal2",
    icon: LineChart,
    iconLabel: "PayPal",
    title: "PayPal presentation",
    description: "A PayPal presentation from my marketing coursework.",
    meta: "Presentation",
    imageRatio: 1024 / 768,
    image: "/projects/project-4.webp",
    imageAlt: "PayPal presentation preview",
    href: "https://www.canva.com/design/DAHSnk7cTLE/gpU7QIYHXCidaEtsTvxgug/edit",
  },
  {
    id: "coke",
    icon: Layers,
    iconLabel: "Coca-Cola Font Evolution",
    title: "Coca-Cola font evolution and brand identity",
    description:
      "A look at how Coca-Cola's typography and brand identity evolved over time.",
    meta: "Brand identity study",
    imageRatio: 1024 / 768,
    image: "/projects/project-5.webp",
    imageAlt: "Coca-Cola font evolution and brand identity preview",
    href: "https://www.canva.com/design/DAHRaEcTcts/XnavhrGmXcodcQkJ8icWVQ/edit",
  },
  {
    id: "canva1",
    icon: Wand2,
    iconLabel: "Canva design 1",
    title: "Canva design",
    description: "A Canva design.",
    meta: "Design",
    imageRatio: 1024 / 768,
    image: "/projects/project-6.webp",
    imageAlt: "Canva design preview",
    href: "https://www.canva.com/design/DAHDcSHcs9Y/y3yy9SeIP0qn42sHaOKZeQ/edit",
  },
  {
    id: "canva2",
    icon: Compass,
    iconLabel: "Canva design 2",
    title: "Canva design",
    description: "A Canva design.",
    meta: "Design",
    imageRatio: 1024 / 768,
    image: "/projects/project-7.webp",
    imageAlt: "Canva design preview",
    href: "https://www.canva.com/design/DAG1H4XrKz8/StX8DhgkOPhOJIYxhA3GTg/edit",
  },
  {
    id: "hakim",
    icon: Layers,
    iconLabel: "Hakim Aalim presentation",
    title: "Hakim Aalim presentation",
    description: "A presentation on Hakim Aalim.",
    meta: "Presentation",
    imageRatio: 1024 / 768,
    image: "/projects/project-8.webp",
    imageAlt: "Hakim Aalim presentation preview",
    href: "https://www.canva.com/design/DAGrVvvrIgI/3VPsuN8w4YSxkj63AX8LRw/edit",
  },
  {
    id: "brief",
    icon: Sparkles,
    iconLabel: "Brief",
    title:
      "An influencer campaign management app, with AI-generated briefs and wrap summaries.",
    description:
      "Brief is a working MVP for managing influencer campaigns, from the brief to the wrap summary.",
    meta: "Builder, 2026",
    imageRatio: 1024 / 768,
    image: "/projects/project-9.webp",
    imageAlt: "Brief influencer campaign app mockup",
  },
  {
    id: "tide",
    icon: Compass,
    iconLabel: "Tide",
    title: "A habit tracker with an ocean-line interface and no lists.",
    description:
      "Tide turns daily habits into a calm, visual rhythm. Built in Lovable.",
    meta: "Product builder, 2026",
    imageRatio: 1024 / 768,
    image: "/projects/project-10.webp",
    imageAlt: "Tide habit tracker mockup",
  },
  {
    id: "paypal",
    icon: LineChart,
    iconLabel: "PayPal",
    title:
      'PayPal Diwali 2026: "Duniya Se Ghar Tak", an integrated media plan.',
    description:
      "An integrated media plan for a spec project with TONIC Worldwide.",
    meta: "Media planning, 2026",
    imageRatio: 1024 / 768,
    image: "/projects/project-11.webp",
    imageAlt: "PayPal Diwali media plan mockup",
  },
  {
    id: "kitkat",
    icon: Wand2,
    iconLabel: "KitKat",
    title: "KitKat spec campaign: concepts and key visuals.",
    description:
      "Campaign concepts and key visuals for a KitKat pitch, developed in Bloom.",
    meta: "Spec campaign, 2026",
    imageRatio: 1024 / 768,
    image: "/projects/project-12.webp",
    imageAlt: "KitKat campaign key visual mockup",
  },
  {
    id: "reliance",
    icon: Layers,
    iconLabel: "Reliance",
    title: "Redesigning the Reliance Digital app UI and UX.",
    description:
      "A college assignment: a UI/UX redesign of the Reliance Digital app, worked out in Figma.",
    meta: "UI/UX redesign, College",
    imageRatio: 1024 / 768,
    image: "/projects/project-13.webp",
    imageAlt: "Reliance Digital app redesign mockup",
  },
  {
    id: "disney",
    icon: Bot,
    iconLabel: "Disney",
    title: "Disney Parks India: a brief and strategy.",
    description:
      "A spec campaign brief and strategy book for Disney Parks India.",
    meta: "Spec campaign, 2026",
    imageRatio: 1024 / 768,
    image: "/projects/project-14.webp",
    imageAlt: "Disney Parks India campaign mockup",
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
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              From playful experiments to thoughtful systems, a look at the work
              I&rsquo;m proud to have shipped.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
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
  const card = (
    <article className="project-card border-foreground/8 bg-background flex cursor-pointer flex-col gap-4 rounded-3xl border p-3 sm:p-3.5">
      <header className="flex items-center gap-2.5 px-1 pt-2">
        <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
          <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="text-foreground text-sm font-medium tracking-tight">
          {project.iconLabel}
        </span>
      </header>

      <div
        className="project-card__image ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1"
        style={{ aspectRatio: project.imageRatio }}
      >
        <div className="project-card__image-inner">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
            priority={index < 2}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 px-1 pb-1">
        <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
          {project.title}
        </h3>
        <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
          {project.description}
        </p>
      </div>

      <p className="text-foreground/50 px-1 pb-2 text-[12px] tracking-tight">
        {project.meta}
      </p>
    </article>
  );
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring block rounded-3xl"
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
