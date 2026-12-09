"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { navState } from "@/components/layout/smooth-scroll";

/** Goes back to exactly where you were (same scroll spot) if you came from
 *  inside the site; otherwise links to the home page. */
export function BackLink(): ReactNode {
  const router = useRouter();
  return (
    <Link
      href="/"
      onClick={(e) => {
        if (navState.inApp) {
          e.preventDefault();
          router.back();
        }
      }}
      className="focus-ring text-foreground/60 hover:text-foreground inline-flex w-fit items-center gap-2 text-sm font-medium tracking-tight transition-colors"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back
    </Link>
  );
}
