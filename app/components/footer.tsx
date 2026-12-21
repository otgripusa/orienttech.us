import Link from "next/link";
import { company } from "../company";
import { CompanyLogo } from "./company-logo";
import { Icon } from "./material-symbol";

const columns = [
  {
    title: "Corporate",
    links: [
      ["About Us", "/#heritage"],
      ["Corporate History", "/#journey"],
      ["Leadership", "/#leadership"],
      ["Newsroom", "/#newsroom"],
      ["Contact Our Atlanta Team", "/contact"],
    ],
  },
  {
    title: "Businesses & Platforms",
    links: [
      ["Tires, Batteries & Lubricants", "/#tires"],
      ["Warehousing & Storage", "/#warehousing"],
      ["US Expansion Strategy", "/#us-expansion"],
      ["Strategic Partnerships", "/#partnerships"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-graphite text-dark-on-surface-variant text-body-sm border-t border-dark-outline-variant pt-section-md pb-8 [&_a:hover]:text-white">
      <div className="wrap max-md:text-center max-md:text-balance max-md:[&_a]:justify-center">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 pb-section-sm border-b border-dark-outline-variant">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-3 font-headline text-title-md text-white uppercase">
              <CompanyLogo />
              {company.legalName}
            </Link>
            <p>
              {company.city}, {company.state}, United States
              <br />
              An international automotive trading, distribution, and digital commerce group expanding from
              Qatar into North America.
            </p>
            <address className="not-italic font-mono text-mono-sm">
              <a href={`mailto:${company.email}`}>{company.email}</a> •{" "}
              <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
            </address>
          </div>
          {columns.map(({ title, links }, i) => (
            <div key={title} className={`flex flex-col gap-2 ${i === 0 ? "lg:col-span-2" : "lg:col-span-3"}`}>
              <h2 className="text-label-md text-white uppercase tracking-wider">{title}</h2>
              {links.map(([label, href]) => (
                <Link key={label} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
          <div className="lg:col-span-3 flex flex-col gap-2">
            <h2 className="text-label-md text-white uppercase tracking-wider">
              Explore Our International Businesses
            </h2>
            <a
              href="https://orienttech.com.qa/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-dark-primary"
            >
              Orient Tech Qatar <Icon name="arrow_outward" className="text-body-md" />
            </a>
            <a
              href="https://otgrip.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-dark-primary"
            >
              OTGRIP Automotive <Icon name="arrow_outward" className="text-body-md" />
            </a>
            <div className="pt-2">
              Middle East HQ: Salwa Road, Doha, Qatar
              <br />
              <a href="mailto:info@orienttech.com.qa">info@orienttech.com.qa</a> •{" "}
              <a href="tel:+97444512900">+974 4451 2900</a>
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-wrap items-center justify-center md:justify-between gap-4">
          <div>© 2026 ORIENT TECH USA, INC. All rights reserved.</div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 md:flex md:flex-wrap">
            {["Privacy Policy", "Terms of Use", "Cookie Policy", "Accessibility"].map((label) => (
              <Link key={label} href="/contact#contact-form">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
