"use client";

import { FileDown, Linkedin, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

import { ContactCardCtas } from "./contact-card-ctas";
import { FadeIn } from "@/components/ui/motion-primitives";
import { ShaderFlow } from "../shaders/shader-flow";

const CARD_FADE_MASK =
  "radial-gradient(ellipse 90% 110% at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0.15) 100%)";

export const RESUME_HREF = "/resume/Sidhhveer_Wadhwa_Resume.pdf";
export const RESUME_FILENAME = "Sidhhveer Wadhwa Resume.pdf";

const EMAIL = "sidhhveerwadhwa@gmail.com";
const GMAIL_COMPOSE_HREF = "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL;

function isDesktopDevice() {
  if (typeof window === "undefined") return false;
  const isMobileOs = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  return window.matchMedia("(min-width: 768px)").matches && !isMobileOs;
}

type ContactLink = {
  label: string;
  href: string;
  icon: typeof Mail;
  download?: string;
  external?: boolean;
};

const STATIC_LINKS: ContactLink[] = [
  {
    label: "+91 99200 65646",
    href: "tel:+919920065646",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sidhhveer-wadhwa",
    icon: Linkedin,
  },
  {
    label: "Download Resume",
    href: RESUME_HREF,
    icon: FileDown,
    download: RESUME_FILENAME,
  },
];

export function ContactCard(): ReactNode {
  const [emailHref, setEmailHref] = useState(`mailto:${EMAIL}`);
  const isGmailCompose = emailHref === GMAIL_COMPOSE_HREF;

  useEffect(() => {
    if (isDesktopDevice()) setEmailHref(GMAIL_COMPOSE_HREF);
  }, []);

  const CONTACT_LINKS: ContactLink[] = [
    { label: EMAIL, href: emailHref, icon: Mail, external: isGmailCompose },
    ...STATIC_LINKS,
  ];

  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <FadeIn>
        <div className="relative w-full overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-25"
              style={{
                WebkitMaskImage: CARD_FADE_MASK,
                maskImage: CARD_FADE_MASK,
              }}
            >
              <ShaderFlow scale={3} brightness={3}/>
            </div>

            <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-7 md:grid-cols-[1.2fr_1fr] md:items-stretch md:gap-6 md:p-6">
              <div className="flex flex-col gap-5">
                <h2 className="font-serif text-[2.25rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[2.75rem] lg:text-[3.25rem]">
                  Let&rsquo;s connect
                </h2>
                <p className="max-w-[29ch] text-[18px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px] mb-6">
                  I&rsquo;m always open to discussing new projects, creative
                  ideas, or opportunities to be part of your visions. Just reach out!
                </p>
                <ContactCardCtas />
              </div>

              <div className="border-foreground/8 flex flex-col justify-center gap-3 rounded-[1.1rem] border bg-background p-6 sm:p-8">
                {CONTACT_LINKS.map(({ label, href, icon: Icon, download, external }) => {
                  const isExternal = external || href.startsWith("http");
                  return (
                    <Link
                      key={label}
                      href={href}
                      className="focus-ring group border-foreground/6 hover:border-foreground/15 hover:bg-foreground/2 flex items-center gap-3 rounded-xl border bg-background px-4 py-3 transition-colors"
                      {...(download
                        ? { download }
                        : isExternal
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                    >
                      <span className="border-foreground/8 text-foreground/70 group-hover:text-foreground inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-background transition-colors">
                        <Icon className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                      </span>
                      <span className="text-foreground/80 group-hover:text-foreground truncate text-[14px] font-medium tracking-tight transition-colors sm:text-[15px]">
                        {label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
