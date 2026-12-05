"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/ui/lightbox";

const zoom =
  "object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

/** A project's lead image and screenshots; any of them opens the lightbox. */
export const ProjectMedia = ({
  name,
  src,
  gallery = [],
}: {
  name: string;
  src: string;
  gallery?: string[];
}) => {
  const [open, setOpen] = useState<number | null>(null);
  const isSvg = src.endsWith(".svg");
  const all = [src, ...gallery.filter((g) => g !== src)];
  const items: LightboxItem[] = all.map((s, i) => ({
    src: s,
    alt: i === 0 ? `${name} preview` : `${name} screenshot ${i}`,
  }));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(0)}
        aria-label={`View ${name} image larger`}
        aria-haspopup="dialog"
        className="group relative mt-10 block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-lg border hairline bg-muted"
      >
        <Image
          src={src}
          alt={`${name} preview`}
          fill
          priority
          unoptimized={isSvg}
          sizes="(min-width: 1152px) 1088px, 100vw"
          className={zoom}
        />
      </button>

      {all.length > 1 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3" aria-label="Screenshots">
          {all.slice(1).map((shot, i) => (
            <li key={shot}>
              <button
                type="button"
                onClick={() => setOpen(i + 1)}
                aria-label={`View ${name} screenshot ${i + 1} of ${all.length - 1} larger`}
                aria-haspopup="dialog"
                className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-lg border hairline bg-muted"
              >
                <Image src={shot} alt="" fill sizes="(min-width: 1024px) 352px, 48vw" className={zoom} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox items={items} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} />
    </>
  );
};
