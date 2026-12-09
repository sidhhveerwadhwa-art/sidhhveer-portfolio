"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";

type Language = {
  id: string;
  name: string;
  glyph: string;
  greeting: string;
  lang: string;
  ability: string;
  learning?: boolean;
};

const LANGUAGES: Language[] = [
  {
    id: "en",
    ability: "Speak · Write",
    name: "English",
    glyph: "Aa",
    greeting: "Hi, my name is Sidhhveer Wadhwa.",
    lang: "en",
  },
  {
    id: "hi",
    ability: "Speak · Write",
    name: "Hindi",
    glyph: "अ",
    greeting: "मेरा नाम सिद्धवीर वाधवा है।",
    lang: "hi",
  },
  {
    id: "mr",
    ability: "Speak · Write",
    name: "Marathi",
    glyph: "म",
    greeting: "माझं नाव सिद्धवीर वाधवा आहे.",
    lang: "mr",
  },
  {
    id: "pa",
    ability: "Speak",
    name: "Punjabi",
    glyph: "ਪ",
    greeting: "ਮੇਰਾ ਨਾਮ ਸਿੱਧਵੀਰ ਵਾਧਵਾ ਹੈ।",
    lang: "pa",
  },
  {
    id: "sd",
    ability: "Speak",
    name: "Sindhi",
    glyph: "सि",
    greeting: "मुंहिंजो नालो सिद्धवीर वाधवा आहे।",
    lang: "sd-Deva",
  },
  {
    id: "es",
    ability: "Learning · Speak · Write",
    name: "Spanish",
    glyph: "Ñ",
    greeting: "Hola, me llamo Sidhhveer Wadhwa.",
    lang: "es",
    learning: true,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Languages(): ReactNode {
  const [activeId, setActiveId] = useState<string>("en");
  const active: Language =
    LANGUAGES.find((l) => l.id === activeId) ?? (LANGUAGES[0] as Language);

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Languages
      </h3>
      <div className="border-foreground/5 bg-foreground/5 rounded-4xl border p-2 sm:p-4">
        {/* greeting stage */}
        <div
          className="relative flex min-h-36 flex-col items-center justify-center overflow-hidden px-4 py-8 text-center sm:min-h-40"
          aria-live="polite"
        >
          <span className="text-foreground/35 absolute top-3 left-4 font-mono text-[10px] tracking-[0.22em] uppercase">
            {active.name} · {active.ability}
          </span>
          <span
            aria-hidden="true"
            className="text-foreground/[0.05] pointer-events-none absolute -right-2 -bottom-6 font-serif text-[7rem] leading-none select-none sm:text-[8.5rem]"
          >
            {active.glyph}
          </span>
          <AnimatePresence mode="wait">
            <motion.p
              key={active.id}
              lang={active.lang}
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: EASE }}
              className="relative max-w-[22ch] font-serif text-[1.7rem] leading-[1.25] font-medium tracking-tight text-foreground sm:text-[2.2rem]"
              style={{
                fontFamily:
                  "var(--font-fraunces), 'Noto Sans Devanagari', 'Noto Sans Gurmukhi', serif",
              }}
            >
              {active.greeting}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* language chips */}
        <div className="border-foreground/8 flex flex-wrap justify-center gap-2.5 border-t border-dashed pt-4 sm:gap-3">
          {LANGUAGES.map((l) => {
            const isActive = l.id === active.id;
            return (
              <button
                key={l.id}
                type="button"
                onMouseEnter={() => setActiveId(l.id)}
                onFocus={() => setActiveId(l.id)}
                onClick={() => setActiveId(l.id)}
                aria-pressed={isActive}
                className={`focus-ring inline-flex cursor-pointer items-center gap-2 rounded-full border py-1.5 pr-4 pl-1.5 text-[14px] tracking-tight transition-all duration-200 sm:text-[15px] ${
                  isActive
                    ? "border-transparent bg-gradient-to-r from-[#FFB547] via-[#FF5E5B] to-[#8B5CF6] text-[#18181a] -translate-y-0.5 shadow-[0_8px_24px_-8px_#FF5E5B]"
                    : "border-foreground/10 bg-background text-foreground/80 hover:border-foreground/25 hover:text-foreground"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-[13px] font-semibold ${
                    isActive ? "bg-background/15" : "bg-foreground/8"
                  }`}
                >
                  {l.glyph}
                </span>
                {l.name}
                <span
                  className={`font-mono text-[9px] tracking-[0.16em] uppercase ${
                    isActive ? "text-background/60" : "text-foreground/40"
                  }`}
                >
                  {l.learning ? "learning" : l.ability === "Speak" ? "speak" : "speak · write"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
