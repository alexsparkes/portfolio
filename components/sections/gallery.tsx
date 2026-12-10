import { useState } from "react";
import { Flag } from "@/components/icons/flag";
import { ArrowUpRight } from "lucide-react";
import { Lightbox } from "@/components/ui/lightbox";
import { Button } from "@/components/ui/button";
import gallerydata from "@/data/gallery.json";
import meta from "@/data/gallery-meta.json";

type Photo = (typeof gallerydata)[number];

const COUNTRY_NAMES: Record<string, string> = {
  es: "Spain",
  gb: "United Kingdom",
  gb_wls: "Wales",
};

const list = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" });
const number = new Intl.NumberFormat("en-GB");

// Countries in the selection, in the order they first appear ("Spain and the UK")
const COUNTRY_SHORT: Record<string, string> = {
  es: "Spain",
  gb: "the UK",
  gb_wls: "the UK",
};
const countries = list.format([
  ...new Set(
    gallerydata.map(
      (p) => COUNTRY_SHORT[p.country_code.toLowerCase()] ?? p.country_code,
    ),
  ),
]);

const placeLabel = (p: Photo) => {
  const country = COUNTRY_NAMES[p.country_code.toLowerCase()];
  return country ? `${p.location}, ${country}` : p.location;
};

const altFor = (p: Photo) =>
  p.alt?.trim() || `Photograph taken in ${placeLabel(p)}`;

const profileLabel = `View all photos on ${meta.platform}`;

export const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);
  const total = gallerydata.length;

  return (
    <section id="gallery" className="wrap pb-20 pt-6 sm:pt-10">
      <header className="grid gap-6 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-end lg:gap-16">
        <h1 className="t-section">Gallery</h1>
        <div>
          <p className="t-body text-muted-foreground">
            I take photos wherever I end up. These {total} are from{" "}
            {countries}. The full set of {meta.photos} is on {meta.platform}.
          </p>
          <a
            href={meta.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lexend mt-3 inline-flex items-center gap-1.5 font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            {profileLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </header>

      <ul className="mt-10 grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
        {gallerydata.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-haspopup="dialog"
              aria-label={`Open photo: ${placeLabel(image)}`}
              className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-lg bg-muted text-left"
            >
              <img
                src={image.src}
                alt={altFor(image)}
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index < 2 ? "high" : undefined}
                decoding="async"
                sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, 50vw"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.03] group-hover:duration-[600ms] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end gap-2 bg-linear-to-t from-black/85 via-black/45 to-transparent px-3 pb-3 pt-12 text-white sm:gap-3 sm:px-4 sm:pb-4"
              >
                <Flag
                  code={image.country_code}
                  alt=""
                  style={{
                    height: 14,
                    width: 21,
                    objectFit: "cover",
                    borderRadius: 2,
                    flexShrink: 0,
                    marginBottom: 3,
                  }}
                />
                <span className="lexend text-xs font-medium leading-tight [text-shadow:0_1px_2px_rgb(0_0_0/0.6)] sm:text-sm">
                  {image.location}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Natural end of the page: the full collection */}
      <div className="mt-16 grid gap-8 border-t hairline pt-12 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-16 sm:mt-24">
        <h2 className="type-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.05] tracking-tight text-balance">
          The full collection lives on {meta.platform}
        </h2>
        <div>
          <p className="t-body text-muted-foreground">
            {meta.platform} is where I publish my photography: {meta.photos}{" "}
            photos from {meta.locations} locations, across{" "}
            {list.format(meta.categories)}. They have been viewed{" "}
            {number.format(meta.views)} times, and I&apos;m a top-
            {meta.topContributorRank} contributor. Every photo is{" "}
            {meta.license}.
          </p>
          <p className="lexend mt-2 text-sm text-muted-foreground">
            Figures from {meta.platform}, {meta.asOf}.
          </p>
          <Button className="lexend group mt-6 gap-2" size="lg" asChild>
            <a href={meta.profileUrl} target="_blank" rel="noopener noreferrer">
              {profileLabel}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </div>

      <Lightbox
        items={gallerydata.map((p) => ({
          src: p.src,
          alt: altFor(p),
          caption: (
            <span className="inline-flex items-center gap-2.5">
              <Flag
                code={p.country_code}
                alt=""
                style={{ height: 14, width: 21, objectFit: "cover", borderRadius: 2, flexShrink: 0 }}
              />
              {placeLabel(p)}
              <span aria-hidden className="text-white/40">·</span>
              <a
                href={meta.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/40 underline-offset-2 hover:decoration-white focus-visible:outline-white"
              >
                More on {meta.platform}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </span>
          ),
        }))}
        index={active}
        onIndexChange={setActive}
        onClose={() => setActive(null)}
      />
    </section>
  );
};
