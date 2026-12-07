import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hindustan Unilever Limited",
  description: "Marketing internship at HUL across Minimalist and Nexxus.",
  path: "/hul",
});

export default function HulPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-160 px-6 pt-40 pb-16 sm:px-10 sm:pt-56 sm:pb-24">
        <FadeIn className="flex flex-col gap-6">
          <Link
            href="/"
            className="focus-ring text-foreground/60 hover:text-foreground inline-flex w-fit items-center gap-2 text-sm font-medium tracking-tight transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>

          <div>
            <p className="text-foreground/50 mb-3 text-[13px] font-semibold tracking-tight uppercase">
              Professional Experience
            </p>
            <h1 className="font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight text-foreground sm:text-[3rem]">
              Hindustan Unilever Limited
            </h1>
            <p className="text-foreground/65 mt-3 text-[18px] tracking-tight sm:text-[20px]">
              Marketing Intern &mdash; Minimalist &amp; Nexxus
            </p>
          </div>

          <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-8 sm:p-10">
            <div className="space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                A marketing internship at Hindustan Unilever Limited, working
                across two of its brands: <strong className="font-semibold text-foreground">Minimalist</strong> and{" "}
                <strong className="font-semibold text-foreground">Nexxus</strong>.
              </p>
              <p>
                Add the specifics here: what you worked on, the campaigns or
                projects you touched, and anything measurable you can point
                to.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
