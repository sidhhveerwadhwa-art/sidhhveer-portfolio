import Image from "next/image";
import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";

const PORTRAIT_SRC = "/veer.webp";
const BADGE_PATH_ID = "hero-badge-path";
const BADGE_TEXT = "MARKETING • BRAND STRATEGY • MUMBAI • ".repeat(2);

function CropMarks(): ReactNode {
  const base = "absolute h-4 w-4 border-foreground/70";
  return (
    <>
      <span className={`${base} -top-2 -left-2 border-t-2 border-l-2`} />
      <span className={`${base} -top-2 -right-2 border-t-2 border-r-2`} />
      <span className={`${base} -bottom-2 -left-2 border-b-2 border-l-2`} />
      <span className={`${base} -bottom-2 -right-2 border-b-2 border-r-2`} />
    </>
  );
}

function RotatingBadge(): ReactNode {
  return (
    <div className="absolute -top-6 right-0 hidden h-28 w-28 animate-[spin_18s_linear_infinite] sm:block">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <path
            id={BADGE_PATH_ID}
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
            fill="none"
          />
        </defs>
        <text
          className="fill-foreground/55 font-mono uppercase"
          fontSize="7.3"
          letterSpacing="1.4"
        >
          <textPath href={`#${BADGE_PATH_ID}`} startOffset="0%">
            {BADGE_TEXT}
          </textPath>
        </text>
      </svg>
      <span
        aria-hidden="true"
        className="absolute inset-0 m-auto h-2.5 w-2.5 rounded-full bg-[#FFD600]"
      />
    </div>
  );
}

export function Hero(): ReactNode {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="mx-auto w-full max-w-275 px-6 pt-40 pb-24 sm:px-10 sm:pt-52 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[0.82fr_1.18fr] md:gap-14">
          <ScaleUnblur className="flex justify-center md:justify-start">
            <div className="relative">
              <div className="relative w-64 -rotate-3 border-2 border-foreground/85 bg-background p-3 shadow-[9px_9px_0_0_var(--foreground)] sm:w-72 dark:shadow-[9px_9px_0_0_rgba(255,255,255,0.14)]">
                <div className="relative aspect-square w-full overflow-hidden rounded-full">
                  <div className="absolute top-1/2 left-1/2 h-[145%] w-[145%] -translate-x-1/2 -translate-y-1/2 animate-[spin_10s_linear_infinite]">
                    <Image
                      src={PORTRAIT_SRC}
                      alt="Sidhhveer portrait"
                      fill
                      sizes="(min-width: 640px) 288px, 256px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                <CropMarks />
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-6 h-6 w-16 -rotate-6 bg-[#FFD600]/55 shadow-sm"
                />
              </div>

              <div className="border-foreground/20 bg-background absolute -right-5 -bottom-5 rotate-6 rounded-full border px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.2em] text-foreground/70 uppercase shadow-sm">
                Veer 21 Mumbai
              </div>
            </div>
          </ScaleUnblur>

          <FadeIn className="relative flex flex-col gap-5">
            <RotatingBadge />

            <p className="font-mono text-[11px] font-medium tracking-[0.28em] text-foreground/45 uppercase">
              Marketing student — Mumbai
            </p>

            <h1 className="font-serif text-[3.6rem] leading-[0.95] font-medium tracking-tight text-foreground sm:text-[4.6rem] md:text-[5.1rem]">
              Meet Sidhhveer.
            </h1>

            <p className="max-w-[32ch] text-[21px] leading-[1.35] tracking-tight text-foreground/70 sm:text-[23px]">
              I traded{" "}
              <span className="text-foreground/40 line-through decoration-2">
                quick content
              </span>{" "}
              for{" "}
              <span className="relative inline-block font-semibold text-foreground">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0.5 -z-10 h-[0.55em] bg-[#FFD600]/75"
                />
                timeless brand work
              </span>
              .
            </p>

            <p className="max-w-[42ch] text-[18px] leading-[1.65] text-foreground/60 sm:text-[19px]">
              A marketing student at Jai Hind College, Mumbai, studying
              Digital Strategy — I care about brand thinking and honest
              campaigns, and the work where strategy actually meets the
              craft.
            </p>

            <HeroCtas />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
