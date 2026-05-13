/** Direktni Unsplash placeholder URL-ovi (besplatno korištenje). */
export const UNSPLASH = {
  hero:
    "https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?w=1920&q=80",
  story:
    "https://images.unsplash.com/photo-1543418219-44e30b057fea?w=1200&q=80",
  wineWhiteBottle:
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
  wineBlackBottle:
    "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&q=80",
  wineRoseGlass:
    "https://images.unsplash.com/photo-1558346648-9757f2fa4474?w=800&q=80",
  wineWhiteOutdoor:
    "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80",
  vineyardRows:
    "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1600&q=80",
  cellar:
    "https://images.unsplash.com/photo-1528823872057-9c018575800b?w=1600&q=80",
} as const;

/** Slika za karticu/drawer prema ID-u vina (Maraština = bijela boca, Merlot = crna, Rosé = rosé). */
export function winePlaceholderImageSrc(wineId: string): string {
  switch (wineId) {
    case "marastina-2020":
    case "marastina-dika-sur-lie":
      return UNSPLASH.wineWhiteBottle;
    case "merlot-2020":
      return UNSPLASH.wineBlackBottle;
    case "rose-2022":
      return UNSPLASH.wineRoseGlass;
    default:
      return UNSPLASH.wineWhiteOutdoor;
  }
}
