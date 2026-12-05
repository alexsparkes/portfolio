import { FC } from "react";
import { Calendar, MapPin, ExternalLink, ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import press from "@/data/press.json";

const pressDate = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

interface Project {
  name: string;
  description: string;
  url: string;
  slug?: string | null;
  technologies: string[];
}

interface Company {
  company: string;
  slug: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  logo?: string;
  logoFill?: boolean;
  website?: string;
  projects: Project[];
  responsibilities: string[];
  technologies: string[];
}

interface CompanyDetailProps {
  company: Company;
}

const chip =
  "lexend rounded-full border border-foreground/20 px-3 py-1 text-sm text-foreground/80";

const sectionGrid =
  "grid gap-4 border-t hairline pt-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16";

export const CompanyDetail: FC<CompanyDetailProps> = ({ company }) => {
  // Coverage of the company, confirmed headlines first, newest first.
  const coverage = press
    .filter((p) => p.company === company.slug)
    .sort((a, b) =>
      !!a.headline !== !!b.headline
        ? a.headline
          ? -1
          : 1
        : (b.date ?? "").localeCompare(a.date ?? "")
    );

  const logo = company.logo ?? "/logo.svg";

  return (
    <article className="wrap pb-20 pt-6 sm:pt-10">
      <Link
        href="/work"
        className="lexend group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
          aria-hidden
        />
        Back to Work
      </Link>

      <header className="mt-8 grid gap-8 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end lg:gap-16">
        <div className="min-w-0">
          <div
            className={`grid h-16 w-16 place-items-center overflow-hidden rounded-xl border ${
              company.logoFill ? "" : "bg-white"
            }`}
          >
            {/* Remote logos can be SVG; skip the optimizer so they render as-is */}
            <Image
              src={logo}
              alt={`${company.company} logo`}
              width={64}
              height={64}
              unoptimized={logo.endsWith(".svg")}
              className={
                company.logoFill
                  ? "h-full w-full object-cover"
                  : "h-12 w-12 object-contain"
              }
            />
          </div>
          <h1 className="t-section mt-6 break-words">{company.company}</h1>
          <p className="t-sub mt-3">{company.role}</p>
          <div className="lexend mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden />
              {company.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden />
              {company.location}
            </span>
          </div>
        </div>
        <div>
          <p className="t-body text-muted-foreground">{company.description}</p>
          {company.website && (
            <Button
              variant="outline"
              className="lexend mt-6 gap-2 rounded-full"
              size="lg"
              asChild
            >
              <a href={company.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" aria-hidden />
                Visit website
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Button>
          )}
        </div>
      </header>

      <div className="mt-16 space-y-12 sm:mt-24">
        {company.projects.length > 0 && (
          <section className={sectionGrid}>
            <h2 className="t-sub">Projects I worked on</h2>
            <ul className="min-w-0 border-t hairline lg:border-t-0">
              {company.projects.map((project) => (
                <li key={project.name} className="border-b hairline last:border-b-0">
                  <a
                    href={project.slug ? `/work/${project.slug}` : project.url}
                    {...(project.slug ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="group relative -mx-3 block rounded-xl px-3 py-6 pr-12 transition-colors duration-200 hover:bg-card motion-reduce:transition-none"
                  >
                    <h3 className="lexend text-xl font-semibold break-words">
                      {project.name}
                      {!project.slug && <span className="sr-only"> (opens in a new tab)</span>}
                    </h3>
                    <p className="t-body mt-2 text-[0.95rem] text-muted-foreground">
                      {project.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="lexend rounded-full border border-foreground/20 px-2.5 py-0.5 text-xs text-foreground/80"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <ArrowUpRight
                      aria-hidden
                      className="absolute right-3 top-6 h-6 w-6 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {company.responsibilities.length > 0 && (
          <section className={sectionGrid}>
            <h2 className="t-sub">What I did</h2>
            <ul className="min-w-0">
              {company.responsibilities.map((item) => (
                <li key={item} className="border-b hairline py-4 first:pt-0 last:border-b-0 last:pb-0">
                  <p className="t-body break-words text-muted-foreground">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {company.technologies.length > 0 && (
          <section className={sectionGrid}>
            <h2 className="t-sub">Technologies used</h2>
            <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
              {company.technologies.map((tech) => (
                <li key={tech} className={chip}>
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        )}

        {coverage.length > 0 && (
          <section className={sectionGrid}>
            <h2 className="t-sub">In the press</h2>
            <ul className="min-w-0">
              {coverage.map((p) => (
                <li key={p.url} className="border-b hairline last:border-b-0">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative -mx-3 block rounded-xl px-3 py-4 pr-12 transition-colors duration-200 hover:bg-card motion-reduce:transition-none"
                  >
                    <span className="lexend block text-sm text-muted-foreground">
                      {p.outlet}
                      {p.date && (
                        <>
                          {" · "}
                          <time dateTime={p.date}>{pressDate.format(new Date(p.date))}</time>
                        </>
                      )}
                    </span>
                    <span className="lexend mt-1 block text-base text-foreground">
                      {p.headline ?? "Read the article"}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-[60%] group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <div className="mt-16 border-t hairline pt-8">
        <Link
          href="/work"
          className="lexend group inline-flex items-center gap-2 font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground motion-reduce:transition-none"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
            aria-hidden
          />
          View more work
        </Link>
      </div>
    </article>
  );
};
