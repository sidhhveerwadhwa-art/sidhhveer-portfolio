import type { ReactNode } from "react";

const STAR_COLORS = ["#FFB547", "#FF5E5B", "#8B5CF6", "#2EC4B6"];

const WORDS = [
  "Brand Strategy",
  "FMCG",
  "Consumer Insight",
  "Campaigns",
  "Content",
  "Partnerships",
  "Google Ads",
  "Storytelling",
];

function Row({
  reverse = false,
  outlined = false,
}: {
  reverse?: boolean;
  outlined?: boolean;
}): ReactNode {
  const items = [...WORDS, ...WORDS];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex shrink-0 items-center gap-8 pr-8 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex shrink-0 items-center gap-8"
            aria-hidden={dup === 1}
          >
            {items.map((w, i) => (
              <span key={`${w}-${i}`} className="flex items-center gap-8">
                <span
                  className={`font-serif text-[2.2rem] leading-none tracking-tight whitespace-nowrap sm:text-[3.2rem] ${
                    outlined
                      ? "text-outline text-transparent"
                      : "text-foreground/85"
                  }`}
                >
                  {w}
                </span>
                <span className="text-[1.4rem]" style={{ color: STAR_COLORS[i % STAR_COLORS.length] }}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two counter-scrolling word bands — a visual breather between sections. */
export function MarqueeBand(): ReactNode {
  return (
    <div className="overflow-hidden py-4">
      <section
        aria-label="What I work on"
        className="border-foreground/8 bg-foreground/[0.03] relative -rotate-[1.2deg] border-y [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] py-5"
      >
        <div className="flex flex-col gap-3">
          <Row />
          <Row reverse outlined />
        </div>
      </section>
    </div>
  );
}
