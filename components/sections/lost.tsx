"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroFog } from "@/components/sections/hero-fog";

/** The 404: the hero's fog, thicker, over a huge 404. The pointer is still a lantern. */
export const Lost = () => {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden py-16"
    >
      <div className="wrap w-full">
        <p
          aria-hidden
          className="type-display relative z-0 select-none text-[clamp(7rem,30vw,22rem)] leading-[0.8] tracking-[-0.04em] text-foreground/90"
        >
          404
        </p>
      </div>

      <HeroFog hostRef={ref} />

      <div className="wrap relative z-20 w-full">
        <div className="hairline mt-8 border-t" />
        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="t-section">Lost in the fog</h1>
            <p className="t-body mt-4 text-muted-foreground">
              This page doesn&apos;t exist, or it drifted off somewhere. Let&apos;s get you back.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button className="lexend group gap-2" size="lg" asChild>
              <Link href="/">
                <ArrowLeft
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5 motion-reduce:transition-none"
                />
                Back to home
              </Link>
            </Button>
            <Button variant="outline" className="lexend group gap-2" size="lg" asChild>
              <Link href="/work">
                See my work
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
