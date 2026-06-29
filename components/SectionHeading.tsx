"use client";

import AnimatedContainer from "./AnimatedContainer";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  level?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  level = "h2",
}: SectionHeadingProps) {
  const Heading = level;
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <AnimatedContainer variant="fade-up">
          <div
            className={cn(
              "flex items-center gap-3 mb-4",
              align === "center" && "justify-center",
            )}
          >
            <span className="h-[2px] w-8 bg-volt" />
            <span className="text-xs tracking-widest2 uppercase text-volt font-medium">
              {eyebrow}
            </span>
          </div>
        </AnimatedContainer>
      )}
      <AnimatedContainer delay={0.08}>
        <Heading className="font-display text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.95] tracking-tight text-offwhite">
          {title}
        </Heading>
      </AnimatedContainer>
      {description && (
        <AnimatedContainer delay={0.16}>
          <p className="mt-5 text-graylight text-base md:text-lg leading-relaxed">
            {description}
          </p>
        </AnimatedContainer>
      )}
    </div>
  );
}
