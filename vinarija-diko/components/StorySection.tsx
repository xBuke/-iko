"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { UNSPLASH } from "@/data/unsplash";

const viewport = { once: true, margin: "-80px" as const };

export function StorySection() {
  return (
    <section
      id="prica"
      className="scroll-mt-24 border-t border-gold-muted/15 bg-surface px-6 py-20 lg:px-8"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-stretch md:gap-16 lg:gap-20">
        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            id="story-heading"
            className="font-heading text-3xl font-semibold tracking-[0.06em] text-gold md:text-4xl"
          >
            Iz kamena i sunca
          </h2>
          <p className="mt-8 font-body text-base leading-relaxed text-cream/85 md:text-lg">
            Obitelj Kalajžić obrađuje ove vinograde generacijama. Dusina — malo selo
            u srcu najvećeg vinogorja u Hrvatskoj — nudi terroir kakvog nema nigdje
            drugdje. Susret mediteranske i kontinentalne klime, krška vapnenačka tla
            i 300 sunčanih dana godišnje rađaju vina koja nose duh ovog mjesta.
          </p>
        </motion.div>

        <motion.div
          className="relative min-h-[280px] md:h-full md:min-h-[420px]"
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-gold-muted/20 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <Image
              src={UNSPLASH.story}
              alt="Vinograd — rad u lozi"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#1a1208]/40 via-transparent to-transparent"
              aria-hidden
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
