import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const anton = localFont({
  src: "./fonts/Anton-Regular.ttf",
  variable: "--font-anton",
  weight: "400",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-Variable.ttf",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const siteUrl = "https://themuscle-gym.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Muscle — Strength Training Gym",
    template: "%s | The Muscle",
  },
  description:
    "The Muscle is a strength and performance gym offering elite training programs in strength, hypertrophy, conditioning, and athletic performance. Train with purpose.",
  keywords: [
    "gym",
    "strength training",
    "hypertrophy program",
    "personal training",
    "fitness gym",
    "The Muscle",
    "powerlifting gym",
    "athletic performance training",
  ],
  authors: [{ name: "The Muscle" }],
  creator: "The Muscle",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "The Muscle",
    title: "The Muscle — Strength Training Gym",
    description:
      "Elite training programs in strength, hypertrophy, conditioning, and athletic performance.",
    images: [
      {
        url: "/images/logo/logo-full.png",
        width: 1800,
        height: 440,
        alt: "The Muscle",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Muscle — Strength Training Gym",
    description:
      "Elite training programs in strength, hypertrophy, conditioning, and athletic performance.",
    images: ["/images/logo/logo-full.png"],
  },
  icons: {
    icon: "/images/logo/favicon-32.png",
    apple: "/images/logo/icon-192.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: "The Muscle",
    url: siteUrl,
    logo: `${siteUrl}/images/logo/logo-full.png`,
    description:
      "A strength and performance gym offering elite training programs in strength, hypertrophy, conditioning, and athletic performance.",
    sameAs: [
      "https://instagram.com/",
      "https://youtube.com/",
      "https://tiktok.com/",
    ],
  };

  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-black text-offwhite antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-volt focus:text-black focus:px-4 focus:py-2 focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
