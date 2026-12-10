import { useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/ui/lightbox";

const zoom =
  "absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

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
        <img
          src={src}
          alt={`${name} preview`}
          loading="eager"
          fetchPriority="high"
          decoding="async"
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
                <img
                  src={shot}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 352px, 48vw"
                  className={zoom}
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox items={items} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} />
    </>
  );
};
