import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-black px-5">
      <div className="text-center max-w-md">
        <p className="font-display text-volt text-7xl sm:text-8xl">404</p>
        <h1 className="font-display text-2xl sm:text-3xl uppercase text-offwhite mt-4">
          Set Not Found
        </h1>
        <p className="text-graylight mt-3">
          That page doesn&apos;t exist — but your next session does.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 bg-volt text-black px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-transform hover:scale-105 active:scale-95"
        >
          Back to Home
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
