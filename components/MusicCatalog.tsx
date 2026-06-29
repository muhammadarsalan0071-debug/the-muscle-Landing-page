"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { programs } from "@/data/programs";
import ProgramCard from "./ReleaseCard";
import SectionHeading from "./SectionHeading";
import AnimatedContainer from "./AnimatedContainer";

export default function ProgramsGrid() {
  const visible = programs.slice(0, 8);

  return (
    <section className="relative py-24 sm:py-32 bg-black">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            eyebrow="The Catalog"
            title="Training Programs"
            description="Every program is coach-built and progression-tracked — pick a focus and follow it through."
          />
          <AnimatedContainer delay={0.1}>
            <Link
              href="/programs"
              className="group inline-flex items-center gap-2 text-sm uppercase tracking-widest2 text-offwhite hover:text-volt transition-colors whitespace-nowrap"
            >
              View All Programs
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimatedContainer>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {visible.map((program, i) => (
            <ProgramCard key={program.id} program={program} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
