"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState, type ReactNode } from "react";

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  slug?: string;
  brand?: string;
  href?: string;
  logoSrc?: string;
};

const ROW_HEIGHT = 64;
const ROW_GAP = 8;

export function ExperienceList({
  title,
  entries,
  collapsedCount = 2.5,
}: {
  title?: string;
  entries: ExperienceEntry[];
  collapsedCount?: number;
}): ReactNode {
  const [open, setOpen] = useState(false);
  const needsCollapse = entries.length > collapsedCount;
  const collapsedHeight =
    Math.floor(collapsedCount) * ROW_HEIGHT +
    Math.floor(collapsedCount) * ROW_GAP +
    (collapsedCount % 1) * ROW_HEIGHT;
  const hiddenCount = needsCollapse
    ? entries.length - Math.floor(collapsedCount)
    : 0;

  return (
    <div className="flex flex-col gap-3">
      {title ? (
        <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
          {title}
        </h3>
      ) : null}
      <div
        className={`border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-2 pt-2 sm:px-4 sm:pt-4 ${
          open || !needsCollapse ? "pb-2 sm:pb-4" : "pb-0"
        }`}
      >
        <motion.div
          className="relative"
          initial={false}
          animate={{
            height: needsCollapse && !open ? collapsedHeight : "auto",
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ overflow: "hidden" }}
        >
          <ul className="flex flex-col gap-2">
            {entries.map((entry) => {
              const rowClassName =
                "bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2 transition-colors duration-200";
              const content = (
                <>
                  <CompanyLogo entry={entry} />
                  <div className="flex min-w-0 flex-col">
                    <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                      {entry.company}
                    </span>
                    <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                      {entry.role}
                      <span className="text-foreground/30 mx-2">•</span>
                      <span className="text-foreground/55">{entry.period}</span>
                    </span>
                  </div>
                </>
              );
              return (
                <li
                  key={`${entry.company}-${entry.period}`}
                  style={{ minHeight: ROW_HEIGHT }}
                >
                  {entry.href ? (
                    <Link
                      href={entry.href}
                      className={`focus-ring hover:border-foreground/12 hover:bg-foreground/3 ${rowClassName}`}
                      style={{ minHeight: ROW_HEIGHT }}
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className={rowClassName} style={{ minHeight: ROW_HEIGHT }}>
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>

        {needsCollapse && (
          <AnimatePresence>
            {!open && (
              <motion.div
                key="fade"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0"
                style={{
                  height: ROW_HEIGHT,
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 80%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 80%)",
                }}
              />
            )}
          </AnimatePresence>
        )}

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`focus-ring text-foreground flex w-full cursor-pointer items-center justify-center gap-1.5 bg-transparent text-[15px] font-medium tracking-tight ${
              open
                ? "relative mt-4"
                : "absolute inset-x-0 bottom-0 z-10 py-3 sm:py-4"
            }`}
          >
            {open ? "Show less" : `Show ${hiddenCount} more`}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="inline-flex"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        )}
      </div>
    </div>
  );
}

function CompanyLogo({ entry }: { entry: ExperienceEntry }): ReactNode {
  const initials = entry.company.charAt(0);
  return (
    <span
      className="ring-foreground/8 inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden bg-white ring-1 dark:ring-white/10"
      aria-hidden="true"
      style={{
        borderRadius: 14,
        ...(entry.logoSrc || entry.slug ? {} : { backgroundColor: entry.brand }),
      }}
    >
      {entry.logoSrc ? (
        <img
          src={entry.logoSrc}
          alt=""
          width={48}
          height={48}
          className="h-full w-full object-cover"
          draggable={false}
        />
      ) : entry.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
          draggable={false}
        />
      ) : (
        <span className="text-[18px] font-semibold tracking-tight text-white">
          {initials}
        </span>
      )}
    </span>
  );
}
