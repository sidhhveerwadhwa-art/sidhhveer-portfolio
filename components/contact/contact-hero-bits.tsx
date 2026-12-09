"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

const THANKS = [
  { text: "Gracias.", lang: "es", label: "Spanish" },
  { text: "Thank you.", lang: "en", label: "English" },
  { text: "धन्यवाद।", lang: "hi", label: "Hindi" },
  { text: "आभारी आहे.", lang: "mr", label: "Marathi" },
  { text: "ਧੰਨਵਾਦ।", lang: "pa", label: "Punjabi" },
  { text: "मेहरबानी।", lang: "sd-Deva", label: "Sindhi" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/** "Gracias." that cycles through thank-you in every language Veer speaks. */
export function CyclingThanks(): ReactNode {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setI((v) => (v + 1) % THANKS.length),
      i === 0 ? 3200 : 2000
    );
    return () => window.clearInterval(id);
  }, [i]);

  const item = THANKS[i] ?? THANKS[0]!;

  return (
    <div className="flex flex-col items-center gap-3">
      <h1 className="sr-only">Gracias.</h1>
      <div
        aria-hidden="true"
        className="relative flex h-[1.15em] items-center justify-center font-serif text-[3.6rem] leading-none font-medium tracking-tight text-foreground sm:text-[5rem] md:text-[6rem]"
        style={{
          fontFamily:
            "var(--font-fraunces), 'Noto Sans Devanagari', 'Noto Sans Gurmukhi', serif",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={item.text}
            lang={item.lang}
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="whitespace-nowrap"
          >
            {item.text}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {THANKS.map((t, idx) => (
          <span
            key={t.label}
            className={`h-1 rounded-full transition-all duration-500 ${
              idx === i ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25"
            }`}
          />
        ))}
      </div>
      <p className="text-foreground/40 font-mono text-[10px] tracking-[0.24em] uppercase">
        {item.label}
      </p>
    </div>
  );
}

/** Live Mumbai time, so visitors know when a reply is likely. */
export function MumbaiClock(): ReactNode {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
    const tick = (): void => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">{now ?? "—"}</span>
  );
}
