"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { UNSPLASH } from "@/data/unsplash";

const viewport = { once: true, margin: "-80px" as const };

const STATS = [
  {
    value: "3 ha",
    label: "Vinograda na više mikrolokacija",
  },
  {
    value: "300+",
    label: "Sunčanih dana godišnje",
  },
  {
    value: "Dusina",
    label: "Najveće vinogorje u Hrvatskoj",
  },
] as const;

export function VineyardSection() {
  return (
    <section
      id="vinograd"
      className="scroll-mt-24 border-t border-gold-muted/15 bg-[var(--color-surface-deep)] px-6 py-20 lg:px-8"
      aria-labelledby="vineyard-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="vineyard-heading"
          className="font-heading text-3xl font-semibold tracking-[0.06em] text-gold md:text-4xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          Vinograd i terroir
        </motion.h2>

        <motion.div
          className="relative mt-10 aspect-[21/9] min-h-[200px] w-full overflow-hidden rounded-xl border border-gold-muted/20 shadow-lg md:aspect-[2.4/1]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          <Image
            src={UNSPLASH.vineyardRows}
            alt="Redovi loza u vinogradu"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#120d07]/70 via-transparent to-transparent"
            aria-hidden
          />
        </motion.div>

        <motion.ul
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {STATS.map((stat) => (
            <motion.li
              key={stat.value}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="list-none rounded-xl border border-gold-muted/20 bg-surface-elevated/60 px-6 py-8 text-center shadow-inner"
            >
              <p className="font-heading text-3xl text-gold md:text-4xl">{stat.value}</p>
              <p className="mt-3 font-body text-sm leading-relaxed text-cream/75">
                {stat.label}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="mt-14 space-y-6"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-gold-muted/15 bg-surface/50 p-6">
              <h3 className="font-heading text-xl text-gold">Maraština</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-cream/80">
                Autohtona dalmatinska bijela sorta: mineralnost, elegantna kiselina
                i izražen karakter terroira — srce naših bijelih vina.
              </p>
            </div>
            <div className="rounded-xl border border-gold-muted/15 bg-surface/50 p-6">
              <h3 className="font-heading text-xl text-gold">Merlot</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-cream/80">
                Crno grožđe koje u vrgoračkom kršu daje mekše tanine i voćni
                profil — idealno za zrela crna vina i blendove karaktera.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-gold-muted/20 shadow-lg">
            <iframe
              title="Karta — Dusina, Vrgorac"
              src="https://www.google.com/maps?q=43.2167,17.3667&z=14&hl=hr&output=embed"
              className="h-[320px] w-full md:h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="text-center font-body text-xs text-gold-muted/80">
            Dusina, Vrgorac · oko 43.2167° N, 17.3667° E
          </p>
        </motion.div>
      </div>
    </section>
  );
}
