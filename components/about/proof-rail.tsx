import { ImagePlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Photo "proof" rails that sit left and right of the experience lists on
 * the home page, so visitors see the work without clicking into each role.
 * Entries without `src` render as an empty frame — drop a photo into
 * /public and add its path to fill the slot.
 */
export type ProofPhoto = {
  src?: string;
  alt: string;
  caption: string;
  href: string;
  orientation: "landscape" | "portrait";
  rotate: number;
};

export const LEFT_PHOTOS: ProofPhoto[] = [
  {
    src: "/hul/hul-1.webp",
    alt: "Work at Hindustan Unilever",
    caption: "HUL — Minimalist & Nexxus",
    href: "/hul",
    orientation: "landscape",
    rotate: -3,
  },
  {
    src: "/jbc/jbc-2.webp",
    alt: "JBC core team at the flagship conclave",
    caption: "JBC — Taj President",
    href: "/jbc",
    orientation: "landscape",
    rotate: 2.5,
  },
  {
    alt: "FMBH photo slot",
    caption: "FMBH",
    href: "/fmbh",
    orientation: "landscape",
    rotate: -2,
  },
];

export const RIGHT_PHOTOS: ProofPhoto[] = [
  {
    src: "/hul/hul-2.webp",
    alt: "Work at Hindustan Unilever",
    caption: "HUL — field research",
    href: "/hul",
    orientation: "portrait",
    rotate: 3,
  },
  {
    src: "/digital-nexus/digital-nexus-2.webp",
    alt: "Jai Hind Digital Nexus event",
    caption: "Digital Nexus",
    href: "/digital-nexus",
    orientation: "landscape",
    rotate: -2.5,
  },
  {
    alt: "Admission Committee photo slot",
    caption: "Admission Committee",
    href: "/admission-committee",
    orientation: "landscape",
    rotate: 2,
  },
];

function ProofCard({ photo }: { photo: ProofPhoto }): ReactNode {
  const aspect =
    photo.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]";
  return (
    <Link
      href={photo.href}
      className="focus-ring group block w-full rounded-xl"
      style={{ transform: `rotate(${photo.rotate}deg)` }}
    >
      <figure className="border-foreground/10 bg-foreground/[0.05] group-hover:border-foreground/30 rounded-xl border p-1.5 pb-2 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02]">
        <div
          className={`bg-foreground/5 relative w-full overflow-hidden rounded-lg ${aspect}`}
        >
          {photo.src ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 220px, 60vw"
              className="object-cover grayscale-[30%] transition-all duration-500 group-hover:grayscale-0"
            />
          ) : (
            <div className="border-foreground/15 text-foreground/35 absolute inset-1.5 flex flex-col items-center justify-center gap-1.5 rounded-md border border-dashed">
              <ImagePlus className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase">
                Photo soon
              </span>
            </div>
          )}
        </div>
        <figcaption className="text-foreground/55 group-hover:text-foreground/80 mt-2 px-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors">
          {photo.caption}
        </figcaption>
      </figure>
    </Link>
  );
}

/** Vertical rail for desktop — sticks while the lists scroll past. */
export function ProofRail({
  photos,
  className = "",
}: {
  photos: ProofPhoto[];
  className?: string;
}): ReactNode {
  return (
    <aside
      aria-label="Photos from my work"
      className={`flex-col gap-8 self-start pt-8 lg:sticky lg:top-28 ${className}`}
    >
      {photos.map((photo) => (
        <ProofCard key={photo.caption} photo={photo} />
      ))}
    </aside>
  );
}

/** Horizontal swipe strip for phones and tablets. */
export function ProofStrip({
  photos,
  className = "",
}: {
  photos: ProofPhoto[];
  className?: string;
}): ReactNode {
  return (
    <div
      aria-label="Photos from my work"
      className={`-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-8 pt-3 pb-6 sm:-mx-10 sm:px-12 [&::-webkit-scrollbar]:hidden ${className}`}
      style={{ scrollbarWidth: "none" }}
    >
      {photos.map((photo) => (
        <div key={photo.caption} className="w-[58vw] max-w-60 shrink-0 snap-center">
          <ProofCard photo={{ ...photo, orientation: "landscape" }} />
        </div>
      ))}
    </div>
  );
}
