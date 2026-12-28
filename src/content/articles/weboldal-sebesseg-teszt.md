---
title: "Gyors weboldal és PageSpeed"
description: "A Core Web Vitals és a PageSpeed-pontszám magyarázata, és hogy mit javíts először."
seoTitle: "Weboldal sebesség teszt: PageSpeed érthetően"
metaDescription: "Így teszteld a weboldalad sebességét: mit mérnek a PageSpeed számai, mi számít jó pontszámnak, és mit javíts először."
heading:
  lead: "Weboldal sebesség teszt:"
  rest: "mit mér a PageSpeed, és mit javíts először?"
order: 4
publishDate: 2026-12-28
shareImage: "/knowledge-base/weboldal-sebesseg-teszt-share.png"
summary: "A PageSpeed Insights ingyen megmutatja, milyen gyors az oldalad. A 90 feletti pontszám számít jónak, de a valódi látogatóktól származó Core Web Vitals adatok fontosabbak, mint maga a pontszám."
faq:
  - question: "Hogyan mérjem a weboldalam sebességét?"
    answer: "Nyisd meg a pagespeed.web.dev oldalt, írd be a címedet, és indítsd el a mérést. Nézd meg a mobilos és az asztali eredményt is, és ne csak a főoldalt mérd."
  - question: "Mi számít jó PageSpeed-pontszámnak?"
    answer: "A 90 és afölötti pontszám jó, az 50–89 közötti javításra szorul, az 50 alatti gyenge."
  - question: "Miért lassú a mobilos oldal?"
    answer: "A mérés egy középkategóriás telefont és mobilhálózatot szimulál, ahol a nagy képek és a sok szkript jobban meglátszik, mint egy vezetékes kapcsolatú számítógépen."
  - question: "Befolyásolja a sebesség a Google-helyezést?"
    answer: "A Google rangsorolási rendszerei figyelembe veszik a Core Web Vitals mutatókat, de a jó érték nem garantál előkelő helyet. A tartalom relevanciája ennél fontosabb."
related:
  - weboldal-karbantartas
  - megjelenes-ai-keresokben
  - akadalymentes-weboldal
---

## **Hogyan mérd** meg?

A Google ingyenes eszköze a [PageSpeed Insights](https://pagespeed.web.dev/). Kétféle adatot mutat:

- **Valódi látogatók adatai:** az elmúlt 28 nap tapasztalatai a Chrome felhasználóitól. Kis forgalmú oldalnál előfordulhat, hogy nincs elég adat.
- **Laboratóriumi mérés:** egy szimulált betöltés, amely a hibakeresésben segít. A jó laboreredmény még nem jelenti, hogy a látogatóid is gyorsnak érzik az oldalt.

## **Mit mér** a PageSpeed?

A három legfontosabb mutató a Core Web Vitals:

- **LCP:** mennyi idő alatt jelenik meg a legnagyobb tartalmi elem. Jó, ha legfeljebb 2,5 másodperc.
- **INP:** milyen gyorsan reagál az oldal a kattintásra vagy érintésre. Jó, ha legfeljebb 200 ezredmásodperc.
- **CLS:** mennyit ugrál a tartalom betöltés közben. Jó, ha legfeljebb 0,1.

Egy oldal akkor teljesíti ezeket, ha a látogatások legalább 75%-ában a jó tartományban van.

## **Mi számít** jó pontszámnak?

A laboratóriumi pontszám 90-től jó, 50 és 89 között javítandó, 50 alatt gyenge. Ne a 100 pont legyen a cél: a látogatónak az számít, hogy az oldal gyorsan megjelenjen és ne ugráljon.

## **Miért lassabb** mobilon?

A mobilos mérés középkategóriás telefonnal és mobilhálózattal számol. Ami asztali gépen észrevétlen, az telefonon másodpercekbe kerülhet.

## **Mit javíts** először?

1. **Képek:** méretezd át és tömörítsd őket, használj modern formátumot, például WebP-t.
2. **Fölösleges szkriptek:** törölj minden bővítményt, követőkódot és beágyazást, amit nem használsz.
3. **Betűtípusok:** kevesebb betűcsalád és vastagság, gyorsabb betöltés.
4. **Helyfoglalás:** a képeknek és beágyazásoknak legyen megadott méretük, hogy ne ugorjon az oldal.
5. **Tárhely:** lassú szerveren a jól megépített oldal is lassan indul.

Ha ezt nem szeretnéd magad intézni, nézd meg, [mit vállalunk a szolgáltatásunkban](/szolgaltatas).

<p class="note"><strong>Források:</strong> <a href="https://developers.google.com/speed/docs/insights/v5/about" target="_blank" rel="noopener">Google – PageSpeed Insights</a>, <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener">web.dev – Web Vitals</a>, <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener">Google – az oldalélmény és a keresés</a></p>
