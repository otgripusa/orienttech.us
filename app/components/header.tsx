"use client";

import { CompanyLogo } from "./company-logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "./material-symbol";
import { PartnerButton } from "./partnership";

const links = [
  {
    label: "Who We Are",
    href: "/#heritage",
    menu: [
      ["Our Story", "heritage"],
      ["Vision & Mission", "why-orient-tech"],
      ["Leadership", "leadership"],
      ["Global Presence", "global-presence"],
    ],
  },
  {
    label: "Our Businesses",
    href: "/#verticals",
    menu: [
      ["Tires & Batteries", "tires"],
      ["Lubricants & Spare Parts", "lubricants"],
      ["Warehousing & Storage", "warehousing"],
      ["Automotive Services", "automotive-services"],
      ["Digital Commerce", "platforms"],
    ],
  },
  { label: "US Expansion", href: "/#us-expansion" },
  { label: "Our Platforms", href: "/#platforms" },
  { label: "Partnerships", href: "/#partnerships" },
  { label: "News & Insights", href: "/#newsroom" },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  const contact = usePathname() === "/contact";
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setMobile(false);
    setDropdown(null);
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-light-outline-variant bg-white"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          if (mobile) toggle.current?.focus();
          else event.currentTarget.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
          closeMenus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
    >
      <div className="wrap flex h-(--header-height) items-center justify-between gap-4">
        <Link href="/#top" className="flex items-center gap-2 shrink-0" onClick={closeMenus}>
          <CompanyLogo eager />
          <div className="flex flex-col">
            <span className="font-headline text-title-md tracking-tight leading-none">ORIENT TECH USA</span>
            <span className="font-mono text-label-sm text-light-on-surface-variant tracking-widest">
              INC. • ATLANTA, GA
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary corporate navigation"
          className={`hidden xl:flex items-center ${contact ? "gap-6 text-label-lg" : "gap-4 text-label-md whitespace-nowrap"}`}
        >
          {links.map(({ label, href, menu }) =>
            menu && !contact ? (
              <div
                key={label}
                className="relative"
                onMouseEnter={() => setDropdown(label)}
                onMouseLeave={() => setDropdown(null)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setDropdown(null);
                }}
              >
                <Link
                  href={href}
                  className="inline-flex items-center gap-0.5 py-2 hover:text-light-primary"
                  aria-expanded={dropdown === label}
                  onFocus={() => setDropdown(label)}
                  onClick={closeMenus}
                >
                  {label}
                  <Icon name="expand_more" className="text-body-sm" />
                </Link>
                {dropdown === label && (
                  <ul
                    className={`panel enter absolute left-0 top-full flex flex-col gap-1 p-4 shadow-sm ${href === "/#heritage" ? "w-64" : "w-72"}`}
                  >
                    {menu.map(([title, id]) => (
                      <li key={title}>
                        <Link
                          href={`/#${id}`}
                          onClick={closeMenus}
                          className="block p-2 text-body-sm hover:bg-light-surface-container-low rounded-xs"
                        >
                          {title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link
                key={label}
                href={contact && href === "/contact" ? "#contact-form" : href}
                aria-current={contact && href === "/contact" ? "page" : undefined}
                className="py-2 hover:text-light-primary aria-[current=page]:border-b-2 aria-[current=page]:text-light-primary"
              >
                {label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href="https://otgrip.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center gap-1 text-light-primary hover:text-deep-navy ${contact ? "text-label-lg" : "text-label-md"}`}
          >
            Visit OTGRIP <Icon name="arrow_outward" className={contact ? "text-title-md" : "text-body-md"} />
          </a>
          {contact ? (
            <a
              className="button primary hidden sm:inline-flex py-2.5"
              href="#contact-form"
              onClick={closeMenus}
            >
              Partner With Us
            </a>
          ) : (
            <PartnerButton className="button primary hidden sm:inline-flex px-4 py-2 text-label-md">
              Partner With Us
            </PartnerButton>
          )}
          <button
            ref={toggle}
            type="button"
            aria-label={mobile ? "Close navigation menu" : "Open navigation menu"}
            className="icon-button max-md:size-11 xl:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            onClick={() => setMobile(!mobile)}
          >
            <Icon name={mobile ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile corporate navigation"
        inert={!mobile}
        className="xl:hidden fixed inset-0 top-(--header-height) flex flex-col gap-4 bg-deep-navy text-dark-on-surface p-6 overflow-y-auto overscroll-contain max-md:text-center"
        onClick={closeMenus}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={contact && href === "/contact" ? "#contact-form" : href}
            className="py-3 border-b border-dark-outline-variant font-headline text-headline-sm"
          >
            {label}
          </Link>
        ))}
        <div className="pt-4 flex flex-col gap-4">
          {contact ? (
            <a href="#contact-form" className="button accent">
              Partner With Us
            </a>
          ) : (
            <PartnerButton className="button accent">Partner With Us</PartnerButton>
          )}
          <a
            href="https://otgrip.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="button outline-button border-dark-outline-variant"
          >
            Visit OTGRIP ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
