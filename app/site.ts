// Canonical URLs must stay on the public domain, including on preview builds.
export const siteOrigin = new URL(process.env.SITE_URL || "https://orienttech.us").origin;

export const pages = {
  home: {
    url: `${siteOrigin}/`,
    title: "Automotive Distribution in Atlanta, GA | Orient Tech USA",
    description:
      "Orient Tech USA is building a wholesale network for tires, batteries and lubricants in Atlanta, Georgia. Explore partnerships for US dealers and fleets.",
  },
  contact: {
    url: `${siteOrigin}/contact`,
    title: "Contact Orient Tech USA | Atlanta, GA Dealer & Fleet Inquiries",
    description:
      "Contact our Atlanta, GA team about wholesale tires, automotive batteries, fleet purchasing and US distribution partnerships. Call (404) 956-5578.",
  },
};
