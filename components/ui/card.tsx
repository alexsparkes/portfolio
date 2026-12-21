import { ArrowUpRight } from "lucide-react";
import type { FC } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  name: string;
  description: string;
  src: string;
  stack: string[];
  href: string;
  isInternal?: boolean;
  /** "lead" = wide split card for the headline project, "default" = stacked */
  variant?: "default" | "lead";
  year?: string;
  status?: string;
  priority?: boolean;
}

export const Card: FC<CardProps> = ({
  name,
  description,
  src,
  stack,
  href,
  isInternal = false,
  variant = "default",
  year,
  status,
  priority = false,
}) => {
  const lead = variant === "lead";
  const archived = status === "Archived";
  const meta = [status, year].filter(Boolean);

  return (
    <a
      href={href}
      target={isInternal ? undefined : "_blank"}
      rel={isInternal ? undefined : "noopener noreferrer"}
      className={cn(
        // No transform on the card itself: lifting it moves it out from under
        // the pointer and makes the hover flicker at the bottom edge.
        "group relative flex h-full overflow-hidden rounded-lg border hairline bg-card/60",
        "transition-[background-color,border-color] duration-300 ease-out",
        "hover:bg-card hover:border-foreground/40",
        "focus-visible:border-foreground/40",
        "motion-reduce:transition-none",
        lead ? "flex-col md:flex-row" : "flex-col"
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-muted",
          lead ? "aspect-[16/10] md:aspect-auto md:w-[58%]" : "aspect-[16/10]"
        )}
      >
        <img
          src={src}
          alt={`${name} preview`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          sizes={
            lead
              ? "(min-width: 1024px) 40vw, (min-width: 768px) 55vw, 95vw"
              : "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 95vw"
          }
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-[filter] duration-300 ease-out motion-reduce:transition-none",
            archived && "grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0"
          )}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-black/25 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        />
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col gap-3 p-5",
          lead && "md:justify-center md:gap-4 md:p-10"
        )}
      >
        {meta.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Status and year">
            {meta.map((m) => (
              <li
                key={m}
                className={cn(
                  "lexend rounded-full px-2.5 py-0.5 text-xs font-medium",
                  m === status
                    ? "bg-foreground text-background"
                    : "border border-foreground/20 text-foreground/70"
                )}
              >
                {m}
              </li>
            ))}
          </ul>
        )}
        <h3
          className={cn(
            "type-display leading-[1.05] tracking-tight pr-10",
            "underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover:decoration-foreground motion-reduce:transition-none",
            lead ? "text-4xl md:text-5xl" : "text-3xl"
          )}
        >
          {name}
        </h3>
        <p
          className={cn(
            "lexend text-foreground/80 leading-relaxed",
            lead ? "text-base md:text-lg" : "text-[0.95rem]"
          )}
        >
          {description}
        </p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Stack">
          {stack.map((tech) => (
            <li
              key={tech}
              className="lexend rounded-full border border-foreground/20 px-2.5 py-0.5 text-xs text-foreground/80"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <span
        aria-hidden
        className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-background text-foreground transition-colors duration-300 group-hover:bg-foreground group-hover:text-background motion-reduce:transition-none"
      >
        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px motion-reduce:transition-none" />
      </span>
    </a>
  );
};
