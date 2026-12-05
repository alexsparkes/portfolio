import { Work } from "@/components/sections/work";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Alex Sparkes: SINSTRUCK, a co-op horror game, client websites built at Heuro Studios, and side projects like Mue Tab.",
  alternates: {
    canonical: "/work",
  },
  keywords: [
    "Alex Sparkes Projects",
    "Web Development Portfolio",
    "Next.js Case Studies",
  ],
};

export default function WorkPage() {
  return (
    <main id="main">
      <Work standalone />
    </main>
  );
}
