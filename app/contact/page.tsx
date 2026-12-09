import { Clock, MapPin, Scissors, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ContactCard } from "@/components/contact/contact-card";
import {
  CyclingThanks,
  MumbaiClock,
} from "@/components/contact/contact-hero-bits";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Get in touch about projects, brand work, or opportunities.",
  path: "/contact",
});

export default function ContactPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <div
        aria-hidden="true"
        className="h-2 w-full"
        style={{
          background:
            "repeating-linear-gradient(-45deg, var(--foreground) 0 10px, transparent 10px 20px)",
          opacity: 0.6,
        }}
      />
      <section className="relative mx-auto w-full max-w-275 overflow-hidden px-6 pt-36 pb-16 sm:px-10 sm:pt-44 sm:pb-20">
        <span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute top-28 left-1/2 -z-10 -translate-x-1/2 font-serif text-[8rem] leading-none whitespace-nowrap text-transparent opacity-50 select-none sm:text-[13rem]"
        >
          Say hi
        </span>
        <div
          aria-hidden="true"
          className="absolute top-24 right-6 hidden h-24 w-24 -rotate-[10deg] items-center justify-center rounded-full border-2 border-dashed border-foreground/25 text-center font-mono text-[9px] leading-tight tracking-[0.2em] text-foreground/40 uppercase sm:flex md:right-16"
        >
          Posted
          <br />
          Mumbai
        </div>

        <div className="absolute top-20 left-1/2 hidden h-28 w-28 -translate-x-56 animate-[spin_18s_linear_infinite] sm:block">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <defs>
              <path
                id="contact-badge-path"
                d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                fill="none"
              />
            </defs>
            <text
              className="fill-foreground/45 font-mono uppercase"
              fontSize="7.3"
              letterSpacing="1.4"
            >
              <textPath href="#contact-badge-path" startOffset="0%">
                {"LET'S TALK • BRANDS & CAMPAIGNS • ".repeat(2)}
              </textPath>
            </text>
          </svg>
          <span
            aria-hidden="true"
            className="absolute inset-0 m-auto h-2.5 w-2.5 rounded-full bg-foreground"
          />
        </div>

        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <p className="font-mono text-[11px] font-medium tracking-[0.28em] text-foreground/45 uppercase">
            Open to work — Mumbai
          </p>

          <CyclingThanks />

          <p className="max-w-[36ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
            Open to{" "}
            <span className="relative inline-block font-semibold text-foreground">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 -z-10 h-[0.5em] bg-foreground/15"
              />
              brand, marketing and strategy conversations
            </span>{" "}
            — reach out any time.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {[
              { icon: MapPin, label: "Mumbai, India" },
              { icon: Clock, label: "local", clock: true },
              { icon: Sparkles, label: "Internships & freelance" },
            ].map((chip, idx) => (
              <span
                key={chip.label}
                className="border-foreground/15 bg-foreground/[0.04] text-foreground/70 inline-flex items-center gap-2 rounded-full border border-dashed px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-transform duration-300 hover:-translate-y-0.5"
                style={{ transform: `rotate(${[-2, 1.5, -1][idx]}deg)` }}
              >
                <chip.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {chip.clock ? (
                  <>
                    <MumbaiClock /> {chip.label}
                  </>
                ) : (
                  chip.label
                )}
              </span>
            ))}
          </div>
        </FadeIn>
      </section>

      <div className="relative mx-auto flex w-full max-w-275 items-center justify-center px-6 py-2 sm:px-10">
        <div
          aria-hidden="true"
          className="absolute inset-x-6 border-t border-dashed border-foreground/20 sm:inset-x-10"
        />
        <span className="bg-background text-foreground/35 relative px-3">
          <Scissors className="h-4 w-4 -rotate-90" aria-hidden="true" />
        </span>
      </div>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
