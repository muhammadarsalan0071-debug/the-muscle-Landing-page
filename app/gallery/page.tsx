import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside The Muscle — training floor, coaching sessions, and member moments.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <PageTransition>
      <div className="pt-20">
        <Gallery headingLevel="h1" />
      </div>
    </PageTransition>
  );
}
