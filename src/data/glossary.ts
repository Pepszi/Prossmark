// Terms explained in pop-ups wherever they appear.
export const glossary = {
  staticPage: {
    title: "Statikus oldal",
    definition:
      "Állandó tartalmú oldal, például Rólunk vagy Szolgáltatások. A blogbejegyzések és a referenciák ebbe nem számítanak bele.",
  },
  basicSeo: {
    title: "Alap SEO",
    definition: "Keresőbarát címek és leírások, gyors betöltés, és az oldal beküldése a Google-nak, hogy megtaláljanak.",
  },
  analytics: {
    title: "Analitika",
    definition: "Látogatottságmérés, amely megmutatja, hányan látogatják az oldalt, honnan érkeznek, és mit néznek meg.",
  },
  searchConsole: {
    title: "Search Console",
    definition: "A Google eszköze, amely megmutatja, milyen keresésekre jelenik meg az oldalad.",
  },
  integrations: {
    title: "Integrált funkciók",
    definition:
      "A weboldalba épített eszközök, amelyek munkát vesznek le a válladról, például online időpontfoglaló vagy árkalkulátor.",
  },
  conversionTracking: {
    title: "Konverziómérés",
    definition: "Méri, hány látogatóból lesz érdeklődő vagy foglalás.",
  },
};

export const term = (key: keyof typeof glossary, label: string) => ({ term: label, ...glossary[key] });
