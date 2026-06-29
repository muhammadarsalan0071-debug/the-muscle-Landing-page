"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import AnimatedContainer from "@/components/AnimatedContainer";
import PageTransition from "@/components/PageTransition";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    const nextErrors: Record<string, string> = {};
    if (name.length < 2) nextErrors.name = "Enter your full name.";
    if (!email.includes("@")) nextErrors.email = "Enter a valid email.";
    if (message.length < 10) nextErrors.message = "Tell us a bit more — at least 10 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  return (
    <PageTransition>
      <section className="pt-36 sm:pt-44 pb-24 bg-black min-h-screen">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AnimatedContainer>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[2px] w-8 bg-volt" />
              <span className="text-xs tracking-widest2 uppercase text-volt font-semibold">
                Get In Touch
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl uppercase leading-[0.95] text-offwhite">
              Start Training
            </h1>
          </AnimatedContainer>

          <div className="mt-16 grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-charcoal border border-volt/40 p-8 flex items-start gap-4"
                >
                  <Check size={24} className="text-volt shrink-0 mt-1" />
                  <div>
                    <h2 className="font-display text-2xl uppercase text-offwhite">
                      Message Sent
                    </h2>
                    <p className="text-graylight mt-2">
                      A coach will reach out within one business day to get
                      your first session booked.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label htmlFor="name" className="block text-sm text-graylight mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="w-full bg-charcoal border border-white/10 px-4 py-3.5 text-offwhite placeholder:text-graylight/60 focus:outline-none focus:border-volt"
                      placeholder="Jordan Smith"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-sm text-volt mt-1.5" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm text-graylight mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="w-full bg-charcoal border border-white/10 px-4 py-3.5 text-offwhite placeholder:text-graylight/60 focus:outline-none focus:border-volt"
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="text-sm text-volt mt-1.5" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm text-graylight mb-2">
                      What are your goals?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full bg-charcoal border border-white/10 px-4 py-3.5 text-offwhite placeholder:text-graylight/60 focus:outline-none focus:border-volt resize-none"
                      placeholder="Tell us what you're training for..."
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-sm text-volt mt-1.5" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 bg-volt text-black px-7 py-4 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-105 active:scale-95"
                  >
                    Send Message
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>

            <AnimatedContainer variant="slide-left">
              <div className="bg-charcoal border border-white/10 p-7 space-y-6">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-volt mt-0.5 shrink-0" />
                  <p className="text-sm text-graylight">
                    412 Iron District, Suite 2<br />Lahore, Punjab
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-volt mt-0.5 shrink-0" />
                  <a href="tel:+924200000000" className="text-sm text-graylight hover:text-offwhite transition-colors">
                    +92 42 0000 0000
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-volt mt-0.5 shrink-0" />
                  <a href="mailto:hello@themuscle.gym" className="text-sm text-graylight hover:text-offwhite transition-colors">
                    hello@themuscle.gym
                  </a>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs uppercase tracking-widest2 text-volt font-semibold mb-2">
                    Hours
                  </p>
                  <p className="text-sm text-graylight">Mon–Fri: 5am – 11pm</p>
                  <p className="text-sm text-graylight">Sat–Sun: 7am – 9pm</p>
                </div>
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
