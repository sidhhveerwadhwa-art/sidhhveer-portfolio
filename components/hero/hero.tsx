import Image from "next/image";
import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";

const PORTRAIT_SRC = "/veer.webp";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4">
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              Hi
              <span aria-hidden="true" className="mx-0.5">
                👋
              </span>
              , I&rsquo;m Sidhhveer
            </p>

            <h1 className="text-[3.25rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[4.35rem]">
              <span className="block whitespace-nowrap">
                Aspiring brand strategist &
              </span>
              <span className="block whitespace-nowrap">digital marketer</span>
            </h1>

            <p className="max-w-[34ch] text-[22px] leading-[1.4] tracking-tight text-foreground/65">
              Marketing student at Jai Hind College, Mumbai. Building brands,
              campaigns and small digital products, aiming for FMCG.
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="flex justify-stretch md:justify-end">
            <div className="relative aspect-square w-full max-w-72 md:max-w-80 overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <Image
                  src={PORTRAIT_SRC}
                  alt="Veer portrait"
                  fill
                  sizes="(min-width: 768px) 320px, 288px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}
