import { company } from "./company";

// Canonical URLs must stay on the public domain, including on preview builds.
export const siteOrigin = new URL(process.env.SITE_URL || "https://orienttech.us").origin;

export const pages = {
  home: {
    url: `${siteOrigin}/`,
    title: "Automotive Wholesale Partnerships in Atlanta | Orient Tech USA",
    description:
      "Orient Tech USA is building a wholesale network for tires, batteries and lubricants in Atlanta, GA. Explore dealer, fleet and supplier partnerships.",
  },
  contact: {
    url: `${siteOrigin}/contact`,
    title: "Contact Orient Tech USA in Atlanta, GA | Wholesale Inquiries",
    description: `Call ${company.phoneDisplay} or contact our Atlanta team about wholesale tires, automotive batteries, lubricants and fleet purchasing in the US.`,
  },
};

export const contactTrail = [
  { name: "Home", url: pages.home.url },
  { name: "Contact Us", url: pages.contact.url },
];
