"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useScrollPosition } from "@/hooks/useScrollPosition";

const navLinks = [
  { href: "#vina", label: "Vina" },
  { href: "#vinograd", label: "Vinograd" },
  { href: "#prica", label: "Priča" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

/* TODO: zamijeni `null` punim URL-om logotipa (Facebook CDN — `*.fbcdn.net` je dozvoljen u `next.config.mjs`) */
const LOGO_IMAGE_SRC: string | null = null;

const SCROLL_SOLID_THRESHOLD = 56;

export function SiteHeader() {
  const scrollY = useScrollPosition();
  const solidT = Math.min(scrollY / SCROLL_SOLID_THRESHOLD, 1);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 transition-[border-color] duration-300"
      initial={false}
      animate={{
        backgroundColor: `rgba(18, 13, 7, ${solidT * 0.92})`,
        backdropFilter: solidT > 0.12 ? "blur(12px)" : "blur(0px)",
      }}
      style={{
        borderBottom:
          solidT > 0.45
            ? "1px solid color-mix(in srgb, var(--color-gold-muted) 20%, transparent)"
            : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-xl tracking-[0.12em] text-gold"
        >
          {LOGO_IMAGE_SRC ? (
            <Image
              src={LOGO_IMAGE_SRC}
              alt="Vinarija Điko"
              width={140}
              height={48}
              className="h-10 w-auto object-contain"
              priority
            />
          ) : (
            <span>Vinarija Điko</span>
          )}
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Glavna navigacija">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-body text-sm uppercase tracking-[0.2em] text-cream/90 transition-colors hover:text-gold"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* TODO: mobilni izbornik (hamburger) kada dodamo više sadržaja */}
      </div>
    </motion.header>
  );
}
