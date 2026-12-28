// Company details for structured data, and helpers for the public URLs used in meta tags.
import { contact } from "./navigation";

export const siteUrl = import.meta.env.SITE;

export const defaultShareImage = {
  src: "/global/share.png",
  alt: "Prossmark: profi weboldal 0 Ft indulási díjjal, kiszámítható havidíjért",
};

/** Public path of a page: the build adds ".html" to file names, but the site's URLs don't show it. */
export function publicPath(pathname: string): string {
  return pathname.replace(/(\/index)?\.html$/, "").replace(/\/$/, "") || "/";
}

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

const organizationId = absoluteUrl("/#organization");

/** Points other schemas at the organization described on the home page. */
export const organizationReference = {
  "@type": "Organization",
  "@id": organizationId,
  name: "Prossmark",
  url: absoluteUrl("/"),
};

export const organizationSchema = {
  ...organizationReference,
  legalName: "PRO-SS Kft.",
  logo: absoluteUrl("/global/favicon.png"),
  email: contact.email,
  telephone: contact.phoneHref.replace("tel:", ""),
  taxID: "12938689-2-13",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Árpád utca 40.",
    postalCode: "2310",
    addressLocality: "Szigetszentmiklós",
    addressCountry: "HU",
  },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: "Prossmark",
  url: absoluteUrl("/"),
  inLanguage: "hu",
  publisher: { "@id": organizationId },
};
