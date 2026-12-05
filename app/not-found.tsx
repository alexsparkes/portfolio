import type { Metadata } from "next";
import { Lost } from "@/components/sections/lost";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main">
      <Lost />
    </main>
  );
}
