"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Headline that rises in word by word from behind a mask. */
export function RevealHeadline(): ReactNode {
  const words = ["Meet", "Sidhhveer"];
  return (
    <h1 className="font-serif text-[3.6rem] leading-[0.95] font-medium tracking-tight text-foreground sm:text-[4.6rem] md:text-[5.1rem]">
      <span className="sr-only">Meet Sidhhveer.</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.22em]">
        {words.map((w, i) => (
          <span key={w} className="inline-block overflow-hidden pb-[0.08em]">
            <motion.span
              className="inline-block"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: EASE }}
            >
              {w}
              {i === words.length - 1 ? (
                <motion.span
                  className="inline-block text-[#F5A524]"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 14, delay: 0.85 }}
                >
                  .
                </motion.span>
              ) : null}
            </motion.span>
          </span>
        ))}
      </span>
    </h1>
  );
}
