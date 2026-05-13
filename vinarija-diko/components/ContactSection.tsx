"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { UNSPLASH } from "@/data/unsplash";

const viewport = { once: true, margin: "-80px" as const };

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_EMAIL ?? "vinarijadiko@gmail.com";
const WHATSAPP_HREF = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP ?? "385919999999"}`;
const INSTAGRAM_HREF = "https://www.instagram.com/vinarijadiko/";
const FACEBOOK_HREF = "https://www.facebook.com/";

export function ContactSection() {
  const [sentHint, setSentHint] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();

    const subject = encodeURIComponent(`Upit s web stranice — ${name || "Posjetitelj"}`);
    const body = encodeURIComponent(
      `Ime: ${name}\nEmail: ${email}\n\nPoruka:\n${message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSentHint(true);
  };

  return (
    <section
      id="kontakt"
      className="relative scroll-mt-24 overflow-hidden border-t border-gold-muted/15 px-6 py-20 lg:px-8"
      aria-labelledby="contact-heading"
    >
      <Image
        src={UNSPLASH.cellar}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        aria-hidden
      />
      <div className="absolute inset-0 bg-[#120d07]/88" aria-hidden />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            id="contact-heading"
            className="font-heading text-3xl font-semibold tracking-[0.06em] text-gold md:text-4xl"
          >
            Dođite na degustaciju
          </h2>
          <p className="mt-6 font-body text-base leading-relaxed text-cream/85">
            Pozivamo vas da posjetite naš podrum u Dusini. Degustacije po dogovoru.
          </p>
          <p className="mt-4 font-body text-sm text-gold-muted">
            Dusina, 21276 Vrgorac
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-[#25D366] px-6 py-3 font-body text-sm font-medium uppercase tracking-[0.12em] text-white shadow-lg transition hover:bg-[#1ebe57]"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center rounded-lg border border-gold-muted/35 bg-surface-elevated/90 px-6 py-3 font-body text-sm uppercase tracking-[0.12em] text-cream backdrop-blur-sm transition hover:border-gold/45 hover:text-gold"
            >
              Email
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-14 space-y-5 rounded-xl border border-gold-muted/25 bg-surface/35 p-6 backdrop-blur-md md:p-8"
          >
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Ime
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Ime"
                className="w-full rounded-md border border-gold-muted/25 bg-[var(--color-surface-deep)]/90 px-4 py-3 font-body text-sm text-cream placeholder:text-cream/35 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="sr-only">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Email"
                className="w-full rounded-md border border-gold-muted/25 bg-[var(--color-surface-deep)]/90 px-4 py-3 font-body text-sm text-cream placeholder:text-cream/35 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="sr-only">
                Poruka
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Poruka"
                className="w-full resize-y rounded-md border border-gold-muted/25 bg-[var(--color-surface-deep)]/90 px-4 py-3 font-body text-sm text-cream placeholder:text-cream/35 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md border border-gold/40 bg-gold/10 py-3 font-body text-sm uppercase tracking-[0.2em] text-gold transition hover:bg-gold/20 sm:w-auto sm:px-10"
            >
              Pošalji
            </button>
            {sentHint && (
              <p className="font-body text-xs text-gold-muted" role="status">
                Ako se mail klijent nije otvorio, provjerite blokatore ili ručno
                pošaljite na {CONTACT_EMAIL}.
              </p>
            )}
          </form>

          <motion.div
            className="mt-12 flex flex-wrap gap-6 border-t border-gold-muted/15 pt-10 font-body text-sm"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          >
            <a
              href={INSTAGRAM_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/80 underline-offset-4 transition hover:text-gold hover:underline"
            >
              Instagram @vinarijadiko
            </a>
            <a
              href={FACEBOOK_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/80 underline-offset-4 transition hover:text-gold hover:underline"
            >
              Facebook
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
