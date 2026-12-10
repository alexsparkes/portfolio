import { useState } from "react";
import { Lightbox } from "@/components/ui/lightbox";
import { ArrowUpRight } from "lucide-react";
import gallery from "@/data/gallery.json";
import meta from "@/data/gallery-meta.json";

type Photo = (typeof gallery)[number];

// One frame per place, in this order, so the sheet travels rather than repeats.
const PLACES = ["York", "Scarborough", "Cardiff", "Hornsea", "Kingston upon Hull", "Palma de Mallorca"];

const picks = PLACES.map((place) => gallery.find((p) => p.location === place)).filter(
  (p): p is Photo => Boolean(p)
);

const COUNTRY: Record<string, string> = { es: "Spain", gb: "United Kingdom", gb_wls: "Wales" };
const altFor = (p: Photo) => {
  const country = COUNTRY[p.country_code.toLowerCase()];
  return p.alt?.trim() || `Photograph taken in ${country ? `${p.location}, ${country}` : p.location}`;
};

/**
 * A contact sheet on the home page. The site is ink and paper; colour only
 * ever arrives through images, so each frame sits in black and white and
 * develops into colour under the pointer or keyboard focus. Touch screens,
 * which have no hover, see them in colour.
 */
export const Photography = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
  <section id="photography" className="wrap section-y">
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <h2 className="t-section">Off the clock</h2>
        <p className="t-body mt-5 text-muted-foreground">
          I take photos wherever I end up. {meta.photos} of them are on {meta.platform},
          free for anyone to use.
        </p>
      </div>
      <a
        href={meta.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="lexend group inline-flex items-center gap-2 text-base underline decoration-foreground/30 decoration-1 underline-offset-[6px] transition-colors hover:decoration-foreground"
      >
        See them on {meta.platform}
        <span className="sr-only">(opens in a new tab)</span>
        <ArrowUpRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </a>
    </div>

    <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {picks.map((p, i) => (
        <li key={p.src}>
          <button
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`View larger: ${altFor(p)}`}
            aria-haspopup="dialog"
            className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-lg bg-muted"
          >
            {/*
              Two layers of the same photo (one download): colour underneath,
              a black-and-white print on top. Developing = fading the print
              out. Only opacity and transform animate, so it stays smooth;
              animating a CSS filter repaints the whole image every frame.
            */}
            <span className="absolute inset-0 block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] group-focus-visible:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <img
                src={p.src}
                alt=""
                sizes="(min-width: 1024px) 30vw, 48vw"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <img
                src={p.src}
                alt=""
                aria-hidden
                sizes="(min-width: 1024px) 30vw, 48vw"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.08] brightness-[0.97] transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none [@media(hover:none)]:hidden"
              />
            </span>
          </button>
        </li>
      ))}
    </ul>

    <Lightbox
      items={picks.map((p) => ({ src: p.src, alt: altFor(p), caption: p.location }))}
      index={open}
      onIndexChange={setOpen}
      onClose={() => setOpen(null)}
    />
  </section>
  );
};
