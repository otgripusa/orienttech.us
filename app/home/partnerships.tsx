import Image from "next/image";
import Link from "next/link";
import { Icon } from "../components/material-symbol";
import { PartnerButton } from "../components/partnership";
import { pathways } from "../inquiries";
import { company } from "../company";

export function Partnerships() {
  return (
    <section id="partnerships" className="bg-light-surface-container-low section">
      <div className="wrap reveal">
        <div className="max-w-3xl mb-8">
          <p className="eyebrow mb-2">12 // Business Alliances</p>
          <h2 className="display mb-4">Let&#39;s Grow Together.</h2>
          <p className="text-body-lg text-light-on-surface-variant">
              Choose a partnership below or{" "}
              <Link href="/contact#contact-form" className="text-light-primary underline underline-offset-4">
                contact our Atlanta team
              </Link>{" "}
              about dealer registration, fleet procurement or wholesale distribution in the United States.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {pathways.map(([title, category]) => (
            <PartnerButton
              key={category}
              category={category}
              className="panel max-md:items-center md:text-left p-6 hover:border-light-primary flex flex-col justify-between gap-4"
            >
              <span className="text-title-md">{title}</span>
              <span className="inline-flex items-center gap-1 text-label-md text-light-primary">
                Inquire <Icon name="arrow_forward" className="text-body-md" />
              </span>
            </PartnerButton>
          ))}
          <div className="p-6 bg-light-primary text-white rounded-sm flex flex-col max-md:items-center justify-between gap-4">
            <div className="text-title-md">Direct Corporate Desk</div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-label-lg text-white underline underline-offset-4"
            >
              <span>Contact Our Business Team</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const news = [
  {
    tag: "US EXPANSION • 2026",
    title: "Orient Tech USA Establishes Atlanta Operational Base",
    copy: "Orient Tech USA, Inc. initiates its North American corporate presence in Atlanta, Georgia to build wholesale and digital commerce channels.",
    href: "#us-expansion",
    action: "Read Strategy Overview →",
  },
  {
    tag: "DIGITAL PLATFORM",
    title: "OTGRIP Automotive Prepares for US E-Commerce Launch",
    copy: "Our flagship American automotive e-commerce brand will connect US drivers and commercial buyers to tires, batteries, and lubricants.",
    href: "#platforms",
    action: "Explore Digital Ecosystem →",
  },
  {
    tag: "MIDDLE EAST HERITAGE",
    title: "Four Qatar Service Stations Supporting Fleets & Drivers",
    copy: "Salwa, Duhail, Al Rayyan, and Al Waab stations continue serving passenger and commercial vehicles across Doha alongside Mobile Garage units.",
    href: "#heritage",
    action: "View Qatar Operations →",
  },
];

export function Newsroom() {
  return (
    <section id="newsroom" className="bg-light-surface border-b border-light-outline-variant py-section-md">
      <div className="wrap reveal">
        <div className="flex flex-wrap items-end justify-center md:justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">13 // Corporate Newsroom</p>
            <h2 className="headline">Inside Orient Tech.</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map(({ tag, title, copy, href, action }, index) => (
            <article key={tag} className="panel p-6 flex flex-col justify-between gap-4">
              <div>
                <div
                  className={`font-mono text-mono-sm mb-1 ${index === 0 ? "text-crimson" : "text-light-primary"}`}
                >
                  {tag}
                </div>
                <h3 className="text-title-lg mb-2">{title}</h3>
                <p className="text-body-sm text-light-on-surface-variant">{copy}</p>
              </div>
              <a href={href} className="text-label-md text-light-primary hover:text-deep-navy">
                {action}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="relative bg-deep-navy text-dark-on-surface py-section-lg overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/image_7.png"
          alt="American commercial transportation corridor"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
      </div>
      <div className="relative wrap reveal text-center flex flex-col items-center gap-6">
        <h2 className="display text-white max-w-2xl text-balance">Be Part of Our Next Chapter.</h2>
        <p className="text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
          Join Orient Tech as we bring international automotive experience, new business opportunities, and
          digital innovation to the United States.
        </p>
        <div className="action-pair flex flex-wrap items-center justify-center gap-4">
          <PartnerButton className="button accent px-8 py-3.5">Partner With Us</PartnerButton>
          <a
            href={company.qatarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button outline-button gap-1 px-8 py-3.5"
          >
            <span>Explore Orient Tech Qatar</span>
            <Icon name="arrow_outward" className="text-title-md" />
          </a>
        </div>
      </div>
    </section>
  );
}
