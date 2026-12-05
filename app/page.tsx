import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Work } from "@/components/sections/work";
import { Skills } from "@/components/sections/skills";
import { Photography } from "@/components/sections/photography";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Alex Sparkes, Developer and Co-Founder" },
  description:
    "Alex Sparkes is a developer and co-founder of Heuro Studios in Hull, UK, building SINSTRUCK, a co-op horror game, alongside websites for clients.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Portfolio",
    "Software Engineer",
    "Next.js Developer",
    "TypeScript",
    "Heuro Studios",
  ],
};

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Work />
      <Photography />
    </main>
  );
}
