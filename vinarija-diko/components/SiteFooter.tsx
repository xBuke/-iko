"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const viewport = { once: true, margin: "-40px" as const };

/* TODO: uskladiti s SiteHeader — puni URL logotipa */
const LOGO_IMAGE_SRC: string | null = null;

export function SiteFooter() {
  return (
    <motion.footer
      className="border-t border-gold-muted/20 bg-[#120d07] px-6 py-14 lg:px-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-2xl tracking-[0.08em] text-gold"
        >
          {LOGO_IMAGE_SRC ? (
            <Image
              src={LOGO_IMAGE_SRC}
              alt="Vinarija Điko"
              width={160}
              height={52}
              className="h-12 w-auto object-contain"
            />
          ) : (
            <span>Điko</span>
          )}
        </Link>

        <div className="space-y-3 font-body text-sm text-cream/65">
          <p>© 2024 Vinarija Điko · OPG Kalajžić · Dusina, Vrgorac</p>
          <nav
            aria-label="Podnožje"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:justify-start"
          >
            <Link href="#vina" className="transition hover:text-gold">
              Vina
            </Link>
            <span className="text-gold-muted/40" aria-hidden>
              |
            </span>
            <Link href="#prica" className="transition hover:text-gold">
              Priča
            </Link>
            <span className="text-gold-muted/40" aria-hidden>
              |
            </span>
            <Link href="#kontakt" className="transition hover:text-gold">
              Kontakt
            </Link>
          </nav>
        </div>
      </div>
    </motion.footer>
  );
}
