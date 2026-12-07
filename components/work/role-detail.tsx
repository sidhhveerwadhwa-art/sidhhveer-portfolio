import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { TiltCard } from "./tilt-card";

export type RoleHighlight = {
  title: string;
  description: string;
};

export type RoleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

function RoleImageBlock({ image }: { image: RoleImage }): ReactNode {
  return (
    <FadeIn className="my-10 flex justify-center">
      <div className="border-foreground/8 bg-foreground/2 dark:bg-foreground/5 inline-flex max-h-130 overflow-hidden rounded-3xl border p-2">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="max-h-125 w-auto rounded-2xl object-contain"
        />
      </div>
    </FadeIn>
  );
}

export function RoleDetail({
  eyebrow,
  org,
  role,
  period,
  accent,
  summary,
  highlights,
  imageBefore,
  imageAfter,
}: {
  eyebrow: string;
  org: string;
  role: string;
  period: string;
  /** hex color used for the tilt card's gradient */
  accent: string;
  summary: string;
  highlights: RoleHighlight[];
  /** optional image shown just before the "What I did" showcase */
  imageBefore?: RoleImage;
  /** optional image shown just after the "What I did" showcase */
  imageAfter?: RoleImage;
}): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-160 px-6 pt-40 pb-16 sm:px-10 sm:pt-56 sm:pb-24">
        <FadeIn className="flex flex-col gap-6">
          <Link
            href="/"
            className="focus-ring text-foreground/60 hover:text-foreground inline-flex w-fit items-center gap-2 text-sm font-medium tracking-tight transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>

          <ScaleUnblur duration={0.8}>
            <TiltCard className="w-full">
              <div
                className="relative flex aspect-[16/9] w-full items-end overflow-hidden rounded-4xl p-8 sm:p-10"
                style={{
                  background: `linear-gradient(135deg, ${accent}33, ${accent}0d)`,
                  border: `1px solid ${accent}3d`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 30% 20%, ${accent}40, transparent 60%)`,
                  }}
                />
                <div className="relative">
                  <p className="text-foreground/50 mb-2 text-[13px] font-semibold tracking-tight uppercase">
                    {eyebrow}
                  </p>
                  <h1 className="font-serif text-[2.25rem] leading-[1.05] font-medium tracking-tight text-foreground sm:text-[3rem]">
                    {org}
                  </h1>
                  <p className="text-foreground/65 mt-2 text-[17px] tracking-tight sm:text-[19px]">
                    {role} &bull; {period}
                  </p>
                </div>
              </div>
            </TiltCard>
          </ScaleUnblur>

          <p className="text-foreground/75 mt-4 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
            {summary}
          </p>
        </FadeIn>

        {imageBefore ? <RoleImageBlock image={imageBefore} /> : null}

        {highlights.length > 0 ? (
          <FadeIn delay={0.15} className="mt-10 flex flex-col gap-4">
            <h2 className="text-foreground text-[15px] font-semibold tracking-tight">
              What I did
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="border-foreground/5 bg-foreground/2 hover:border-foreground/12 hover:bg-foreground/4 dark:bg-foreground/5 dark:hover:bg-foreground/8 rounded-3xl border p-6 transition-colors duration-200"
                >
                  <h3 className="text-foreground text-[16px] font-semibold tracking-tight">
                    {h.title}
                  </h3>
                  <p className="text-foreground/65 mt-2 text-[14px] leading-[1.6] tracking-tight">
                    {h.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        ) : null}

        {imageAfter ? <RoleImageBlock image={imageAfter} /> : null}
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
