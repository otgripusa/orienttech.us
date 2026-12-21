import Image from "next/image";
import { Icon } from "../components/material-symbol";

const verticals = [
  {
    id: "tires",
    status: "Intl & Planned US",
    title: "Passenger & Commercial Tires",
    copy: "Passenger vehicles, SUVs, commercial vehicles, trucks, and buses.",
    src: "/images/image_5.png",
    alt: "Passenger and commercial vehicle tires in distribution warehouse",
  },
  {
    id: "batteries",
    status: "Intl & Planned US",
    title: "Automotive Batteries",
    copy: "Automotive power solutions for individual and commercial transportation.",
    src: "/images/image_6.png",
    alt: "Commercial automotive batteries and lubricants inventory",
  },
  {
    id: "lubricants",
    status: "Intl & Planned US",
    title: "Lubricants",
    copy: "Engine oils, automotive fluids, and synthetic maintenance products.",
    icon: "oil_barrel",
  },
  {
    id: "spare-parts",
    status: "Intl & Planned US",
    title: "Automotive Spare Parts",
    copy: "Automotive replacement components and aftermarket products.",
    icon: "settings",
  },
  {
    id: "warehousing",
    status: "Established ME / US Plan",
    title: "Warehousing & Industrial Storage",
    copy: "Racking, shelving, inventory infrastructure, and industrial storage solutions.",
    src: "/images/image_4.png",
    alt: "Industrial racking and warehouse storage infrastructure",
  },
  {
    id: "automotive-services",
    status: "Established Qatar",
    title: "Automotive Services",
    copy: "Tire installation, battery replacement, maintenance, and mobile garage expertise.",
    src: "/images/image_3.png",
    alt: "Mobile garage and automotive service operations",
  },
  {
    id: "wholesale-distribution",
    status: "Intl & Planned US",
    title: "Wholesale Distribution",
    copy: "Business supply relationships supporting retailers, dealers, workshops, and fleets.",
    icon: "local_shipping",
  },
  {
    id: "digital-commerce",
    status: "US Expansion",
    title: "Digital Commerce",
    copy: "Technology-enabled automotive purchasing, procurement, and marketplace platforms via OTGRIP.",
    icon: "hub",
  },
] as const;

export function Businesses() {
  return (
    <section id="verticals" className="bg-light-surface section">
      <div className="wrap reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-2">06 // Business Verticals</p>
            <h2 className="display text-balance">Automotive Products &amp; Wholesale Supply</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-body-md text-light-on-surface-variant">
              Our US plans focus on wholesale tires, batteries, lubricants and spare parts for dealers
              and fleets. Our service stations and mobile garages operate in Qatar.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {verticals.map((business, index) => {
            const dark = business.title === "Digital Commerce";
            const photo = "src" in business;
            return (
              <article
                id={business.id}
                key={business.title}
                className={`panel overflow-hidden ${dark ? "bg-deep-navy text-white border-deep-navy" : photo ? "bg-white" : "bg-light-surface-container-low"}`}
              >
                {photo && (
                  <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container">
                    <Image
                      src={business.src}
                      alt={business.alt}
                      fill
                      sizes="(min-width: 1280px) 276px, (min-width: 1024px) 24vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className={`flex items-center justify-between gap-2 ${photo ? "mb-1" : "mb-4"}`}>
                    <span
                      className={`font-mono text-mono-sm ${dark ? "text-dark-tertiary" : "text-light-primary"}`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`text-label-sm uppercase ${dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}
                    >
                      {business.status}
                    </span>
                  </div>
                  {!photo && (
                    <Icon
                      name={business.icon}
                      className={`mb-2 ${dark ? "text-white" : "text-light-primary"}`}
                    />
                  )}
                  <h3 className="text-title-lg mb-1">{business.title}</h3>
                  <p
                    className={`text-body-sm ${dark ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}
                  >
                    {business.copy}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
