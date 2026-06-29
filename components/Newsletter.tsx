"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import AnimatedContainer from "./AnimatedContainer";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@") || email.trim().length < 5) {
      setError("Enter a valid email to continue.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <section className="relative py-24 sm:py-28 bg-volt overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] bg-noise pointer-events-none" />
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center relative">
        <AnimatedContainer variant="fade-up">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase leading-tight text-black">
            Get The Weekly Training Drop
          </h2>
        </AnimatedContainer>
        <AnimatedContainer delay={0.1}>
          <p className="mt-4 text-black/70 text-base sm:text-lg max-w-xl mx-auto">
            New programs, coaching tips, and member PRs — straight to your
            inbox, every week. No spam, just sets and reps.
          </p>
        </AnimatedContainer>

        <AnimatedContainer delay={0.2}>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 inline-flex items-center gap-2 bg-black text-volt px-6 py-4 font-semibold uppercase tracking-wide"
            >
              <Check size={20} />
              You&apos;re In — Welcome to The Muscle
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col sm:flex-row items-stretch gap-3 max-w-md mx-auto"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 bg-black/90 text-offwhite placeholder:text-graylight px-5 py-4 text-sm border border-black focus:outline-none focus:border-2"
                aria-describedby={error ? "newsletter-error" : undefined}
                aria-invalid={!!error}
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 bg-black text-volt px-6 py-4 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-105 active:scale-95"
              >
                Subscribe
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
          {error && (
            <p id="newsletter-error" className="mt-3 text-sm text-black font-medium" role="alert">
              {error}
            </p>
          )}
        </AnimatedContainer>
      </div>
    </section>
  );
}
