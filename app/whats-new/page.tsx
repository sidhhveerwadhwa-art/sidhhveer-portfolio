import { Dumbbell } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { LiveStreak } from "@/components/now/live-streak";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "What's New",
  description: "What Veer is currently learning, reading, and working on.",
  path: "/whats-new",
});

const SPANISH_WORDS = [
  "Hola",
  "Gracias",
  "Buenos días",
  "Me llamo Sidhhveer",
  "¿Qué tal?",
  "Marca",
  "Estrategia",
  "Hasta luego",
];

const CARD =
  "group border-foreground/10 bg-foreground/[0.04] hover:border-foreground/25 relative overflow-hidden rounded-[2rem] border p-6 transition-all duration-500 hover:-translate-y-1 sm:p-7";

function Tag({ children }: { children: ReactNode }): ReactNode {
  return (
    <span className="border-foreground/15 text-foreground/55 inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.2em] uppercase">
      {children}
    </span>
  );
}

function SpanishCard(): ReactNode {
  const stats = [
    { value: "Top 9%" as ReactNode, label: "Spanish learners" },
    { value: <LiveStreak />, label: "day streak & counting" },
    { value: "13,440", label: "total XP" },
  ];
  return (
    <div className={`${CARD} md:col-span-6`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#58CC02]/25 blur-3xl"
      />
      <div className="relative grid grid-cols-1 items-center gap-8 sm:grid-cols-[1fr_auto]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
              <Image
                src="/logos/now/duolingo.svg"
                alt="Duolingo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </span>
            <Tag>Learning</Tag>
          </div>
          <h2 className="font-serif text-[2.4rem] leading-[1] font-medium tracking-tight text-foreground sm:text-[3rem]">
            Spanish
          </h2>
          <p className="text-foreground/65 max-w-[38ch] text-[15px] leading-relaxed">
            A daily Duolingo habit &mdash; and 2026 wrapped with me in the top
            9% of Spanish learners.
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:gap-3">
            {stats.map((st) => (
              <div
                key={st.label}
                className="rounded-2xl border border-[#58CC02]/30 bg-[#58CC02]/10 p-3"
              >
                <p className="font-serif text-[1.4rem] leading-none font-medium text-foreground sm:text-[1.7rem]">
                  {st.value}
                </p>
                <p className="text-foreground/55 mt-1.5 text-[11.5px] leading-snug">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative w-44 rotate-[4deg] overflow-hidden rounded-2xl border-4 border-white/90 shadow-[0_25px_50px_-15px_rgb(0_0_0/0.8)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.04] sm:w-52">
            <Image
              src="/logos/now/duolingo-2026.webp"
              alt="Duolingo 2026 Year in Review: top 9% Spanish learner, 13,440 total XP"
              width={567}
              height={720}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>

      {/* word ticker */}
      <div className="relative mt-8 -mx-6 overflow-hidden border-y border-foreground/10 py-3 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] sm:-mx-7">
        <div className="animate-marquee flex w-max gap-6">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-6" aria-hidden={dup === 1}>
              {SPANISH_WORDS.map((w) => (
                <span
                  key={w}
                  lang="es"
                  className="font-serif text-[1.35rem] whitespace-nowrap text-foreground/80 italic"
                >
                  {w}
                  <span className="ml-6 text-[#58CC02] not-italic">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnalyticsCard(): ReactNode {
  const bars = [38, 62, 45, 80, 58, 92, 70];
  return (
    <div className={`${CARD} md:col-span-2`}>
      <div className="flex items-center justify-between">
        <Tag>Learning</Tag>
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-2">
          <Image
            src="/logos/now/google-analytics.svg"
            alt="Google Analytics"
            width={28}
            height={28}
            className="h-full w-full object-contain"
          />
        </span>
      </div>
      <h2 className="mt-4 font-serif text-[1.7rem] leading-[1.05] font-medium tracking-tight text-foreground">
        Google Analytics
      </h2>
      <p className="text-foreground/60 mt-2 text-[14px] leading-relaxed">
        GA4 — data, attribution and campaign tracking.
      </p>
      <div className="mt-6 flex h-24 items-end gap-2" aria-hidden="true">
        {bars.map((h, i) => (
          <span
            key={i}
            className="animate-bar-grow flex-1 origin-bottom rounded-t-md bg-[#E37400]/80"
            style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function BookCard(): ReactNode {
  return (
    <div className={`${CARD} md:col-span-2 [perspective:900px]`}>
      <Tag>Reading</Tag>
      <div className="mt-6 flex justify-center">
        <div className="relative h-44 w-32 transition-transform duration-700 [transform-style:preserve-3d] [transform:rotateY(-24deg)] group-hover:[transform:rotateY(-6deg)]">
          <div className="absolute inset-0 flex flex-col justify-between rounded-r-md rounded-l-sm border border-foreground/15 bg-[#ececec] p-3 text-[#18181a] shadow-[12px_12px_30px_-10px_rgb(0_0_0/0.7)]">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase opacity-60">
              James Clear
            </span>
            <span className="font-serif text-[1.35rem] leading-[1] font-semibold">
              Atomic
              <br />
              Habits
            </span>
            <span className="h-px w-8 bg-[#18181a]/40" />
          </div>
          <div className="absolute top-0 left-0 h-full w-3 -translate-x-3 origin-right rounded-l-sm bg-[#bdbdc0] [transform:rotateY(90deg)]" />
        </div>
      </div>
      <p className="text-foreground/60 mt-6 text-center text-[14px] leading-relaxed">
        Systems over goals — small habits, compounding.
      </p>
    </div>
  );
}

function FitnessCard(): ReactNode {
  return (
    <div className={`${CARD} md:col-span-2`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-3">
          <Tag>In progress</Tag>
          <h2 className="font-serif text-[1.7rem] leading-[1.05] font-medium tracking-tight text-foreground">
            Fitness journey
          </h2>
          <p className="text-foreground/60 max-w-[38ch] text-[15px] leading-relaxed">
            Training consistently — still early days, still showing up.
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF5E5B]/40 bg-[#FF5E5B]/15 transition-transform duration-500 group-hover:rotate-12">
          <Dumbbell className="h-5 w-5 text-[#FF8A80]" aria-hidden="true" />
        </span>
      </div>
      <svg
        viewBox="0 0 600 80"
        className="mt-6 h-16 w-full sm:h-20"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          d="M0 40 H170 L190 40 L205 12 L222 70 L238 22 L252 40 H380 L398 40 L412 8 L428 74 L444 26 L458 40 H600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="animate-heartbeat text-[#FF5E5B]"
          pathLength={1}
        />
      </svg>
    </div>
  );
}

export default function WhatsNewPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="relative mx-auto w-full max-w-275 px-6 pt-36 pb-12 sm:px-10 sm:pt-44 sm:pb-16">
        <span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute top-24 left-1/2 -z-10 -translate-x-1/2 font-serif text-[9rem] leading-none whitespace-nowrap text-transparent opacity-60 select-none sm:text-[14rem]"
        >
          Now
        </span>
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.28em] text-foreground/55 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-foreground" />
            </span>
            Live log
          </p>
          <h1 className="font-serif text-[3.4rem] leading-[0.95] font-medium tracking-tight text-foreground sm:text-[4.2rem] md:text-[4.75rem]">
            What&rsquo;s new.
          </h1>
          <p className="max-w-[36ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
            A running log of what I&rsquo;m{" "}
            <span className="relative inline-block font-semibold text-foreground">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 -z-10 h-[0.5em] bg-gradient-to-r from-[#FFB547]/80 via-[#FF5E5B]/70 to-[#8B5CF6]/70"
              />
              learning, reading and building
            </span>{" "}
            right now.
          </p>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-250 px-6 pb-24 sm:px-10">
        <FadeIn className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
          <SpanishCard />
          <AnalyticsCard />
          <BookCard />
          <FitnessCard />
        </FadeIn>
        <p className="text-foreground/35 mt-10 text-center font-mono text-[10px] tracking-[0.24em] uppercase">
          More coming soon — this page keeps changing
        </p>
      </section>
    </main>
  );
}
