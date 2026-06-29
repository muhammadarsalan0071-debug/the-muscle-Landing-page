"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedContainer from "./AnimatedContainer";
import { stats } from "@/data/site";
import { formatNumber } from "@/lib/utils";
import { unsplash } from "@/lib/unsplash";

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(value);
    }
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {formatNumber(display)}
      {suffix}
    </span>
  );
}

export default function ArtistBio() {
  return (
    <section className="relative py-24 sm:py-32 bg-black">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedContainer variant="slide-right">
            <div className="relative aspect-[4/5] w-full max-w-lg overflow-hidden">
              <Image
                src={unsplash("photo-1610312856669-2cee66b2949c", 800, 85)}
                alt="Head coach of The Muscle in the training facility"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </AnimatedContainer>

          <div>
            <AnimatedContainer>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[2px] w-8 bg-volt" />
                <span className="text-xs tracking-widest2 uppercase text-volt font-semibold">
                  About The Muscle
                </span>
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.08}>
              <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] text-offwhite">
                Built On The Floor,
                <br />
                Not In A Boardroom
              </h2>
            </AnimatedContainer>

            <AnimatedContainer delay={0.18}>
              <div className="mt-6 space-y-4 text-graylight text-base sm:text-lg leading-relaxed max-w-xl">
                <p>
                  The Muscle opened in 2014 as a single barbell room with a
                  simple rule: every program had to be backed by results, not
                  trends. Twelve years later, that rule still runs the gym.
                </p>
                <p>
                  Our coaching staff is built from competitive powerlifters,
                  former collegiate athletes, and physiotherapists — a roster
                  that designs programming around how the body actually
                  adapts, not what looks good on social media.
                </p>
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.28}>
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-xl">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="border-l-2 border-volt/40 pl-3.5"
                  >
                    <div className="font-display text-3xl sm:text-4xl text-offwhite">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs text-graylight uppercase tracking-wide mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
