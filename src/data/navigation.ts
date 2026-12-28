// Site navigation, contact details and legal links shared by the header and footer.
export interface NavLink {
  label: string;
  href: string;
}

export const mainLinks: NavLink[] = [
  { label: "Szolgáltatás", href: "/szolgaltatas" },
  { label: "Csomagok és árak", href: "/arak" },
  { label: "Referenciák", href: "/referenciak" },
  { label: "Rólunk", href: "/rolunk" },
];

export const footerLinks: NavLink[] = [
  ...mainLinks.slice(0, 3),
  { label: "Tudástár", href: "/tudastar" },
  ...mainLinks.slice(3),
  { label: "Kapcsolat", href: "/kapcsolat" },
];

// The legal pages are not designed yet. The ÁSZF still holds placeholder text.
export const legalLinks: NavLink[] = [
  { label: "ÁSZF", href: "/aszf" },
  { label: "Adatvédelmi tájékoztató", href: "/adatvedelmi-tajekoztato" },
  { label: "Impresszum", href: "/impresszum" },
];

export const contact = {
  email: "hello@prossmark.hu",
  phone: "+36 30 990 9406",
  phoneHref: "tel:+36309909406",
};
