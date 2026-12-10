// components/sections/work.tsx
import type { FC } from "react";
import { Card } from "@/components/ui/card";
import projectsData from "@/data/projects.json";
import experience from "@/data/experience.json";
import { Calendar, MapPin, ArrowUpRight } from "lucide-react";

type Project = {
  slug: string;
  name: string;
  description: string;
  src: string;
  stack: string[];
  featured?: boolean;
  year?: string;
  status?: string;
  group?: "game" | "client" | "side";
};

const projects = projectsData as Project[];

export const Work: FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  const lead = projects.find((p) => p.featured);
  const games = projects.filter((p) => p.group === "game" && p !== lead);
  const clients = projects.filter((p) => p.group === "client");
  const side = projects.filter((p) => p.group === "side");

  const renderCard = (p: Project, isLead = false) => (
    <Card
      key={p.slug}
      name={p.name}
      description={p.description}
      src={p.src}
      stack={p.stack}
      href={`/work/${p.slug}`}
      isInternal
      year={p.year}
      status={p.status}
      variant={isLead ? "lead" : "default"}
    />
  );

  return (
    <section id="work" className="bg-card/50">
      <div className="wrap section-y">
        {standalone ? (
          <>
            <h1 className="t-section">My Work</h1>
            <p className="t-body mt-5 text-muted-foreground">
              A co-op horror game in progress, websites I&apos;ve built for businesses through
              Heuro Studios, and the side projects I make for fun. Each one opens into a short
              case study.
            </p>
          </>
        ) : (
          <h2 className="t-section">My Work</h2>
        )}

        {/* The game leads, then client websites (built through Heuro), then side projects */}
        <div className="mt-12">
          {lead && renderCard(lead, true)}
          {games.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">{games.map((p) => renderCard(p))}</div>
          )}

          {clients.length > 0 && (
            <div className="mt-20">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                <div>
                  <h3 className="t-sub">Websites for businesses</h3>
                  <p className="t-body mt-2 text-muted-foreground">
                    Built through my studio, Heuro Studios, for businesses in and around Hull.
                  </p>
                </div>
                <a
                  href="https://heuro.studio/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lexend group relative inline-flex items-center gap-1.5 py-1 text-base text-foreground"
                >
                  Need a website? Talk to Heuro Studios
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px bg-foreground/25 transition-colors group-hover:bg-foreground"
                  />
                </a>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">{clients.map((p) => renderCard(p))}</div>
            </div>
          )}

          {side.length > 0 && (
            <div className="mt-20">
              <h3 className="t-sub mb-6">Side projects</h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {side.map((p) => renderCard(p))}
              </div>
            </div>
          )}
        </div>

        {/* Experience */}
        <div className="mt-24">
          <h2 className="t-sub mb-6">Experience</h2>
          <ul className="border-t hairline">
            {experience.map((job) => (
              <li key={job.slug} className="border-b hairline">
                <a
                  href={`/work/company/${job.slug}`}
                  className="group relative -mx-3 flex items-start gap-4 rounded-lg px-3 py-6 transition-colors duration-200 hover:bg-card motion-reduce:transition-none sm:gap-5"
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border ${
                      "logoFill" in job && job.logoFill ? "" : "bg-white"
                    }`}
                  >
                    <img
                      src={job.logo}
                      alt={`${job.company} logo`}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className={
                        "logoFill" in job && job.logoFill
                          ? "h-full w-full object-cover"
                          : "h-8 w-8 object-contain"
                      }
                    />
                  </div>
                  <div className="min-w-0 flex-1 pr-10">
                    <h4 className="lexend text-xl font-semibold">
                      {job.company}
                    </h4>
                    <p className="lexend font-medium text-foreground/90">
                      {job.role}
                    </p>
                    <div className="lexend my-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" aria-hidden />
                        {job.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" aria-hidden />
                        {job.location}
                      </span>
                    </div>
                    <p className="t-body text-[0.95rem] text-muted-foreground">
                      {job.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="absolute right-3 top-6 h-6 w-6 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
