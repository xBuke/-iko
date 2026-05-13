"use client";

import { useEffect, useState } from "react";

/**
 * Trenutni vertikalni offset skrola (`window.scrollY`), ažuriran na scroll.
 * Koristi se za navigaciju (transparentno → tamno) i druge scroll-efekte.
 */
export function useScrollPosition(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const update = () => setScrollY(window.scrollY);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return scrollY;
}
