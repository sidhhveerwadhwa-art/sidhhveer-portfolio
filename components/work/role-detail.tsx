import Image from "next/image";
import type { ReactNode } from "react";

import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { BackLink } from "./back-link";
import { TiltCard } from "./tilt-card";

export type RoleHighlight = {
  title: string;
  description: string;
  /** optional big number shown on the card, e.g. "₹30K" */
  stat?: string;
};

export type RoleStat = { value: string; label: string };

/** Wraps money amounts and numbers in an amber highlight. */
const NUM_RE = /(₹\s?[\d,.]+\s?(?:lakh|L|K|k)?\+?|\b\d[\d,.]*\+?(?:-member|-hour|th|st|nd|rd)?\b)/g;
function emphasise(text: string): ReactNode {
  const parts = text.split(NUM_RE);
  return parts.map((part, i) =>
    i % 2 === 1 && !/^(19|20)\d\d$/.test(part) ? (
      <strong key={i} className="font-semibold text-[#F5A524]">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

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
  stats,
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
  /** optional headline numbers shown under the summary */
  stats?: RoleStat[];
}): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-160 px-6 pt-40 pb-16 sm:px-10 sm:pt-56 sm:pb-24">
        <FadeIn className="flex flex-col gap-6">
          <BackLink />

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
            {emphasise(summary)}
          </p>

          {stats && stats.length > 0 ? (
            <div
              className="grid gap-3"
              style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
            >
              {stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-[#F5A524]/25 bg-[#F5A524]/[0.07] p-4"
                >
                  <p className="font-serif text-[1.7rem] leading-none font-medium tracking-tight text-[#F5A524] sm:text-[2.2rem]">
                    {st.value}
                  </p>
                  <p className="text-foreground/60 mt-2 text-[12px] leading-snug tracking-tight sm:text-[13px]">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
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
                  {h.stat ? (
                    <p className="mb-3 font-serif text-[2rem] leading-none font-medium tracking-tight text-[#F5A524]">
                      {h.stat}
                    </p>
                  ) : null}
                  <h3 className="text-foreground text-[16px] font-semibold tracking-tight">
                    {h.title}
                  </h3>
                  <p className="text-foreground/65 mt-2 text-[14px] leading-[1.6] tracking-tight">
                    {emphasise(h.description)}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        ) : null}

        {imageAfter ? <RoleImageBlock image={imageAfter} /> : null}
      </section>

      <div className="h-12 sm:h-16" />
    </main>
  );
}
