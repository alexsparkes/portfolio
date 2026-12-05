"use client";
import "@/styles/globals.css";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { Archivo, Lexend_Deca } from "next/font/google";

// global-error replaces the root layout, so it loads its own fonts.
const display = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-display",
});
const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  variable: "--font-lexend-deca",
});

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${display.variable} ${lexendDeca.variable} min-h-screen bg-background font-sans antialiased`}
      >
        {/* Kept deliberately simple (no WebGL): this page must render even when things are broken. */}
        <main className="flex min-h-screen flex-col justify-center py-16">
          <div className="wrap w-full">
            <p
              aria-hidden
              className="type-display select-none text-[clamp(6rem,24vw,18rem)] leading-[0.8] tracking-[-0.04em] text-foreground/90"
            >
              Oops
            </p>
            <div className="hairline mt-8 border-t" />
            <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="t-section">Something broke</h1>
                <p className="t-body mt-4 text-muted-foreground">
                  That one&apos;s on me, not you. Try again, and if it keeps happening, the
                  rest of the site should still work.
                </p>
              </div>
              <Button className="lexend group gap-2 self-start lg:self-auto" size="lg" onClick={() => reset()}>
                <RotateCcw
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none"
                />
                Try again
              </Button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
