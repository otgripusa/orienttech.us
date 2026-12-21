"use client";

import { useState } from "react";
import { company } from "../company";
import { Icon } from "../components/material-symbol";

const marketData = {
  atlanta: {
    id: "atlanta",
    label: "United States — Atlanta, GA",
    status: "Expansion in Progress",
    title: "United States — Atlanta, Georgia",
    coords: "33.7490° N, 84.3880° W",
    overview:
      "Atlanta is home to our US team. We’re building relationships with Georgia tire dealers, fleet operators and logistics providers as we plan regional warehousing and the OTGRIP wholesale portal.",
    activities: [
      "• Regional warehousing & inventory management (Planned)",
      "• Automotive wholesale & dealer distribution",
      "• OTGRIP digital commerce & B2B portal development",
    ],
    contact: `${company.email} • ${company.phoneDisplay}`,
    link: "https://otgrip.com/",
    linkLabel: "Explore OTGRIP.com",
  },

  qatar: {
    id: "qatar",
    label: "Qatar — Established",
    status: "Established Operations",
    title: "Qatar — Doha Industrial & Service Network",
    coords: "25.2854° N, 51.5310° E",
    overview:
      "Orient Tech W.L.L. operates four automotive service stations in Doha (Salwa, Duhail, Al Rayyan, Al Waab), Mobile Garage units, wholesale tire & battery supply, and industrial racking systems.",
    activities: [
      "• 4 physical service stations & Mobile Garage fleet",
      "• Wholesale & retail supply of tires, batteries & lubricants",
      "• Industrial racking, shelving & storage systems",
    ],
    contact: "info@orienttech.com.qa • +974 4451 2900",
    link: "https://orienttech.com.qa/",
    linkLabel: "Visit Orient Tech Qatar",
  },

  bahrain: {
    id: "bahrain",
    label: "Bahrain — Regional",
    status: "Regional Operations",
    title: "Bahrain — Middle Eastern Commercial Presence",
    coords: "26.0667° N, 50.5577° E",
    overview:
      "Regional Middle Eastern commercial operations extending Orient Tech’s automotive trading, wholesale distribution, and storage solutions across the Gulf.",
    activities: [
      "• Regional wholesale automotive supply",
      "• Commercial fleet & workshop support",
      "• Cross-border Gulf sourcing coordination",
    ],
    contact: "info@orienttech.com.qa • +974 3129 4190",
    link: "https://orienttech.com.qa/",
    linkLabel: "Explore Regional Operations",
  },
};

export function Markets() {
  const [market, setMarket] = useState(marketData.atlanta);

  return (
    <section id="global-presence" className="bg-light-surface-container-low section">
      <div className="wrap reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <p className="eyebrow mb-2">05 // International Footprint</p>
              <h2 className="display text-balance">
                International Experience.
                <br />
                Local Commitment.
              </h2>
            </div>

            <div className="bg-deep-navy border border-deep-navy rounded-sm p-6">
              <svg
                viewBox="0 0 800 380"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive map showing connection between Doha, Qatar and Atlanta, Georgia, USA"
              >
                <g fill="#123B63" stroke="#1E354D" strokeWidth="1">
                  <path d="M90,70 L235,55 L275,115 L245,165 L185,185 L145,215 L125,180 L95,140 Z" />
                  <path d="M195,215 L260,225 L285,280 L245,350 L215,340 L195,270 Z" />
                  <path d="M370,65 L465,55 L495,105 L445,135 L385,130 L365,100 Z" />
                  <path d="M375,145 L465,145 L505,195 L485,295 L435,325 L400,260 L365,205 Z" />
                  <path d="M475,130 L555,125 L675,75 L735,135 L695,215 L615,235 L545,195 L490,175 Z" />
                  <path d="M645,265 L730,265 L745,325 L670,335 Z" />
                </g>

                <g stroke="#1E354D" strokeWidth="0.6" opacity="0.7">
                  <line x1="0" y1="190" x2="800" y2="190" />
                  <line x1="400" y1="0" x2="400" y2="380" />
                  <line x1="0" y1="95" x2="800" y2="95" />
                  <line x1="0" y1="285" x2="800" y2="285" />
                </g>

                <path
                  d="M 512 162 Q 360 72 212 142"
                  fill="none"
                  stroke="#D71920"
                  strokeWidth="2"
                  className="corridor-arc"
                />

                <g className="cursor-pointer" onClick={() => setMarket(marketData.qatar)}>
                  <circle cx="512" cy="162" r="8" fill="#A6C9F9" opacity="0.3" />
                  <circle cx="512" cy="162" r="4.5" fill="#FFFFFF" />
                  <text x="524" y="160" fill="#FFFFFF" className="font-mono" fontSize="11" fontWeight="600">
                    DOHA, QATAR
                  </text>
                </g>

                <g className="cursor-pointer" onClick={() => setMarket(marketData.bahrain)}>
                  <circle cx="502" cy="155" r="4" fill="#A6C9F9" />
                  <text x="502" y="143" fill="#AAB4BF" className="font-mono" fontSize="10">
                    BAHRAIN
                  </text>
                </g>

                <g className="cursor-pointer" onClick={() => setMarket(marketData.atlanta)}>
                  <circle cx="212" cy="142" r="10" fill="#D71920" opacity="0.35" />
                  <circle cx="212" cy="142" r="5" fill="#D71920" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="115" y="132" fill="#FFFFFF" className="font-mono" fontSize="11" fontWeight="600">
                    ATLANTA, USA
                  </text>
                </g>
              </svg>

              <div className="grid grid-cols-1 md:flex md:flex-wrap gap-2 mt-4 pt-4 border-t border-dark-outline-variant">
                {Object.values(marketData).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={market.id === item.id}
                    onClick={() => setMarket(item)}
                    className="px-3 py-3 md:py-1.5 rounded-xs font-mono text-mono-sm bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high aria-pressed:bg-crimson aria-pressed:text-white"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div aria-live="polite" className="lg:col-span-5 panel p-5 sm:p-8">
            <div key={market.id} className="enter flex flex-col gap-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-2 border-b border-light-outline-variant pb-4">
                <div>
                  <span className="inline-flex items-center px-2.5 py-1 bg-light-tertiary-container text-light-on-tertiary-container rounded-xs text-label-sm uppercase">
                    {market.status}
                  </span>
                  <h3 className="font-headline text-headline-md mt-2">{market.title}</h3>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">{market.coords}</span>
              </div>
              <p className="text-body-md text-light-on-surface-variant">{market.overview}</p>
              <div className="border-t border-light-outline-variant pt-4">
                <h4 className="text-label-md uppercase tracking-wider mb-2">Business Activities</h4>
                <ul className="flex flex-col gap-1 text-left text-body-sm text-light-on-surface-variant">
                  {market.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-1">
                <h4 className="text-label-md uppercase tracking-wider">Regional Contact</h4>
                <div className="font-mono text-mono-sm text-light-on-surface-variant">{market.contact}</div>
                <a
                  href={market.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center md:justify-start gap-1 text-label-lg text-light-primary mt-1 hover:text-deep-navy"
                >
                  {market.linkLabel}
                  <Icon name="arrow_outward" className="text-title-md" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
