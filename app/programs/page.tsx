import type { Metadata } from "next";
import { programs } from "@/data/programs";
import ProgramCard from "@/components/ReleaseCard";
import SectionHeading from "@/components/SectionHeading";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "Browse every coach-built training program at The Muscle — strength, hypertrophy, conditioning, and athletic performance.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <PageTransition>
      <section className="pt-36 pb-20 sm:pt-44 sm:pb-28 bg-black">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Full Catalog"
            title="Training Programs"
            description="Nine programs. Every rep tracked, every block periodized. Pick your focus and start the next session today."
            level="h1"
          />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {programs.map((program, i) => (
              <ProgramCard key={program.id} program={program} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
