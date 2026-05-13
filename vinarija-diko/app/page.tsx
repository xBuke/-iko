"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { UNSPLASH } from "@/data/unsplash";
import { WinesSection } from "@/components/WinesSection";
import { VineyardSection } from "@/components/VineyardSection";
import { StorySection } from "@/components/StorySection";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24">
        <Image
          src={UNSPLASH.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#120d07] via-[#1a1208]/85 to-[#1a1208]/55"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(232,213,181,0.08),_transparent_55%)]"
          aria-hidden
        />

        <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
          <motion.h1
            className="font-heading text-4xl font-semibold tracking-[0.04em] text-gold sm:text-5xl md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            Iz Dusine, s ljubavlju
          </motion.h1>
          <motion.p
            className="mt-6 font-body text-base uppercase tracking-[0.35em] text-cream/85 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Boutique vinarija OPG Kalajžić · Dusina, Vrgorac
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <Link
              href="#vina"
              className="inline-flex items-center rounded-full border border-gold/45 bg-gold/10 px-8 py-3 font-body text-sm uppercase tracking-[0.22em] text-gold backdrop-blur-sm transition hover:bg-gold/20"
            >
              Otkrijte naša vina →
            </Link>
          </motion.div>
        </div>
      </section>

      <WinesSection />

      <VineyardSection />

      <StorySection />

      <ContactSection />

      <SiteFooter />
    </>
  );
}
