"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Stat = { value: number; suffix?: string; label: string };

const STATS: Stat[] = [
  { value: 8, suffix: "+", label: "competitors mapped at HUL" },
  { value: 4, label: "campus marketing roles" },
  { value: 9, label: "projects in the portfolio" },
  { value: 5, label: "languages spoken" },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }): ReactNode {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="text-[#F5A524]">{suffix}</span>
    </span>
  );
}

/** Editorial numbers strip — quick proof before the detail. */
export function StatsBand(): ReactNode {
  return (
    <section
      aria-label="At a glance"
      className="mx-auto w-full max-w-275 px-6 sm:px-10"
    >
      <div className="border-foreground/10 grid grid-cols-2 border-y md:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`group flex flex-col gap-2 px-4 py-7 sm:px-6 sm:py-9 ${
              i % 2 === 1 ? "border-foreground/10 border-l" : ""
            } ${i >= 2 ? "border-foreground/10 border-t md:border-t-0" : ""} ${
              i === 2 ? "md:border-l" : ""
            }`}
          >
            <span className="text-foreground/35 font-mono text-[10px] tracking-[0.24em] uppercase">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-serif text-[3rem] leading-none font-medium tracking-tight text-foreground transition-transform duration-500 group-hover:-translate-y-1 sm:text-[4rem]">
              <CountUp to={s.value} suffix={s.suffix ?? ""} />
            </span>
            <span className="text-foreground/55 text-[13px] leading-snug tracking-tight sm:text-[14px]">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
