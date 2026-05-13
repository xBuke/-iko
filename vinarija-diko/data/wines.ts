export type WineType = "bijelo" | "crno" | "rosé";

export type Wine = {
  id: string;
  name: string;
  year: number;
  type: WineType;
  color: string;
  description: string;
  grapes: string;
  serving: string;
  pairing: string;
  region: string;
};

export const wines: Wine[] = [
  {
    id: "marastina-2020",
    name: "Maraština",
    year: 2020,
    type: "bijelo",
    color: "#f5e6c8",
    description:
      "Autohtona dalmatinska bijela sorta s aromama svježeg citrusa i koštuničastog voća. Zlatnožute boje, svježa i mineralna.",
    grapes: "Maraština 100%",
    serving: "10–12°C",
    pairing: "Bijela riba, teletina, tvrdi sirevi",
    region: "Dusina, Vrgorac",
  },
  {
    id: "marastina-dika-sur-lie",
    name: "Maraština Dika Sur Lie",
    year: 2021,
    type: "bijelo",
    color: "#d4b896",
    description:
      "Odležavanje na talogu daje ovom vinu kremast, punoćan karakter uz zadržanu svježinu. Nagrađivano na domaćim ocjenjivanjima.",
    grapes: "Maraština 100%",
    serving: "11–13°C",
    pairing: "Školjke, riba na gradele, kozji sir",
    region: "Dusina, Vrgorac",
  },
  {
    id: "merlot-2020",
    name: "Merlot",
    year: 2020,
    type: "crno",
    color: "#6b2d3e",
    description:
      "Merlot iz vrgoračkog terroira — mediteranski karakter s notama crvenog voća i blagih začina.",
    grapes: "Merlot 100%",
    serving: "16–18°C",
    pairing: "Janjetina, zreli sirevi, janjeći paprikaš",
    region: "Dusina, Vrgorac",
  },
  {
    id: "rose-2022",
    name: "Rosé",
    year: 2022,
    type: "rosé",
    color: "#e8a0a0",
    description:
      "Svježe ljetno rosé vino, idealno za dalmatinsko sunce i dobro društvo.",
    grapes: "Sortiment",
    serving: "8–10°C",
    pairing: "Lignje, salate, lagana predjela",
    region: "Dusina, Vrgorac",
  },
];
