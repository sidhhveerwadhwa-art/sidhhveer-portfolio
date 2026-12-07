import Image from "next/image";
import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";

const PORTRAIT_SRC = "/veer.webp";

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

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-40 pb-24 sm:px-10 sm:pt-52 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[0.82fr_1.18fr] md:gap-14">
          <ScaleUnblur className="flex justify-center md:justify-start">
            <div className="relative">
              <div className="relative w-64 -rotate-3 border-2 border-foreground/85 bg-background p-3 shadow-[9px_9px_0_0_var(--foreground)] sm:w-72 dark:shadow-[9px_9px_0_0_rgba(255,255,255,0.14)]">
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={PORTRAIT_SRC}
                    alt="Veer portrait"
                    fill
                    sizes="(min-width: 640px) 288px, 256px"
                    className="object-cover grayscale contrast-110"
                    priority
                  />
                </div>
                <CropMarks />
              </div>

              <div className="border-foreground/20 bg-background absolute -right-5 -bottom-5 rotate-6 rounded-full border px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.2em] text-foreground/70 uppercase shadow-sm">
                Est. 2024 · Mumbai
              </div>
            </div>
          </ScaleUnblur>

          <FadeIn className="flex flex-col gap-5">
            <p className="font-mono text-[11px] font-medium tracking-[0.28em] text-foreground/45 uppercase">
              Marketing student — Mumbai
            </p>

            <h1 className="font-serif text-[3.6rem] leading-[0.95] font-medium tracking-tight text-foreground sm:text-[4.6rem] md:text-[5.1rem]">
              Meet Veer.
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

            <p className="max-w-[40ch] text-[16px] leading-[1.6] text-foreground/60">
              A marketing student at Jai Hind College, Mumbai, studying
              Digital Strategy — I care about brand thinking and honest
              campaigns. Heading into FMCG and brand management, with an
              MBA planned around 2030.
            </p>

            <HeroCtas />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
