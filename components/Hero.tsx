"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { unsplash } from "@/lib/unsplash";

const headline = ["TRAIN", "WITHOUT", "LIMITS"];

export default function Hero() {
  return (
    <section
      className="relative w-full h-[100svh] min-h-[640px] flex items-end overflow-hidden bg-black"
      aria-label="Hero"
    >
      <div className="absolute inset-0">
        <Image
          src={unsplash("photo-1754475118668-64ac3f3b2559", 2000, 85)}
          alt="Muscular bodybuilder posing under dramatic gym lighting"
          fill
          priority
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-noise opacity-30" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-7xl px-5 sm:px-8 pb-20 sm:pb-28 pt-40">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-[2px] w-10 bg-volt" />
          <span className="text-xs sm:text-sm tracking-widest2 uppercase text-volt font-semibold">
            Strength &amp; Performance Gym
          </span>
        </motion.div>

        <h1 className="font-display uppercase leading-[0.88] text-[16vw] sm:text-[11vw] md:text-[8.5vw] lg:text-[7.5vw] text-offwhite">
          {headline.map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cnInline(i === 1 && "text-volt")}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-md text-graylight text-base sm:text-lg leading-relaxed"
        >
          Elite coaching, evidence-based programming, and a community built
          around one standard: progress that shows up on the bar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-volt text-black px-7 py-4 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-105 active:scale-95"
          >
            Train Now
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/programs/powerbuilding-elite"
            className="group inline-flex items-center gap-2 border border-white/25 text-offwhite px-7 py-4 text-sm font-semibold uppercase tracking-wide transition-colors hover:border-volt hover:text-volt"
          >
            <Play size={16} className="fill-current" />
            Latest Program
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 right-6 sm:right-8 z-10 flex flex-col items-center gap-2 text-graylight"
      >
        <span className="text-[10px] uppercase tracking-widest2 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}

function cnInline(condition: string | false | undefined) {
  return condition || "text-offwhite";
}
