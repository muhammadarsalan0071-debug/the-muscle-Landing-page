"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Program } from "@/data/programs";

interface ProgramCardProps {
  program: Program;
  index?: number;
}

export default function ProgramCard({ program, index = 0 }: ProgramCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        href={`/programs/${program.slug}`}
        className="group block relative"
        aria-label={`View ${program.title} program details`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
          <Image
            src={program.image}
            alt={`${program.title} cover art`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest2 bg-black/60 backdrop-blur-sm text-volt px-2.5 py-1 border border-volt/30">
              {program.category}
            </span>
          </div>

          <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-volt text-black opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight size={18} />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-5">
            <p className="text-xs text-graylight uppercase tracking-widest2 mb-1.5">
              {program.year} · {program.duration}
            </p>
            <p className="font-display text-2xl sm:text-3xl uppercase leading-tight text-offwhite group-hover:text-volt transition-colors duration-300">
              {program.title}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
