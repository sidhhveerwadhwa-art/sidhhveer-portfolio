import { BookOpen, Dumbbell } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "What's New",
  description: "What Veer is currently learning, reading, and working on.",
  path: "/whats-new",
});

type NowItem = {
  title: string;
  note: string;
  logoSrc?: string;
  icon?: typeof BookOpen;
  accent: string;
};

const NOW_ITEMS: NowItem[] = [
  {
    title: "Learning Spanish",
    note: "On a daily Duolingo streak, picking up Spanish bit by bit.",
    logoSrc: "/logos/now/duolingo.svg",
    accent: "#58CC02",
  },
  {
    title: "Learning Google Analytics",
    note: "Going deeper into GA4 — data, attribution, and campaign tracking.",
    logoSrc: "/logos/now/google-analytics.svg",
    accent: "#E37400",
  },
  {
    title: "Reading Atomic Habits",
    note: "James Clear, on building systems instead of chasing goals.",
    icon: BookOpen,
    accent: "#1f1f1f",
  },
  {
    title: "On a fitness journey",
    note: "Training consistently — still early days, still showing up.",
    icon: Dumbbell,
    accent: "#E23744",
  },
];

function NowCard({ item }: { item: NowItem }): ReactNode {
  const Icon = item.icon;

  return (
    <div className="border-foreground/8 bg-foreground/2 hover:border-foreground/15 hover:bg-foreground/4 dark:bg-foreground/5 dark:hover:bg-foreground/8 flex items-center gap-4 rounded-3xl border p-5 transition-colors duration-200 sm:p-6">
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-foreground/8 bg-background p-2.5"
        style={{ color: item.accent }}
      >
        {item.logoSrc ? (
          <Image
            src={item.logoSrc}
            alt={item.title}
            width={28}
            height={28}
            className="h-full w-full object-contain"
          />
        ) : Icon ? (
          <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        ) : null}
      </span>
      <div className="flex flex-col gap-0.5">
        <p className="text-[16px] font-semibold tracking-tight text-foreground sm:text-[17px]">
          {item.title}
        </p>
        <p className="text-[14px] leading-[1.45] text-foreground/60 sm:text-[15px]">
          {item.note}
        </p>
      </div>
    </div>
  );
}

export default function WhatsNewPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-36 pb-16 sm:px-10 sm:pt-44 sm:pb-20">
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <p className="font-mono text-[11px] font-medium tracking-[0.28em] text-foreground/45 uppercase">
            Currently
          </p>

          <h1 className="font-serif text-[3.4rem] leading-[0.95] font-medium tracking-tight text-foreground sm:text-[4.2rem] md:text-[4.75rem]">
            What&rsquo;s new.
          </h1>

          <p className="max-w-[36ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
            A running log of what I&rsquo;m{" "}
            <span className="relative inline-block font-semibold text-foreground">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 -z-10 h-[0.5em] bg-[#FFD600]/75"
              />
              learning, reading and building
            </span>{" "}
            right now — updated as it changes.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pb-20 sm:px-10">
        <FadeIn className="flex flex-col gap-4">
          {NOW_ITEMS.map((item) => (
            <NowCard key={item.title} item={item} />
          ))}
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
