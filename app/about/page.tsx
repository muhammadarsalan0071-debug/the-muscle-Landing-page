import type { Metadata } from "next";
import Image from "next/image";
import ArtistBio from "@/components/ArtistBio";
import SectionHeading from "@/components/SectionHeading";
import AnimatedContainer from "@/components/AnimatedContainer";
import PageTransition from "@/components/PageTransition";
import { unsplash } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Muscle is a strength and performance gym built by competitive athletes and coaches. Learn our story and meet the team.",
  alternates: { canonical: "/about" },
};

const coaches = [
  {
    name: "Marcus Reid",
    role: "Head of Strength",
    bio: "Former competitive powerlifter, USAPL certified, 9 years coaching raw strength athletes.",
    image: unsplash("photo-1610312856669-2cee66b2949c", 600, 85),
  },
  {
    name: "Elena Cross",
    role: "Head of Hypertrophy",
    bio: "NASM-CPT, specializes in body-part split programming and physique coaching.",
    image: unsplash("photo-1541534741688-6078c6bfb5c5", 600, 85),
  },
  {
    name: "Tomas Ade",
    role: "Conditioning Coach",
    bio: "Former collegiate sprinter, builds metabolic and calisthenics programming.",
    image: unsplash("photo-1577221084712-45b0445d2b00", 600, 85),
  },
  {
    name: "Jade Okafor",
    role: "Performance Coach",
    bio: "Sports science background, trains combat athletes and field-sport competitors.",
    image: unsplash("photo-1541534741688-6078c6bfb5c5", 600, 85),
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="pt-36 sm:pt-44 pb-10 bg-black">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Story"
            title="About The Muscle"
            description="Twelve years of coaching strength the right way — progressive, measured, and built around the person on the bar."
            level="h1"
          />
        </div>
      </section>

      <ArtistBio />

      <section className="py-20 sm:py-28 bg-charcoal">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AnimatedContainer>
            <h2 className="font-display text-3xl sm:text-4xl uppercase text-offwhite mb-12">
              Coaching Staff
            </h2>
          </AnimatedContainer>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {coaches.map((coach, i) => (
              <AnimatedContainer key={coach.name} delay={i * 0.08}>
                <div className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-black">
                    <Image
                      src={coach.image}
                      alt={`${coach.name}, ${coach.role} at The Muscle`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-display text-xl uppercase mt-4 text-offwhite">
                    {coach.name}
                  </h3>
                  <p className="text-volt text-sm uppercase tracking-wide mt-1">
                    {coach.role}
                  </p>
                  <p className="text-graylight text-sm mt-2 leading-relaxed">
                    {coach.bio}
                  </p>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
