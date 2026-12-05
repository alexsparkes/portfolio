import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const EMAIL = "hello@alexspark.es";
const HEURO_CONTACT = "https://heuro.studio/contact";

// The CV link only appears once the PDF is actually in public/, so it never 404s.
const CV_FILE = "Alex_Sparkes_CV.pdf";
const HAS_CV = fs.existsSync(path.join(process.cwd(), "public", CV_FILE));

const COLUMNS = [
  {
    title: "Site",
    links: [
      { href: "/work", label: "Work" },
      { href: "/gallery", label: "Gallery" },
      ...(HAS_CV ? [{ href: `/${CV_FILE}`, label: "CV", external: true }] : []),
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { href: "https://github.com/alexsparkes", label: "GitHub", external: true },
      { href: "https://www.linkedin.com/in/alex-sparkes/", label: "LinkedIn", external: true },
      { href: "https://mue.photos/@alex-sparkes", label: "Mue Photos", external: true },
      { href: "https://heuro.studio", label: "Heuro Studios", external: true },
    ],
  },
];

/** Footer words rest bare, darken and draw a 1px line under the word. */
const footLink =
  "group relative inline-flex items-center gap-1 py-1.5 text-foreground/70 transition-colors duration-150 hover:text-foreground";
const underline =
  "pointer-events-none absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-foreground transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none";

/**
 * The close of every page: a sign-off with the email, two short columns,
 * then the name set across the full width, sinking off the bottom edge
 * into a soft glow. It bookends the hero's fog.
 */
export const Footer = () => (
  <footer id="contact" className="relative isolate overflow-hidden border-t hairline">
    <div className="wrap pt-20 sm:pt-28">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-24">
        <div>
          <h2 className="t-section">Say hello</h2>
          <p className="t-body mt-5 text-muted-foreground">
            Got a project or a business that needs a website? Start with Heuro Studios. If
            you&apos;ve got a question for me, just send me an email.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5">
            <a
              href={HEURO_CONTACT}
              target="_blank"
              rel="noopener noreferrer"
              className="lexend group relative inline-flex items-center gap-2 text-xl text-foreground sm:text-2xl"
            >
              Start a project with Heuro Studios
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-px bg-foreground/25 transition-colors group-hover:bg-foreground"
              />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="lexend group relative inline-flex items-center gap-2 text-lg text-foreground/80 transition-colors hover:text-foreground"
            >
              {EMAIL}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-px bg-foreground/20 transition-colors group-hover:bg-foreground"
              />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="lexend grid grid-cols-2 gap-x-16 gap-y-10 text-base">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">{col.title}</h3>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={footLink}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {l.label}
                      {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                      <span aria-hidden className={underline} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="lexend mt-20 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6 text-sm text-muted-foreground">
        <p>
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Alex Sparkes ·
          Hull, UK
        </p>
        <a href="#top" className={`${footLink} text-muted-foreground`}>
          Back to top
          <ArrowUp aria-hidden className="h-4 w-4" />
          <span aria-hidden className={underline} />
        </a>
      </div>
    </div>

    {/* The name, set across the wrap and sinking off the bottom into a glow */}
    <div aria-hidden className="relative mt-16 select-none">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[140%]"
        style={{
          background:
            "radial-gradient(60% 75% at 50% 100%, hsl(var(--foreground) / 0.22), hsl(var(--foreground) / 0.06) 55%, transparent 80%)",
        }}
      />
      <div className="wrap overflow-hidden">
        <svg
          viewBox="0 0 538 150"
          className="type-display block w-full translate-y-[9%] text-foreground"
          role="presentation"
        >
          <text
            x="0"
            y="135"
            textLength="538"
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
            style={{ fontSize: 170, letterSpacing: "-0.02em" }}
          >
            SPARKES
          </text>
        </svg>
      </div>
    </div>
  </footer>
);
