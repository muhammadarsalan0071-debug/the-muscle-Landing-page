import Link from "next/link";
import Image from "next/image";
import { Camera as Instagram, Video as Youtube, Music2 } from "lucide-react";
import { navLinks } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-black border-t border-white/10 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="The Muscle home">
              <Image src="/images/logo/icon-mark.svg" alt="" width={32} height={32} />
              <span className="font-display text-lg uppercase">
                The <span className="text-volt">Muscle</span>
              </span>
            </Link>
            <p className="mt-4 text-graylight text-sm max-w-sm leading-relaxed">
              A strength and performance gym in the heart of the city.
              Coached programming, real accountability, no shortcuts.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Muscle on Instagram"
                className="text-graylight hover:text-volt transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Muscle on YouTube"
                className="text-graylight hover:text-volt transition-colors"
              >
                <Youtube size={20} />
              </a>
              <a
                href="https://tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Muscle on TikTok"
                className="text-graylight hover:text-volt transition-colors"
              >
                <Music2 size={20} />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest2 text-volt font-semibold mb-4">
              Navigate
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-graylight hover:text-offwhite transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest2 text-volt font-semibold mb-4">
              Visit
            </p>
            <address className="text-sm text-graylight not-italic leading-relaxed space-y-1">
              <p>412 Iron District, Suite 2</p>
              <p>Lahore, Punjab</p>
              <p className="mt-3">
                <a href="mailto:hello@themuscle.gym" className="hover:text-offwhite transition-colors">
                  hello@themuscle.gym
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-graylight">
            © {year} The Muscle. All rights reserved.
          </p>
          <p className="text-xs text-graylight">
            Train with purpose. Every single day.
          </p>
        </div>
      </div>
    </footer>
  );
}
