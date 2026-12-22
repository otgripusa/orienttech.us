import Image from "next/image";
import { company } from "../company";
import { Icon } from "../components/material-symbol";
import { Branches } from "../components/branches";

export function Hero() {
  return (
    <section className="relative bg-deep-navy text-dark-on-surface overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/image_1.png"
          alt="International maritime container terminal and commercial freight highway corridor at dawn"
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="hero-image object-cover opacity-45"
        />
        <div className="absolute inset-0 hero-shade"></div>
      </div>

      <div className="hero-content relative wrap py-11 md:py-section-md lg:py-section-lg min-h-[680px] flex flex-col justify-between gap-8">
        <div className="hero-locations flex flex-col md:flex-row md:flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div className="font-mono text-mono-sm text-dark-on-surface-variant tracking-widest">
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-crimson" aria-hidden="true" />
              ORIENT TECH USA, INC.
            </span>
            <span className="hidden md:inline"> • </span>
            <span className="block mt-1 md:inline md:mt-0">CORPORATE HEADQUARTERS</span>
          </div>
          <div className="grid w-full max-w-sm grid-cols-[1fr_auto_1fr] items-center gap-2 md:flex md:w-auto md:gap-6 font-mono text-mono-sm text-dark-on-surface-variant">
            <span>DOHA, QATAR</span>
            <Icon name="arrow_forward" className="text-crimson text-[16px] md:text-[9px]" />
            <span className="text-white">ATLANTA, GEORGIA</span>
          </div>
        </div>

        <div className="hero-copy max-w-3xl flex flex-col gap-5 md:gap-6 my-auto">
          <h1 className="font-headline font-bold md:text-display-xl text-white text-balance">
            From Qatar to America.
            <br />A Legacy in Motion.
          </h1>
          <p className="md:text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            From Atlanta, Georgia, Orient Tech USA is building a wholesale network for tires, automotive
            batteries and lubricants. We bring over 15 years of industry experience to the US market.
          </p>
          <div className="action-pair flex flex-wrap items-center gap-4 pt-2">
            <a href="#journey" className="button accent relative px-8 py-3.5">
              <span>Explore Our Journey</span>
              <Icon name="arrow_forward" className="text-title-md max-md:absolute max-md:right-5" />
            </a>
            <a href="#us-expansion" className="button outline-button px-8 py-3.5">
              <span>Discover Our US Expansion</span>
            </a>
          </div>
        </div>

        <div className="hero-foot flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 pt-4 border-t border-dark-outline-variant">
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            ESTABLISHED IN QATAR
            <span className="hidden md:inline"> • </span>
            <span className="block md:inline">EXPANDING IN THE UNITED STATES</span>
          </span>
          <a
            href="#credibility"
            className="inline-flex items-center gap-1 text-label-md text-dark-on-surface-variant hover:text-white"
          >
            <span>Scroll to explore</span>
            <Icon name="south" className="text-title-md" />
          </a>
        </div>
      </div>
    </section>
  );
}

const metrics = [
  ["15+", "Years of Industry Experience", "Proven automotive trading, wholesale, and retail operations."],
  ["4", "Automotive Service Stations in Qatar", "Salwa, Duhail, Al Rayyan, and Al Waab facilities."],
  ["2", "Established Middle Eastern Markets", "Active commercial operations in Qatar and Bahrain."],
  ["2026", "United States Expansion", "Orient Tech USA, Inc. launching from Atlanta, Georgia."],
];

export function Credibility() {
  return (
    <section
      id="credibility"
      className="bg-light-surface border-b border-light-outline-variant py-section-md"
    >
      <div className="wrap reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-2">Verified Corporate Footprint</p>
            <h2 className="headline text-balance">Experience That Travels Beyond Borders.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              Built over 15+ years of automotive trading, distribution, retail, and service operations in the
              Middle East—now establishing our American corporate base in Atlanta, Georgia.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-light-outline-variant">
          {metrics.map(([value, title, description]) => (
            <div
              key={value}
              className={`p-8 border-r border-b border-light-outline-variant ${value === "2026" ? "bg-light-surface-container-low" : "bg-white"}`}
            >
              <div
                className={`font-mono text-mono-lg-mobile md:text-mono-lg tabular-nums mb-2 ${value === "2026" ? "text-crimson" : "text-light-primary"}`}
              >
                {value}
              </div>
              <h3 className="text-title-md mb-1">{title}</h3>
              <p className="text-body-sm text-light-on-surface-variant">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Heritage() {
  return (
    <section id="heritage" className="bg-light-surface-container-low section">
      <div className="wrap reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="eyebrow mb-2">03 // Middle Eastern Foundation</p>
              <h2 className="display text-balance">
                Rooted in Qatar.
                <br />
                Driven by Experience.
              </h2>
            </div>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Orient Tech W.L.L. grew from Doha into a trusted automotive supplier and service operator across
              Qatar and Bahrain—combining international product sourcing with physical service infrastructure
              for commercial fleets, workshops, and everyday drivers.
            </p>

            <div className="border-t border-light-outline-variant pt-6">
              <h3 className="text-title-md mb-4">Established Qatar Service Stations</h3>
              <Branches compact />
            </div>

            <div className="action-pair flex flex-wrap items-center gap-4 pt-2">
              <a href="#journey" className="button primary">
                <span>Discover Our Corporate History</span>
              </a>
              <a
                href={company.qatarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button gap-1 bg-white border border-light-outline-variant hover:bg-light-surface-container"
              >
                <span>Explore Orient Tech Qatar</span>
                <Icon name="arrow_outward" className="text-title-md" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="sm:col-span-2 panel overflow-hidden">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src="/images/image_2.png"
                  alt="Orient Tech automotive tire and battery service station bay in Doha, Qatar"
                  fill
                  sizes="(min-width: 1280px) 677px, (min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 py-3 flex flex-wrap items-center gap-2 justify-center md:justify-between border-t border-light-outline-variant">
                <span className="text-body-sm">
                  Automotive Service &amp; Wheel Alignment Infrastructure — Doha, Qatar
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">ESTABLISHED</span>
              </figcaption>
            </figure>
            <figure className="panel overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/image_3.png"
                  alt="Mobile garage fleet service vehicle supporting commercial customers"
                  fill
                  sizes="(min-width: 1280px) 326px, (min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-light-outline-variant">
                <span className="text-body-sm">Mobile Garage &amp; Fleet Support</span>
              </figcaption>
            </figure>
            <figure className="panel overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/image_4.png"
                  alt="Industrial racking and warehousing storage systems"
                  fill
                  sizes="(min-width: 1280px) 326px, (min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-light-outline-variant">
                <span className="text-body-sm">Industrial Racking &amp; Storage Systems</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
