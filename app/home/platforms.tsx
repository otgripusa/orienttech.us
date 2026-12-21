"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { PartnerButton } from "../components/partnership";
import { Icon } from "../components/material-symbol";

const panels = [
  {
    id: "b2b",
    heading: "B2B Wholesale Portal",
    status: "In Development",
    copy: "A dedicated procurement platform engineered for automotive dealers, independent tire shops, workshops, fleet operators, retail businesses, and regional distributors.",
    action: "Register Business Interest",
    category: "Wholesale Purchasing",
    label: "Planned Platform Capabilities",
    items: [
      "Business account management",
      "Tiered wholesale pricing",
      "Bulk purchasing & repeat ordering",
      "Inventory visibility & quotations",
    ],
  },
  {
    id: "b2c",
    heading: "B2C E-Commerce (Within OTGRIP)",
    status: "Coming Soon",
    copy: "The direct-to-driver consumer shopping experience built inside OTGRIP—making tire, battery, and lubricant selection transparent and straightforward.",
    action: "Discover Consumer Commerce",
    label: "Planned Consumer Capabilities",
    items: [
      "Vehicle-based product discovery",
      "Shop by tire size & compatibility",
      "Side-by-side product comparisons",
      "Installation partner integration",
    ],
  },
  {
    id: "marketplace",
    heading: "Multi-Vendor Automotive Marketplace",
    status: "Planned",
    copy: "A future multi-vendor automotive marketplace connecting manufacturers, brands, authorized sellers, and US customers on a unified infrastructure.",
    action: "Become a Marketplace Partner",
    category: "Marketplace Seller Registration",
    label: "Planned Marketplace Architecture",
    items: [
      "Authorized seller onboarding",
      "Dedicated brand storefronts",
      "Centralized order & inventory sync",
      "Seller analytics & distribution support",
    ],
  },
];
const tabs = [
  ["otgrip", "01. OTGRIP Automotive"],
  ["b2b", "02. B2B Wholesale Portal"],
  ["b2c", "03. B2C E-Commerce"],
  ["marketplace", "04. Automotive Marketplace"],
];

export function Platforms() {
  const [active, setActive] = useState("otgrip");

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = (index + tabs.length - 1) % tabs.length;
        break;
      case "ArrowRight":
        next = (index + 1) % tabs.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(tabs[next][0]);
    document.getElementById(`tab-${tabs[next][0]}`)?.focus();
  }

  return (
    <section id="platforms" className="bg-light-surface section">
      <div className="wrap reveal">
        <div className="max-w-3xl mb-8">
          <p className="eyebrow mb-2">08 // Integrated Commerce Architecture</p>
          <h2 className="display text-balance mb-4">Building the Future of Automotive Commerce.</h2>
          <p className="text-body-lg text-light-on-surface-variant text-pretty">
            Connecting manufacturers, distributors, businesses, and consumers through one integrated
            automotive commerce ecosystem—anchored by OTGRIP Automotive under Orient Tech USA, Inc.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Digital Commerce Platforms"
          className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:gap-6 border-b border-light-outline-variant mb-8"
        >
          {tabs.map(([id, label], index) => (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls={`panel-${id}`}
              tabIndex={active === id ? 0 : -1}
              onClick={() => setActive(id)}
              onKeyDown={(event) => navigateTabs(event, index)}
              className="pb-3 text-balance border-b-2 border-transparent text-light-on-surface-variant hover:text-light-on-surface text-label-lg aria-selected:border-light-primary aria-selected:text-light-primary"
            >
              {label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="panel-otgrip"
          aria-labelledby="tab-otgrip"
          tabIndex={0}
          hidden={active !== "otgrip"}
          className="enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span
                role="status"
                className="inline-flex items-center px-2.5 py-1 bg-light-tertiary-container text-light-on-tertiary-container rounded-xs text-label-sm uppercase"
              >
                <span>Coming Soon</span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">FLAGSHIP US BRAND</span>
            </div>
            <h3 className="font-headline text-headline-lg">OTGRIP Automotive</h3>
            <p className="font-mono text-mono-sm text-crimson tracking-wider uppercase">
              &#34;GRIP THE ROAD, TRUST THE DRIVE.&#34;
            </p>
            <p className="text-body-md text-light-on-surface-variant">
              The flagship American automotive e-commerce brand of Orient Tech USA, bringing tires, batteries,
              lubricants, and automotive products directly to US drivers and commercial buyers.
            </p>
            <div className="pt-2">
              <a
                href="https://otgrip.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="button primary"
              >
                <span>Explore OTGRIP</span>
                <Icon name="arrow_outward" className="text-title-md" />
              </a>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7 bg-deep-navy border border-deep-navy rounded-sm p-4 md:p-6">
            <div className="flex flex-wrap gap-2 items-center justify-center md:justify-between border-b border-dark-outline-variant pb-2 mb-4">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                OTGRIP.COM // INTERFACE PREVIEW
              </span>
              <span className="font-mono text-mono-sm text-dark-tertiary">ORIENT TECH USA SUBSIDIARY</span>
            </div>
            <div className="w-full md:aspect-video rounded-xs overflow-hidden relative">
              <Image
                src="/images/image_8.png"
                alt="OTGRIP Automotive performance tire studio preview"
                fill
                sizes="(min-width: 1280px) 627px, (min-width: 1024px) 52vw, 100vw"
                className="object-cover opacity-80"
              />
              <div className="relative min-h-56 md:min-h-0 md:absolute md:inset-0 bg-linear-to-t from-deep-navy via-deep-navy/50 md:via-transparent to-transparent flex items-end justify-center md:justify-start p-3 sm:p-6">
                <div className="text-balance">
                  <div className="font-headline text-headline-md text-white">
                    GRIP THE ROAD, TRUST THE DRIVE.
                  </div>
                  <div className="text-body-sm text-dark-on-surface-variant">
                    Tires • Automotive Batteries • Lubricants • Direct US Fulfillment
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {panels.map((panel) => (
          <div
            key={panel.id}
            role="tabpanel"
            id={`panel-${panel.id}`}
            aria-labelledby={`tab-${panel.id}`}
            tabIndex={0}
            hidden={active !== panel.id}
            className="enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span
                className={`inline-flex w-fit max-md:self-center px-2.5 py-1 rounded-xs text-label-sm uppercase ${
                  panel.id === "b2b"
                    ? "bg-light-primary-container text-light-on-primary-container"
                    : panel.id === "b2c"
                      ? "bg-light-tertiary-container text-light-on-tertiary-container"
                      : "bg-light-surface-container border border-light-outline-variant"
                }`}
              >
                {panel.status}
              </span>
              <h3 className="font-headline text-headline-lg">{panel.heading}</h3>
              <p className="text-body-md text-light-on-surface-variant">{panel.copy}</p>
              <div className="pt-2">
                {panel.category ? (
                  <PartnerButton category={panel.category} className="button primary">
                    {panel.action}
                  </PartnerButton>
                ) : (
                  <a
                    href="https://otgrip.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button primary"
                  >
                    {panel.action} <Icon name="arrow_outward" className="text-title-md" />
                  </a>
                )}
              </div>
            </div>
            <div className="lg:col-span-6 panel bg-light-surface-container-low p-8">
              <h4 className="text-label-md uppercase tracking-wider mb-4">{panel.label}</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-sm text-light-on-surface-variant">
                {panel.items.map((item) => (
                  <li key={item} className="panel rounded-xs p-4">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
