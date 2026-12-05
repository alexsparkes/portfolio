import { FC } from "react";
import { ProjectMedia } from "@/components/sections/project-media";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { SiGithub as Github, SiSteam } from "@icons-pack/react-simple-icons";
import { Button } from "@/components/ui/button";
import projects from "@/data/projects.json";

interface Project {
  slug: string;
  name: string;
  description: string;
  src: string;
  stack: string[];
  href: string;
  github?: string;
  steam_url?: string;
  gallery?: string[];
  link_label?: string;
  featured?: boolean;
  year?: string;
  status?: string;
  detailed_description?: string;
  key_features?: string[];
  technical_highlights?: string[];
}

interface ProjectDetailProps {
  project: Project;
}

const chip =
  "lexend rounded-full border border-foreground/20 px-3 py-1 text-sm text-foreground/80";

const sectionGrid =
  "grid gap-4 border-t hairline pt-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16";

/** A plain hairline-divided list, the same rows as "What I did" on company pages. */
const RowList: FC<{ items: string[] }> = ({ items }) => (
  <ul className="min-w-0">
    {items.map((item) => (
      <li key={item} className="border-b hairline py-4 first:pt-0 last:border-b-0 last:pb-0">
        <p className="t-body break-words text-muted-foreground">{item}</p>
      </li>
    ))}
  </ul>
);

export const ProjectDetail: FC<ProjectDetailProps> = ({ project }) => {
  const meta = [project.status, project.year].filter(Boolean);
  const features = project.key_features ?? [];
  const highlights = project.technical_highlights ?? [];

  // Cycle through projects.json in its own order
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next =
    projects.length > 1 ? projects[(index + 1) % projects.length] : null;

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
          <h1 className="t-section break-words">{project.name}</h1>
          {meta.length > 0 && (
            <p className="lexend mt-4 text-sm text-muted-foreground">
              {meta.join(" · ")}
            </p>
          )}
        </div>
        <div>
          <p className="t-body text-muted-foreground">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.steam_url && (
              <Button className="lexend gap-2" size="lg" asChild>
                <a href={project.steam_url} target="_blank" rel="noopener noreferrer">
                  <SiSteam className="h-4 w-4" aria-hidden />
                  Wishlist on Steam
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Button>
            )}
            <Button
              variant={project.steam_url ? "outline" : "default"}
              className="lexend gap-2"
              size="lg"
              asChild
            >
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" aria-hidden />
                {project.link_label ?? "Visit the site"}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Button>
            {project.github && (
              <Button
                variant="outline"
                className="lexend gap-2 rounded-full"
                size="lg"
                asChild
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4" aria-hidden />
                  Source code
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Button>
            )}
          </div>
        </div>
      </header>

      <ProjectMedia name={project.name} src={project.src} gallery={project.gallery} />

      <div className="mt-16 space-y-12 sm:mt-24">
        {project.detailed_description && (
          <section className={sectionGrid}>
            <h2 className="t-sub">About this project</h2>
            <p className="t-body break-words text-muted-foreground">
              {project.detailed_description}
            </p>
          </section>
        )}

        {features.length > 0 && (
          <section className={sectionGrid}>
            <h2 className="t-sub">What it does</h2>
            <RowList items={features} />
          </section>
        )}

        {highlights.length > 0 && (
          <section className={sectionGrid}>
            <h2 className="t-sub">How it&apos;s built</h2>
            <RowList items={highlights} />
          </section>
        )}

        {project.stack.length > 0 && (
          <section className={sectionGrid}>
            <h2 className="t-sub">Tech stack</h2>
            <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
              {project.stack.map((tech) => (
                <li key={tech} className={chip}>
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <nav
        aria-label="More projects"
        className="mt-16 flex flex-col-reverse gap-8 border-t hairline pt-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <Link
          href="/work"
          className="lexend group inline-flex items-center gap-2 font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground motion-reduce:transition-none"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
            aria-hidden
          />
          View more projects
        </Link>

        {next && (
          <Link
            href={`/work/${next.slug}`}
            className="group min-w-0 sm:text-right"
          >
            <span className="lexend text-sm text-muted-foreground">
              Next project{" "}
            </span>
            <span className="inline-flex max-w-full items-center gap-3">
              <span className="type-display relative break-words pb-1 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.05] tracking-tight">
                {next.name}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px bg-foreground/20"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-foreground transition-transform duration-150 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />
              </span>
              <ArrowRight
                aria-hidden
                className="h-6 w-6 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-[3px] motion-reduce:transition-none"
              />
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
};
