"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Gauge } from "lucide-react";
import type { Program } from "@/data/programs";
import AnimatedContainer from "./AnimatedContainer";

interface FeaturedReleaseProps {
  program: Program;
}

export default function FeaturedRelease({ program }: FeaturedReleaseProps) {
  return (
    <section className="relative py-24 sm:py-32 bg-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedContainer variant="scale-in">
            <div className="relative aspect-square w-full max-w-lg mx-auto lg:mx-0 overflow-hidden">
              <Image
                src={program.heroImage}
                alt={`${program.title} artwork`}
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
              <motion.div
                className="absolute inset-0 border-2 border-volt"
                initial={{ opacity: 0, scale: 1.08 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </div>
          </AnimatedContainer>

          <div>
            <AnimatedContainer>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[2px] w-8 bg-volt" />
                <span className="text-xs tracking-widest2 uppercase text-volt font-semibold">
                  Featured Program
                </span>
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.08}>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.95] text-offwhite">
                {program.title}
              </h2>
            </AnimatedContainer>

            <AnimatedContainer delay={0.16}>
              <div className="flex items-center gap-5 mt-5 text-graylight text-sm">
                <span className="flex items-center gap-1.5">
                  <Clock size={15} className="text-volt" /> {program.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Gauge size={15} className="text-volt" /> {program.level}
                </span>
                <span>Coach {program.coach}</span>
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.24}>
              <p className="mt-6 text-graylight text-base sm:text-lg leading-relaxed max-w-xl">
                {program.description}
              </p>
            </AnimatedContainer>

            <AnimatedContainer delay={0.32}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={`/programs/${program.slug}`}
                  className="group inline-flex items-center gap-2 bg-volt text-black px-7 py-4 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-105 active:scale-95"
                >
                  View Program
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/25 text-offwhite px-7 py-4 text-sm font-semibold uppercase tracking-wide transition-colors hover:border-volt hover:text-volt"
                >
                  Book a Session
                </Link>
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
