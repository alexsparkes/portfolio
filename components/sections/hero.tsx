"use client";

import { ArrowDown, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { HeroFog } from "@/components/sections/hero-fog";

const ease = [0.22, 1, 0.36, 1] as const;

const LINES = [
  { text: "ALEX", size: "text-[clamp(2.5rem,8vw,6.25rem)]", start: 0 },
  { text: "SPARKES", size: "text-[clamp(3.25rem,15.5vw,9.375rem)]", start: 110 },
];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const STEP_MS = 45; // how often a scrambling letter changes
const LOCK_AFTER = 200; // first letter of a line locks this long after the line starts
const LOCK_GAP = 45; // each following letter locks this much later

type Cell = { ch: string; state: "hidden" | "scramble" | "locked" };

const initialCells = () =>
  LINES.map((l) => [...l.text].map<Cell>((ch) => ({ ch, state: "scramble" })));

/**
 * The name tunes in like a radio signal: each letter flickers through the
 * alphabet, then locks, left to right. Each letter's final glyph is kept
 * (invisible) underneath so the line never changes width while it scrambles.
 */
const useDecode = (reduce: boolean | null) => {
  const [cells, setCells] = useState<Cell[][]>(initialCells);

  useEffect(() => {
    if (reduce) {
      const id = requestAnimationFrame(() =>
        setCells(LINES.map((l) => [...l.text].map((ch) => ({ ch, state: "locked" as const }))))
      );
      return () => cancelAnimationFrame(id);
    }
    const t0 = performance.now();
    let raf = 0;
    let lastStep = -1;
    const tick = (now: number) => {
      const t = now - t0;
      const step = Math.floor(t / STEP_MS);
      if (step !== lastStep) {
        lastStep = step;
        let done = true;
        const next = LINES.map((l) =>
          [...l.text].map<Cell>((ch, i) => {
            const lockAt = l.start + LOCK_AFTER + i * LOCK_GAP;
            if (t >= lockAt) return { ch, state: "locked" };
            done = false;
            return { ch: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], state: "scramble" };
          })
        );
        setCells(next);
        if (done) return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return cells;
};

const useHullTime = () => {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/London",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return time;
};

export const Hero = () => {
  const reduce = useReducedMotion();
  const cells = useDecode(reduce);
  const time = useHullTime();
  const sectionRef = useRef<HTMLElement>(null);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease, delay },
  });

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden pb-16 pt-10"
    >
      <div className="wrap w-full">
        {/* The name sits beneath the fog */}
        <h1 className="relative z-0 type-display uppercase leading-[0.9] tracking-[-0.03em]">
          <span className="sr-only">Alex Sparkes</span>
          <span aria-hidden className="block">
            {cells.map((line, li) => (
              <span key={LINES[li].text} className={`block pb-[0.06em] ${LINES[li].size}`}>
                {line.map((c, i) => (
                  <span key={i} className="relative inline-block">
                    <span className="invisible">{LINES[li].text[i]}</span>
                    <span
                      className={`absolute inset-0 text-center transition-opacity duration-150 ${
                        c.state === "hidden"
                          ? "opacity-0"
                          : c.state === "scramble"
                            ? "opacity-40"
                            : "opacity-100"
                      }`}
                    >
                      {c.ch}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>
      </div>

      <HeroFog hostRef={sectionRef} />

      {/* Plate and actions stay above the fog so they always read cleanly */}
      <div className="wrap relative z-20 w-full">
        <motion.div
          aria-hidden
          className="hairline mt-6 h-px origin-left border-t"
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
        />
        <motion.div
          className="lexend mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-base text-foreground sm:text-lg"
          {...fade(0.35)}
        >
          <p className="font-medium">
            Games and web developer, co-founder of{" "}
            <a
              href="https://heuro.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-foreground/30 decoration-1 underline-offset-[5px] transition-colors hover:decoration-foreground"
            >
              Heuro Studios
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <p className="tabular-nums text-muted-foreground">
            {time ? (
              <>
                <time>{time}</time> in Hull, UK
              </>
            ) : (
              "Hull, UK"
            )}
          </p>
        </motion.div>

        <motion.div className="mt-8 grid gap-3 sm:flex sm:flex-wrap" {...fade(0.45)}>
          <Button className="lexend group gap-2" size="lg" asChild>
            <a href="#work">
              Explore my work
              <ArrowDown
                aria-hidden
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          </Button>
          <Button variant="outline" className="lexend gap-2" size="lg" asChild>
            <a href="#contact">
              <Mail aria-hidden className="h-4 w-4" />
              Get in touch
            </a>
          </Button>
        </motion.div>
      </div>

    </section>
  );
};
