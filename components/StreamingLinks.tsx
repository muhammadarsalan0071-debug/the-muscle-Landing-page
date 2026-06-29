"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import {
  Apple,
  PlayCircle,
  Camera as Instagram,
  Video as Youtube,
  Music2,
  Activity,
} from "lucide-react";
import { platformLinks, type PlatformLink } from "@/data/site";
import SectionHeading from "./SectionHeading";

const iconMap: Record<PlatformLink["icon"], React.ComponentType<{ size?: number; className?: string }>> = {
  apple: Apple,
  "google-play": PlayCircle,
  instagram: Instagram,
  youtube: Youtube,
  tiktok: Music2,
  strava: Activity,
};

export default function StreamingLinks() {
  return (
    <section className="relative py-24 sm:py-32 bg-charcoal">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Stay Connected"
          title="Train Anywhere"
          description="Get the app, follow the floor, and keep every PR logged — wherever you train."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {platformLinks.map((platform, i) => {
            const Icon = iconMap[platform.icon];
            return (
              <motion.a
                key={platform.id}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group flex items-center justify-between gap-4 bg-black border border-white/10 px-6 py-6 transition-colors hover:border-volt/50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-white/5 text-offwhite group-hover:bg-volt group-hover:text-black transition-colors duration-300">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-display text-lg uppercase text-offwhite group-hover:text-volt transition-colors">
                      {platform.name}
                    </p>
                    <p className="text-sm text-graylight">{platform.description}</p>
                  </div>
                </div>
                <ExternalLink
                  size={16}
                  className="text-graylight group-hover:text-volt transition-colors shrink-0"
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
