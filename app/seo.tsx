import type { Metadata } from "next";
import { company } from "./company";
import { contactTrail, pages, siteOrigin } from "./site";

type Page = keyof typeof pages;

export function pageMetadata(page: Page): Metadata {
  const { url, title, description } = pages[page];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: company.name, locale: "en_US", url, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

const organization = {
  "@type": "Organization",
  "@id": `${pages.home.url}#organization`,
  name: company.name,
  legalName: company.legalName,
  url: pages.home.url,
  logo: `${siteOrigin}${company.logo}`,
  image: `${siteOrigin}${company.logo}`,
  description:
    "Orient Tech USA is developing a wholesale network for tires, automotive batteries and lubricants from its US base in Atlanta, Georgia.",
  email: company.email,
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: company.city,
    addressRegion: company.region,
    addressCountry: company.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Wholesale and partnership inquiries",
    url: pages.contact.url,
    email: company.email,
    telephone: company.phone,
    areaServed: company.country,
    availableLanguage: "English",
  },
};

export function StructuredData({ page }: { page: Page }) {
  const { url, title, description } = pages[page];
  const publisher = { "@id": organization["@id"] };
  const website = {
    "@type": "WebSite",
    "@id": `${pages.home.url}#website`,
    name: company.name,
    url: pages.home.url,
    inLanguage: "en-US",
    publisher,
  };
  const breadcrumb =
    page === "contact"
      ? {
          "@type": "BreadcrumbList",
          itemListElement: contactTrail.map(({ name, url }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: url,
          })),
        }
      : undefined;
  const webPage = {
    "@type": page === "contact" ? "ContactPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": website["@id"] },
    breadcrumb,
    mainEntity: publisher,
  };
  const data = { "@context": "https://schema.org", "@graph": [organization, website, webPage] };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
