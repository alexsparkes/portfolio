import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const inlineLink =
  "underline decoration-foreground/30 decoration-1 underline-offset-[5px] transition-colors hover:decoration-foreground";

export const About = () => {
  return (
    <section id="about" className="bg-card">
      <div className="wrap section-y">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div>
            <h2 className="t-section mb-8">Who am I?</h2>
            <div className="space-y-5">
              <p className="t-body text-foreground">
                Hey! I&apos;m Alex, a software developer and co-founder
                of{" "}
                <a href="https://heuro.studio" target="_blank" rel="noopener noreferrer" className={inlineLink}>
                  Heuro Studios
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                , a Hull-based games and immersive digital experiences studio.
                We&apos;re building our own co-op horror game,{" "}
                <Link href="/work/sinstruck" className={inlineLink}>
                  SINSTRUCK
                </Link>
                , alongside{" "}
                <Link href="/work#work" className={inlineLink}>
                  websites for local businesses
                </Link>
                . I graduated from the
                University of Hull with a First in Computer Science for Games
                Programming, and I&apos;ve been messing around with code since
                I was little; now it&apos;s my career.
              </p>
              <p className="t-body text-muted-foreground">
                When I&apos;m not working on projects, you&apos;ll find me
                listening to music, playing video games, or taking photos.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="lexend group gap-2" size="lg" asChild>
                <Link
                  href="https://github.com/alexsparkes"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check out my code
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative rounded-full ring-1 ring-foreground/15 ring-offset-8 ring-offset-card">
              <Image
                src="/alex-sparkes.png"
                alt="Alex Sparkes"
                width={320}
                height={320}
                sizes="(min-width: 1024px) 20rem, (min-width: 640px) 18rem, 15rem"
                className="h-60 w-60 rounded-full object-cover sm:h-72 sm:w-72 lg:h-80 lg:w-80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
