import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Gauge, User } from "lucide-react";
import {
  programs,
  getProgramBySlug,
  getAdjacentPrograms,
  getRelatedPrograms,
} from "@/data/programs";
import { platformLinks } from "@/data/site";
import AnimatedContainer from "@/components/AnimatedContainer";
import AudioPreview from "@/components/AudioPreview";
import ProgramCard from "@/components/ReleaseCard";
import PageTransition from "@/components/PageTransition";

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return {};

  return {
    title: program.title,
    description: program.description,
    alternates: { canonical: `/programs/${program.slug}` },
    openGraph: {
      title: `${program.title} | The Muscle`,
      description: program.description,
      images: [{ url: program.heroImage, width: 1200, height: 800, alt: program.title }],
    },
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const { prev, next } = getAdjacentPrograms(program);
  const related = getRelatedPrograms(program);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.title,
    description: program.description,
    provider: {
      "@type": "Organization",
      name: "The Muscle",
    },
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative w-full h-[70vh] min-h-[480px] flex items-end overflow-hidden bg-black">
        <Image
          src={program.heroImage}
          alt={`${program.title} hero artwork`}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/40" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pb-14 pt-32">
          <AnimatedContainer>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 text-sm text-graylight hover:text-volt transition-colors mb-6"
            >
              <ArrowLeft size={16} /> All Programs
            </Link>
          </AnimatedContainer>
          <AnimatedContainer delay={0.08}>
            <span className="text-xs uppercase tracking-widest2 text-volt font-semibold">
              {program.category} · {program.year}
            </span>
          </AnimatedContainer>
          <AnimatedContainer delay={0.14}>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl uppercase leading-[0.9] mt-3 text-offwhite">
              {program.title}
            </h1>
          </AnimatedContainer>
          <AnimatedContainer delay={0.22}>
            <div className="flex flex-wrap items-center gap-5 mt-6 text-graylight text-sm">
              <span className="flex items-center gap-1.5">
                <Clock size={15} className="text-volt" /> {program.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <Gauge size={15} className="text-volt" /> {program.level}
              </span>
              <span className="flex items-center gap-1.5">
                <User size={15} className="text-volt" /> Coach {program.coach}
              </span>
            </div>
          </AnimatedContainer>
        </div>
      </section>

      {/* Description + Sessions */}
      <section className="bg-black py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <AnimatedContainer>
              <h2 className="font-display text-2xl uppercase text-offwhite mb-4">
                Overview
              </h2>
              <p className="text-graylight text-base sm:text-lg leading-relaxed">
                {program.longDescription}
              </p>
            </AnimatedContainer>

            <AnimatedContainer delay={0.1} className="mt-10">
              <AudioPreview title={program.title} />
            </AnimatedContainer>

            <AnimatedContainer delay={0.15} className="mt-12">
              <h2 className="font-display text-2xl uppercase text-offwhite mb-5">
                Session Breakdown
              </h2>
              <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                {program.sessions.map((session, i) => (
                  <li
                    key={session.id}
                    className="flex items-center justify-between gap-4 py-4 group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="font-display text-volt text-lg w-7 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="text-offwhite font-medium truncate">
                          {session.name}
                        </p>
                        <p className="text-xs text-graylight uppercase tracking-wide">
                          {session.focus}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm text-graylight shrink-0">
                      {session.durationMin} min
                    </span>
                  </li>
                ))}
              </ul>
            </AnimatedContainer>
          </div>

          <div>
            <AnimatedContainer variant="slide-left">
              <div className="bg-charcoal border border-white/10 p-6">
                <h3 className="text-xs uppercase tracking-widest2 text-volt font-semibold mb-5">
                  Train This Program
                </h3>
                <div className="space-y-3">
                  {platformLinks.slice(0, 3).map((platform) => (
                    <a
                      key={platform.id}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between bg-black/60 hover:bg-black px-4 py-3.5 border border-white/10 hover:border-volt/50 transition-colors group"
                    >
                      <span className="text-sm text-offwhite group-hover:text-volt transition-colors">
                        {platform.name}
                      </span>
                      <ArrowRight
                        size={15}
                        className="text-graylight group-hover:text-volt group-hover:translate-x-1 transition-all"
                      />
                    </a>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-volt text-black px-5 py-3.5 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-105 active:scale-95"
                >
                  Book a Coach
                </Link>
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <section className="border-t border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2">
          <Link
            href={`/programs/${prev.slug}`}
            className="group flex items-center gap-4 py-8 sm:pr-8 border-b sm:border-b-0 sm:border-r border-white/10 hover:bg-charcoal transition-colors"
          >
            <ArrowLeft
              size={20}
              className="text-graylight group-hover:text-volt group-hover:-translate-x-1 transition-all shrink-0"
            />
            <div>
              <p className="text-xs uppercase tracking-widest2 text-graylight">
                Previous
              </p>
              <p className="font-display text-lg uppercase text-offwhite group-hover:text-volt transition-colors">
                {prev.title}
              </p>
            </div>
          </Link>
          <Link
            href={`/programs/${next.slug}`}
            className="group flex items-center justify-between sm:justify-end gap-4 py-8 sm:pl-8 hover:bg-charcoal transition-colors"
          >
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest2 text-graylight">
                Next
              </p>
              <p className="font-display text-lg uppercase text-offwhite group-hover:text-volt transition-colors">
                {next.title}
              </p>
            </div>
            <ArrowRight
              size={20}
              className="text-graylight group-hover:text-volt group-hover:translate-x-1 transition-all shrink-0"
            />
          </Link>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-black py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <AnimatedContainer>
              <h2 className="font-display text-3xl sm:text-4xl uppercase text-offwhite mb-10">
                Related Programs
              </h2>
            </AnimatedContainer>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <ProgramCard key={p.id} program={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
