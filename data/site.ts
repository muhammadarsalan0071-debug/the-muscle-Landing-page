import { unsplash } from "@/lib/unsplash";

export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  span: "tall" | "wide" | "normal";
}

export const galleryItems: GalleryItem[] = [
  { id: 1, src: unsplash("photo-1581009146145-b5ef050c2e1e", 700, 80), alt: "Athlete carrying a heavy dumbbell mid-set", span: "tall" },
  { id: 2, src: unsplash("photo-1545346315-f4c47e3e1b55", 700, 80), alt: "Bodybuilder flexing after a lift", span: "normal" },
  { id: 3, src: unsplash("photo-1604233098531-90b71b1b17a6", 1100, 80), alt: "Athlete performing a pull-up in the gym", span: "wide" },
  { id: 4, src: unsplash("photo-1577221084712-45b0445d2b00", 700, 80), alt: "Lifter resting between heavy sets", span: "normal" },
  { id: 5, src: unsplash("photo-1641337221253-fdc7237f6b61", 700, 80), alt: "Athlete holding a dumbbell in the gym", span: "tall" },
  { id: 6, src: unsplash("photo-1611672585731-fa10603fb9e0", 700, 80), alt: "Lifter focused before a heavy set", span: "normal" },
  { id: 7, src: unsplash("photo-1603287681836-b174ce5074c2", 1100, 80), alt: "Bodybuilder's physique under gym lighting", span: "wide" },
  { id: 8, src: unsplash("photo-1601113329251-0aebe217bdbe", 700, 80), alt: "Bodybuilder posing against a dark background", span: "normal" },
  { id: 9, src: unsplash("photo-1554344728-77cf90d9ed26", 700, 80), alt: "Athlete training in a dimly lit gym", span: "tall" },
];

export interface PlatformLink {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: "apple" | "google-play" | "instagram" | "youtube" | "tiktok" | "strava";
}

export const platformLinks: PlatformLink[] = [
  {
    id: "ios",
    name: "App Store",
    description: "Track every session on iOS",
    href: "https://apple.com/app-store/",
    icon: "apple",
  },
  {
    id: "android",
    name: "Google Play",
    description: "Train with the Android app",
    href: "https://play.google.com/",
    icon: "google-play",
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Daily training clips & highlights",
    href: "https://instagram.com/",
    icon: "instagram",
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Full program walkthroughs",
    href: "https://youtube.com/",
    icon: "youtube",
  },
  {
    id: "tiktok",
    name: "TikTok",
    description: "Quick form tips & PR moments",
    href: "https://tiktok.com/",
    icon: "tiktok",
  },
  {
    id: "strava",
    name: "Strava",
    description: "Log it. Compare it. Beat it.",
    href: "https://strava.com/",
    icon: "strava",
  },
];

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export const stats: Stat[] = [
  { id: "members", label: "Active Members", value: 4200, suffix: "+" },
  { id: "coaches", label: "Certified Coaches", value: 18 },
  { id: "programs", label: "Training Programs", value: 9 },
  { id: "years", label: "Years Building Strength", value: 12 },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
