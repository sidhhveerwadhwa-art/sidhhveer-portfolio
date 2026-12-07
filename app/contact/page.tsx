import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ContactCard } from "@/components/contact/contact-card";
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
      <section className="relative mx-auto w-full max-w-275 overflow-hidden px-6 pt-36 pb-16 sm:px-10 sm:pt-44 sm:pb-20">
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
            className="absolute inset-0 m-auto h-2.5 w-2.5 rounded-full bg-[#FFD600]"
          />
        </div>

        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <p className="font-mono text-[11px] font-medium tracking-[0.28em] text-foreground/45 uppercase">
            Open to work — Mumbai
          </p>

          <h1 className="font-serif text-[3.4rem] leading-[0.95] font-medium tracking-tight text-foreground sm:text-[4.2rem] md:text-[4.75rem]">
            Get in touch.
          </h1>

          <p className="max-w-[36ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
            Open to{" "}
            <span className="relative inline-block font-semibold text-foreground">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0.5 -z-10 h-[0.5em] bg-[#FFD600]/75"
              />
              brand, marketing and strategy conversations
            </span>{" "}
            — reach out any time.
          </p>
        </FadeIn>
      </section>
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
