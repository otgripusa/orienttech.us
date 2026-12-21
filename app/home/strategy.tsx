import Image from "next/image";
import Link from "next/link";
import { Icon } from "../components/material-symbol";
import { PartnerButton } from "../components/partnership";

const stages = [
  [
    "Atlanta Metropolitan Area",
    "Our first priorities are dealer and fleet partnerships in metro Atlanta and planning for local warehousing.",
  ],
  [
    "Southeastern United States",
    "We plan to expand wholesale distribution from Georgia to dealers and commercial fleets across the Southeast.",
  ],
  [
    "Nationwide Digital Commerce",
    "Direct online sales of tires, batteries, and lubricants across the United States via OTGRIP.",
  ],
  [
    "Connected Automotive Marketplace",
    "A multi-vendor network connecting manufacturers, authorized sellers, dealers, and customers.",
  ],
];

export function Expansion() {
  return (
    <section
      id="us-expansion"
      className="bg-deep-navy text-dark-on-surface py-section-md lg:py-section-lg border-b border-dark-outline-variant"
    >
      <div className="wrap reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <p className="font-mono text-mono-sm text-dark-tertiary uppercase tracking-widest">
              07 // North American Strategy
            </p>
            <h2 className="display text-white text-balance">Automotive Distribution in Atlanta, GA</h2>
            <p className="font-headline text-headline-sm text-dark-primary">
              Our plans for the Southeast and the wider US market
            </p>
            <p className="text-body-md text-dark-on-surface-variant text-pretty">
              We’re looking for tire dealers, fleet buyers and manufacturers to help build our US supply
              network. Our Atlanta team welcomes inquiries about product lines, order volumes and
              distribution territories.
            </p>
            <div className="pt-2">
              <PartnerButton category="US Expansion &amp; Strategic Alliance" className="button accent px-8">
                <span>Discuss a US Partnership</span>
                <Icon name="arrow_forward" className="text-title-md" />
              </PartnerButton>
            </div>
          </div>
          <div className="lg:col-span-6">
            <figure className="border border-dark-outline-variant rounded-sm overflow-hidden">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src="/images/image_7.png"
                  alt="Trucks on the interstate approaching the Atlanta, Georgia skyline"
                  fill
                  sizes="(min-width: 1280px) 576px, (min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 py-3 bg-dark-surface-container-low flex flex-wrap gap-2 items-center justify-center md:justify-between border-t border-dark-outline-variant">
                <span className="text-body-sm text-dark-on-surface">
                  Atlanta Metropolitan Area — Initial US Operational Base
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">STAGE 01</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-dark-outline-variant">
          {stages.map(([title, copy], index) => (
            <div
              key={title}
              className="p-6 border-r border-b border-dark-outline-variant bg-dark-surface-container-low"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`font-mono text-mono-sm ${index ? "text-dark-primary" : "text-dark-tertiary"}`}
                >
                  STAGE 0{index + 1}
                </span>
                <span className="text-label-sm text-dark-on-surface-variant uppercase">
                  {index ? "Planned" : "Initial Base"}
                </span>
              </div>
              <h3 className="text-title-lg text-white mb-1">{title}</h3>
              <p className="text-body-sm text-dark-on-surface-variant">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const brands = ["BRIDGESTONE", "CONTINENTAL", "HANKOOK", "COOPER TIRES", "GITI TIRE", "TOYO TIRES"];

export function Sourcing() {
  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
      <div className="wrap reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="eyebrow">09 // Global Sourcing Expertise</p>
            <h2 className="headline text-balance">Connecting Global Brands with New Markets.</h2>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              In Qatar, Orient Tech supplies globally recognized tire and battery brands across passenger and
              commercial segments. Building on that sourcing expertise, Orient Tech USA is inviting
              manufacturers to explore new American distribution channels.
            </p>
            <p className="text-body-sm text-light-on-surface-variant">
              Note: Middle Eastern retail and supply relationships reflect Orient Tech Qatar&#39;s regional
              portfolio and do not imply exclusive US distribution rights.
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 min-[370px]:grid-cols-2 sm:grid-cols-3 border-t border-l border-light-outline-variant">
              {brands.map((brand) => (
                <div
                  key={brand}
                  className="p-3 sm:p-6 bg-white border-r border-b border-light-outline-variant flex flex-col justify-between gap-1 text-light-on-surface-variant hover:bg-light-surface-container transition-colors"
                >
                  <span className="font-headline text-title-md sm:text-title-lg">{brand}</span>
                  <span className="font-mono text-mono-sm">Qatar Retail Portfolio</span>
                </div>
              ))}
            </div>
            <div className="p-6 panel flex flex-wrap items-center justify-center md:justify-between gap-4">
              <div className="text-title-md">Looking to enter the American automotive market?</div>
              <PartnerButton category="Manufacturer Partnership" className="px-6 py-2.5 button primary">
                Become a Brand Partner
              </PartnerButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const strengths = [
  "Established Industry Experience (15+ Years)",
  "International Sourcing Expertise",
  "Deep Automotive Product Knowledge",
  "Combined Wholesale & Retail Experience",
  "Physical & Digital Commerce Integration",
  "Technology-Driven Operations",
  "Long-Term Partnership Approach",
  "Customer-Centric Service Discipline",
];

export function Leadership() {
  return (
    <section id="why-orient-tech" className="bg-light-surface section">
      <div className="wrap reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <p className="eyebrow mb-2">10 // Competitive Foundation</p>
              <h2 className="headline">The Strength Behind Our Expansion.</h2>
            </div>
            <ol className="text-left divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
              {strengths.map((strength, index) => (
                <li key={strength} className="py-3 flex items-center gap-4">
                  <span className="font-mono text-mono-sm text-light-primary shrink-0">0{index + 1}</span>
                  <span className="text-title-md">{strength}</span>
                </li>
              ))}
            </ol>
          </div>

          <div
            id="leadership"
            className="lg:col-span-6 bg-deep-navy text-dark-on-surface rounded-sm p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <p className="font-mono text-mono-sm text-dark-tertiary uppercase tracking-widest mb-2">
                11 // Executive Perspective
              </p>
              <h2 className="headline text-white mb-6">Leadership with a Global Perspective.</h2>
              <blockquote className="text-body-lg text-dark-on-surface md:border-l-2 border-crimson md:pl-6 text-pretty">
                “Our vision for Orient Tech isn&#39;t just about delivering individual components—it&#39;s
                about connecting businesses and people to reliability, precision engineering, and integrity.
                As we expand into North America, we bring our unwavering commitment to high quality,
                transparency, and speed across every shipment delivered across the United States.”
              </blockquote>
            </div>
            <div className="flex flex-col md:flex-row flex-wrap items-center justify-between gap-4 pt-6 border-t border-dark-outline-variant">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <div className="shrink-0 w-12 h-12 rounded-sm bg-light-primary flex items-center justify-center font-headline text-title-lg text-white">
                  RM
                </div>
                <div>
                  <div className="text-title-md text-white">Roopesh Mohanan</div>
                  <div className="text-body-sm text-dark-on-surface-variant">
                    Founder &amp; CEO — Orient Group of Companies
                  </div>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-label-lg text-dark-primary hover:text-white"
              >
                <span>Contact Our Atlanta Team</span>
                <Icon name="arrow_forward" className="text-title-md" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
