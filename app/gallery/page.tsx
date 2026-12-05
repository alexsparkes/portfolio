import { Gallery } from "@/components/sections/gallery";
import type { Metadata } from "next";
import meta from "@/data/gallery-meta.json";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    `Photos Alex Sparkes took in Spain and the UK. All ${meta.photos} he's published are on ${meta.platform}, free for anyone to use.`,
  alternates: {
    canonical: "/gallery",
  },
  keywords: [
    "Photography",
    "Travel Photos",
    "Alex Sparkes Gallery",
    "Mue Photos",
    "Alex Sparkes Mue Photos",
  ],
};

export default function GalleryPage() {
  return (
    <main id="main">
      <Gallery />
    </main>
  );
}
