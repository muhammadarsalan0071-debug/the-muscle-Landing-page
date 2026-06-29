import type { Metadata } from "next";
import Hero from "@/components/Hero";
import FeaturedRelease from "@/components/FeaturedRelease";
import ProgramsGrid from "@/components/MusicCatalog";
import ArtistBio from "@/components/ArtistBio";
import StreamingLinks from "@/components/StreamingLinks";
import Gallery from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";
import { getFeaturedProgram } from "@/data/programs";

export const metadata: Metadata = {
  title: "The Muscle — Strength Training Gym",
  description:
    "Elite strength, hypertrophy, and conditioning programs coached by competitive athletes. Train without limits at The Muscle.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = getFeaturedProgram();

  return (
    <>
      <Hero />
      <FeaturedRelease program={featured} />
      <ProgramsGrid />
      <ArtistBio />
      <StreamingLinks />
      <Gallery />
      <Newsletter />
    </>
  );
}
