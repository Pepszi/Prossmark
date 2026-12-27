// The three subscription packages: a short feature list for the home page and the full one for the pricing page.
import { term } from "./glossary";

export type FeaturePart = string | { term: string; title: string; definition: string } | { strong: FeaturePart[] };

export interface Plan {
  name: string;
  subtitle: string;
  price: string;
  setupFee: string;
  listPrice: string;
  includes?: string;
  features: FeaturePart[][];
  fullFeatures: FeaturePart[][];
  featured?: boolean;
}

export const plans: Plan[] = [
  {
    name: "START",
    subtitle: "Az induláshoz",
    price: "14 900 Ft",
    setupFee: "89 900 Ft",
    listPrice: "180 000 Ft",
    features: [
      ["Max. 3 ", term("staticPage", "statikus oldal")],
      ["Kapcsolati űrlap, térkép, ", term("basicSeo", "alap SEO")],
      ["Havonta 1 apró módosítás, például új nyitvatartás, ár vagy egy kép cseréje"],
    ],
    fullFeatures: [
      [{ strong: ["Max. 3 ", term("staticPage", "statikus oldal")] }, " (+2 500 Ft +\u00a0ÁFA\u00a0/\u00a0hó extra oldalanként)"],
      ["Teljes technikai ügyintézés: tárhely, SSL, mentések, frissítések"],
      ["Szövegírás és szerkezettervezés"],
      ["Letisztult, időtálló dizájn"],
      ["Kapcsolati űrlap, Google Térkép, ", term("basicSeo", "alap\u00a0SEO")],
      [{ strong: ["Havonta 1 apró módosítás"] }, ", például új nyitvatartás, ár vagy egy kép cseréje"],
    ],
  },
  {
    name: "PLUS",
    subtitle: "A növekedéshez",
    price: "24 900 Ft",
    setupFee: "159 900 Ft",
    listPrice: "320 000 Ft",
    featured: true,
    includes: "Minden, ami a START-ban, plusz:",
    features: [
      ["Max. 7 ", term("staticPage", "statikus oldal"), " + korlátlan blog/referencia"],
      [term("analytics", "Analitika"), " és ", term("searchConsole", "Search Console"), " beállítása"],
      [term("integrations", "Integrált funkciók")],
      ["Rendszeres frissítések, például néhány szöveg- és képcsere vagy egy új blogbejegyzés minden hónapban"],
    ],
    fullFeatures: [
      [{ strong: ["Max. 7 ", term("staticPage", "statikus oldal")] }],
      ["Korlátlan blog és referencia"],
      ["Egyedi dizájn, saját karakterrel"],
      [term("analytics", "Analitika"), " és ", term("searchConsole", "Search Console"), " beállítása"],
      [term("integrations", "Integrált funkciók")],
      ["Többnyelvű oldal"],
      [
        { strong: ["Rendszeres frissítések"] },
        ", például néhány szöveg- és képcsere vagy egy új blogbejegyzés minden hónapban",
      ],
    ],
  },
  {
    name: "PRO",
    subtitle: "A bővítéshez",
    price: "49 900 Ft",
    setupFee: "299 900 Ft",
    listPrice: "600 000 Ft",
    includes: "Minden, ami a PLUS-ban, plusz:",
    features: [
      ["Induláskor max. 12 statikus oldal, később korlátlanul bővíthető"],
      ["Kiemelt prioritású technikai üzemeltetés"],
      ["Bőven elég keret a bővítésre is, akár egy új oldalra vagy egy funkció módosítására"],
    ],
    fullFeatures: [
      [{ strong: ["Induláskor max. 12 statikus oldal"] }, ", később korlátlanul bővíthető"],
      ["Kiemelt prioritású technikai üzemeltetés"],
      [term("conversionTracking", "Konverziómérés"), " igény szerint"],
      [{ strong: ["Bőven elég keret a bővítésre is"] }, ", akár egy új oldalra vagy egy funkció módosítására"],
    ],
  },
];
