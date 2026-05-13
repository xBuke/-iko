"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Wine } from "@/data/wines";
import { wines } from "@/data/wines";
import { winePlaceholderImageSrc } from "@/data/unsplash";

type FilterId = "all" | "bijelo" | "rose" | "crno";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "Sva vina" },
  { id: "bijelo", label: "Bijela" },
  { id: "rose", label: "Rosé" },
  { id: "crno", label: "Crna" },
];

function wineMatchesFilter(wine: Wine, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "bijelo") return wine.type === "bijelo";
  if (filter === "rose") return wine.type === "rosé";
  return wine.type === "crno";
}

function typeLabel(type: Wine["type"]): string {
  switch (type) {
    case "bijelo":
      return "Bijelo";
    case "rosé":
      return "Rosé";
    case "crno":
      return "Crno";
    default:
      return type;
  }
}

export function WinesSection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selected, setSelected] = useState<Wine | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered = useMemo(
    () => wines.filter((w) => wineMatchesFilter(w, filter)),
    [filter],
  );

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selected]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="vina"
      className="scroll-mt-24 border-t border-gold-muted/15 bg-[var(--color-surface-deep)] px-6 py-20 lg:px-8"
      aria-labelledby="wines-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="wines-heading"
          className="font-heading text-3xl font-semibold tracking-[0.06em] text-gold md:text-4xl"
        >
          Naša vina
        </h2>

        <div
          className="mt-10 flex flex-wrap gap-3"
          role="group"
          aria-label="Filtar po vrsti vina"
        >
          {FILTERS.map(({ id, label }) => {
            const active = filter === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(id)}
                className={`rounded-full border px-5 py-2 font-body text-xs uppercase tracking-[0.22em] transition-colors ${
                  active
                    ? "border-gold/70 bg-gold/10 text-gold"
                    : "border-gold-muted/25 text-cream/70 hover:border-gold-muted/45 hover:text-cream"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <motion.ul
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((wine) => (
              <motion.li
                key={wine.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="list-none"
              >
                <WineCard wine={wine} onOpen={() => setSelected(wine)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {selected ? (
          <WineDrawer
            key={selected.id}
            wine={selected}
            onClose={() => setSelected(null)}
            reducedMotion={!!prefersReducedMotion}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function WineCard({
  wine,
  onOpen,
}: {
  wine: Wine;
  onOpen: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const showExtra = prefersReducedMotion || hovered;
  const cardImage = winePlaceholderImageSrc(wine.id);

  return (
    <motion.article
      layout
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -6, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }
      }
      className="relative overflow-hidden rounded-lg border border-gold-muted/15 bg-surface-elevated/80 shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
    >
      <button
        type="button"
        onClick={onOpen}
        className="group flex w-full flex-col text-left outline-none ring-gold/40 focus-visible:ring-2"
      >
        <div className="relative h-44 w-full shrink-0 md:h-48">
          <Image
            src={cardImage}
            alt={wine.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1a1208]/90 via-transparent to-transparent"
            aria-hidden
          />
        </div>
        <div className="flex min-h-[168px] flex-1">
          <span
            className="w-1.5 shrink-0 self-stretch"
            style={{ backgroundColor: wine.color }}
            aria-hidden
          />
          <div className="relative flex flex-1 flex-col p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-heading text-2xl text-gold">{wine.name}</h3>
              <span className="font-body text-sm text-gold-muted">{wine.year}</span>
            </div>
            <p className="mt-1 font-body text-xs uppercase tracking-[0.2em] text-cream/55">
              {typeLabel(wine.type)}
            </p>

            <AnimatePresence initial={false}>
              {showExtra && (
                <motion.div
                  key={`${wine.id}-hover`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 8 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-5 space-y-3 border-t border-gold-muted/15 pt-5"
                >
                  <p className="font-body text-sm leading-relaxed text-cream/85">
                    {wine.description}
                  </p>
                  <p
                    className="border-l-2 pl-3 font-body text-sm text-cream/75"
                    style={{ borderColor: `${wine.color}99` }}
                  >
                    <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-gold-muted">
                      Užina
                    </span>
                    {wine.pairing}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <p
              className={`mt-auto pt-6 font-body text-[0.65rem] uppercase tracking-[0.2em] transition-colors ${
                hovered ? "text-gold-muted" : "text-gold-muted/35"
              }`}
            >
              Klik za sve detalje
            </p>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

function WineDrawer({
  wine,
  onClose,
  reducedMotion,
}: {
  wine: Wine;
  onClose: () => void;
  reducedMotion: boolean;
}) {
  const dur = reducedMotion ? 0 : 0.32;

  return (
    <motion.div
      className="fixed inset-0 z-[60]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: dur * 0.65 }}
    >
      <button
        type="button"
        aria-label="Zatvori panel"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={`wine-drawer-title-${wine.id}`}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-gold-muted/20 bg-[var(--color-surface-deep)] shadow-2xl"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{
          type: "tween",
          duration: dur,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div
          className="h-1.5 w-full shrink-0"
          style={{ backgroundColor: wine.color }}
          aria-hidden
        />

        <div className="relative h-44 w-full shrink-0">
          <Image
            src={winePlaceholderImageSrc(wine.id)}
            alt={wine.name}
            fill
            sizes="448px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-deep)] to-transparent" aria-hidden />
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-gold-muted/15 px-6 py-5">
          <div>
            <h2
              id={`wine-drawer-title-${wine.id}`}
              className="font-heading text-2xl text-gold"
            >
              {wine.name}
            </h2>
            <p className="mt-1 font-body text-sm text-gold-muted">
              {wine.year} · {typeLabel(wine.type)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gold-muted/30 px-3 py-1.5 font-body text-xs uppercase tracking-[0.18em] text-cream/90 transition-colors hover:border-gold/40 hover:text-gold"
          >
            Zatvori
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="font-body text-base leading-relaxed text-cream/90">
            {wine.description}
          </p>

          <dl className="mt-8 space-y-5 font-body text-sm">
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-muted">
                Grožđe
              </dt>
              <dd className="mt-1 text-cream/85">{wine.grapes}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-muted">
                Posluživanje
              </dt>
              <dd className="mt-1 text-cream/85">{wine.serving}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-muted">
                Preporučena užina
              </dt>
              <dd className="mt-1 text-cream/85">{wine.pairing}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-gold-muted">
                Podrijetlo
              </dt>
              <dd className="mt-1 text-cream/85">{wine.region}</dd>
            </div>
          </dl>
        </div>
      </motion.aside>
    </motion.div>
  );
}
