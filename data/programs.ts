import { unsplash } from "@/lib/unsplash";

export interface ProgramSession {
  id: string;
  name: string;
  durationMin: number;
  focus: string;
}

export interface Program {
  id: number;
  slug: string;
  title: string;
  category: string;
  year: number;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  duration: string;
  image: string;
  heroImage: string;
  description: string;
  longDescription: string;
  sessions: ProgramSession[];
  coach: string;
  tags: string[];
  featured?: boolean;
}

export const programs: Program[] = [
  {
    id: 1,
    slug: "iron-foundations",
    title: "Iron Foundations",
    category: "Strength",
    year: 2025,
    level: "Beginner",
    duration: "8 Weeks",
    image: unsplash("photo-1581009146145-b5ef050c2e1e", 800, 80),
    heroImage: unsplash("photo-1581009146145-b5ef050c2e1e", 1400, 85),
    description:
      "A ground-up strength program built on the big compound lifts — squat, bench, deadlift, press.",
    longDescription:
      "Iron Foundations is where every serious lifter starts. Over eight weeks you'll build technical mastery of the four foundational barbell lifts while laying down a base of progressive overload that every later program in The Muscle catalog builds on. Expect linear progression, clean technique work, and a coaching focus on bar path and bracing before load.",
    sessions: [
      { id: "s1", name: "Squat Mechanics", durationMin: 50, focus: "Technique" },
      { id: "s2", name: "Bench Press Builder", durationMin: 45, focus: "Strength" },
      { id: "s3", name: "Deadlift Foundations", durationMin: 55, focus: "Technique" },
      { id: "s4", name: "Overhead Press Primer", durationMin: 40, focus: "Strength" },
      { id: "s5", name: "Accessory & Core", durationMin: 35, focus: "Conditioning" },
    ],
    coach: "Marcus Reid",
    tags: ["Strength", "Barbell", "Beginner Friendly"],
    featured: true,
  },
  {
    id: 2,
    slug: "hypertrophy-block-01",
    title: "Hypertrophy Block 01",
    category: "Hypertrophy",
    year: 2025,
    level: "Intermediate",
    duration: "6 Weeks",
    image: unsplash("photo-1545346315-f4c47e3e1b55", 800, 80),
    heroImage: unsplash("photo-1545346315-f4c47e3e1b55", 1400, 85),
    description:
      "High-volume muscle-building block targeting every major group with a 5-day split.",
    longDescription:
      "Hypertrophy Block 01 is a volume-driven, body-part-split program designed to maximize muscle growth through controlled tempo, strict form, and progressive volume overload. Each session targets two to three muscle groups with a mix of compound and isolation movements, built around an 8–15 rep range and short rest periods to maximize time under tension.",
    sessions: [
      { id: "s1", name: "Push Day — Chest & Triceps", durationMin: 60, focus: "Hypertrophy" },
      { id: "s2", name: "Pull Day — Back & Biceps", durationMin: 60, focus: "Hypertrophy" },
      { id: "s3", name: "Leg Day — Quads & Glutes", durationMin: 65, focus: "Hypertrophy" },
      { id: "s4", name: "Shoulders & Arms", durationMin: 50, focus: "Hypertrophy" },
      { id: "s5", name: "Posterior Chain Focus", durationMin: 55, focus: "Hypertrophy" },
    ],
    coach: "Elena Cross",
    tags: ["Hypertrophy", "Split Training", "Volume"],
    featured: true,
  },
  {
    id: 3,
    slug: "shred-protocol",
    title: "Shred Protocol",
    category: "Conditioning",
    year: 2025,
    level: "All Levels",
    duration: "4 Weeks",
    image: unsplash("photo-1554344728-77cf90d9ed26", 800, 80),
    heroImage: unsplash("photo-1554344728-77cf90d9ed26", 1400, 85),
    description:
      "Metabolic conditioning circuits designed to torch fat while preserving lean mass.",
    longDescription:
      "Shred Protocol pairs resistance circuits with short, brutal conditioning finishers. Each session is built around supersets and EMOM-style intervals that keep your heart rate elevated without sacrificing the strength work you've already built. Four weeks, four days a week, zero wasted minutes.",
    sessions: [
      { id: "s1", name: "Full Body Circuit A", durationMin: 40, focus: "Conditioning" },
      { id: "s2", name: "Full Body Circuit B", durationMin: 40, focus: "Conditioning" },
      { id: "s3", name: "Sled & Sprint Finisher", durationMin: 35, focus: "Conditioning" },
      { id: "s4", name: "Core & Mobility Reset", durationMin: 30, focus: "Recovery" },
    ],
    coach: "Tomas Ade",
    tags: ["Fat Loss", "Conditioning", "Circuits"],
  },
  {
    id: 4,
    slug: "powerbuilding-elite",
    title: "Powerbuilding Elite",
    category: "Strength",
    year: 2025,
    level: "Advanced",
    duration: "10 Weeks",
    image: unsplash("photo-1603287681836-b174ce5074c2", 800, 80),
    heroImage: unsplash("photo-1603287681836-b174ce5074c2", 1400, 85),
    description:
      "Where raw strength meets aesthetic size — a hybrid program for advanced lifters.",
    longDescription:
      "Powerbuilding Elite blends low-rep heavy strength days with high-volume hypertrophy accessory work. Built for lifters who've already mastered the basics, this 10-week block uses wave-loading percentages to push your one-rep maxes upward while accessory supersets keep the muscle-building stimulus high.",
    sessions: [
      { id: "s1", name: "Max Effort Squat", durationMin: 70, focus: "Strength" },
      { id: "s2", name: "Max Effort Bench", durationMin: 65, focus: "Strength" },
      { id: "s3", name: "Max Effort Deadlift", durationMin: 70, focus: "Strength" },
      { id: "s4", name: "Hypertrophy Accessories", durationMin: 55, focus: "Hypertrophy" },
    ],
    coach: "Marcus Reid",
    tags: ["Powerlifting", "Advanced", "Hybrid"],
    featured: true,
  },
  {
    id: 5,
    slug: "athletic-performance",
    title: "Athletic Performance",
    category: "Performance",
    year: 2024,
    level: "Intermediate",
    duration: "8 Weeks",
    image: unsplash("photo-1611672585731-fa10603fb9e0", 800, 80),
    heroImage: unsplash("photo-1611672585731-fa10603fb9e0", 1400, 85),
    description:
      "Speed, power, and explosiveness training for competitive athletes.",
    longDescription:
      "Athletic Performance is built for field and court athletes who need transferable power. Olympic lift variations, plyometrics, and sprint mechanics combine into a program that builds explosive output without the soreness that kills game-day readiness.",
    sessions: [
      { id: "s1", name: "Power Clean Progression", durationMin: 50, focus: "Power" },
      { id: "s2", name: "Plyometric Circuit", durationMin: 40, focus: "Explosiveness" },
      { id: "s3", name: "Sprint Mechanics", durationMin: 35, focus: "Speed" },
      { id: "s4", name: "Rotational Power", durationMin: 45, focus: "Power" },
    ],
    coach: "Jade Okafor",
    tags: ["Athletic", "Speed", "Power"],
  },
  {
    id: 6,
    slug: "calisthenics-mastery",
    title: "Calisthenics Mastery",
    category: "Bodyweight",
    year: 2024,
    level: "Intermediate",
    duration: "6 Weeks",
    image: unsplash("photo-1604233098531-90b71b1b17a6", 800, 80),
    heroImage: unsplash("photo-1604233098531-90b71b1b17a6", 1400, 85),
    description:
      "Bodyweight strength progressions toward pull-ups, dips, and the elusive muscle-up.",
    longDescription:
      "Calisthenics Mastery takes you through structured progressions for the movements every bodyweight athlete chases — strict pull-ups, ring dips, and muscle-ups. Built on progressive skill work, isometric holds, and tendon-conditioning volume so your joints keep pace with your strength.",
    sessions: [
      { id: "s1", name: "Pull-Up Progressions", durationMin: 45, focus: "Strength" },
      { id: "s2", name: "Dip & Push Strength", durationMin: 40, focus: "Strength" },
      { id: "s3", name: "Muscle-Up Skill Work", durationMin: 40, focus: "Skill" },
      { id: "s4", name: "Core & Hollow Body", durationMin: 30, focus: "Core" },
    ],
    coach: "Tomas Ade",
    tags: ["Bodyweight", "Calisthenics", "Skill"],
  },
  {
    id: 7,
    slug: "glute-leg-builder",
    title: "Glute & Leg Builder",
    category: "Hypertrophy",
    year: 2024,
    level: "All Levels",
    duration: "6 Weeks",
    image: unsplash("photo-1577221084712-45b0445d2b00", 800, 80),
    heroImage: unsplash("photo-1577221084712-45b0445d2b00", 1400, 85),
    description:
      "A focused lower-body hypertrophy block built around hip-hinge volume.",
    longDescription:
      "Glute & Leg Builder dedicates three sessions a week entirely to the lower body — hip thrusts, RDLs, split squats, and controlled-tempo leg press work. A dedicated mind-muscle-connection block for lifters who want their leg day to actually build legs.",
    sessions: [
      { id: "s1", name: "Hip Hinge Focus", durationMin: 50, focus: "Hypertrophy" },
      { id: "s2", name: "Quad Dominant Day", durationMin: 50, focus: "Hypertrophy" },
      { id: "s3", name: "Glute Activation & Burnout", durationMin: 45, focus: "Hypertrophy" },
    ],
    coach: "Elena Cross",
    tags: ["Legs", "Glutes", "Hypertrophy"],
  },
  {
    id: 8,
    slug: "combat-conditioning",
    title: "Combat Conditioning",
    category: "Conditioning",
    year: 2024,
    level: "Advanced",
    duration: "5 Weeks",
    image: unsplash("photo-1601113329251-0aebe217bdbe", 800, 80),
    heroImage: unsplash("photo-1601113329251-0aebe217bdbe", 1400, 85),
    description:
      "Boxing-inspired strength and conditioning for fighters and the fight-fit.",
    longDescription:
      "Combat Conditioning borrows directly from fight-camp programming — heavy bag rounds, rotational core work, and strength circuits that mirror the demands of the ring. Built for combat athletes and anyone who wants the conditioning of a fighter.",
    sessions: [
      { id: "s1", name: "Heavy Bag Rounds", durationMin: 40, focus: "Conditioning" },
      { id: "s2", name: "Rotational Strength", durationMin: 45, focus: "Strength" },
      { id: "s3", name: "Footwork & Agility", durationMin: 30, focus: "Speed" },
      { id: "s4", name: "Fight-Camp Finisher", durationMin: 35, focus: "Conditioning" },
    ],
    coach: "Jade Okafor",
    tags: ["Combat", "Conditioning", "Advanced"],
  },
  {
    id: 9,
    slug: "mobility-recovery",
    title: "Mobility & Recovery",
    category: "Recovery",
    year: 2024,
    level: "Beginner",
    duration: "4 Weeks",
    image: unsplash("photo-1621750627159-cf77b0b91aac", 800, 80),
    heroImage: unsplash("photo-1621750627159-cf77b0b91aac", 1400, 85),
    description:
      "Joint health, mobility, and active recovery work to support every other program.",
    longDescription:
      "Mobility & Recovery is the program every lifter skips and every lifter needs. Structured mobility flows, banded joint work, and breath-led recovery sessions designed to slot between hard training blocks and keep you training, not rehabbing.",
    sessions: [
      { id: "s1", name: "Hip & Ankle Mobility", durationMin: 30, focus: "Mobility" },
      { id: "s2", name: "Shoulder Health Flow", durationMin: 25, focus: "Mobility" },
      { id: "s3", name: "Active Recovery Circuit", durationMin: 30, focus: "Recovery" },
    ],
    coach: "Elena Cross",
    tags: ["Mobility", "Recovery", "Beginner Friendly"],
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

export function getFeaturedProgram(): Program {
  return programs.find((p) => p.featured) ?? programs[0];
}

export function getRelatedPrograms(current: Program, count = 3): Program[] {
  return programs
    .filter((p) => p.id !== current.id && p.category === current.category)
    .concat(programs.filter((p) => p.id !== current.id && p.category !== current.category))
    .slice(0, count);
}

export function getAdjacentPrograms(current: Program) {
  const idx = programs.findIndex((p) => p.id === current.id);
  const prev = idx > 0 ? programs[idx - 1] : programs[programs.length - 1];
  const next = idx < programs.length - 1 ? programs[idx + 1] : programs[0];
  return { prev, next };
}
