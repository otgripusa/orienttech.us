"use client";

import { useRef } from "react";
import { Icon } from "../components/material-symbol";

const milestones = [
  {
    label: "QATAR",
    title: "Establishing Roots in Qatar",
    copy: "Founded in Doha with a focus on dependable automotive tire and battery supply.",
  },
  {
    label: "DISTRIBUTION",
    title: "Expanding Automotive Distribution",
    copy: "Built wholesale supply channels serving independent workshops, dealers, and commercial fleets.",
  },
  {
    label: "4 STATIONS",
    title: "Developing Retail & Service Operations",
    copy: "Opened four physical service stations across Salwa, Duhail, Al Rayyan, and Al Waab plus Mobile Garage units.",
  },
  {
    label: "INFRASTRUCTURE",
    title: "Diversifying into Industrial Storage",
    copy: "Expanded into heavy-duty industrial racking, shelving, and warehouse storage systems.",
  },
  {
    label: "REGIONAL",
    title: "Growing Regional Business Relationships",
    copy: "Extended commercial operations into Bahrain and strengthened global manufacturer sourcing.",
  },
  {
    label: "2026 • ATLANTA",
    title: "Entering the United States",
    copy: "Incorporated Orient Tech USA, Inc. with Atlanta, Georgia as the initial US operational base.",
  },
  {
    label: "DIGITAL",
    title: "Building the OTGRIP Ecosystem",
    copy: "Developing OTGRIP Automotive for direct US e-commerce alongside B2B wholesale procurement.",
  },
  {
    label: "PLANNED",
    title: "Future Nationwide American Expansion",
    copy: "Scaling from Atlanta and the Southeast into nationwide digital commerce and multi-vendor marketplace operations.",
  },
];

export function Timeline() {
  const track = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const first = track.current?.children[0];
    const second = track.current?.children[1];
    if (!first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    track.current?.scrollBy({ left: direction * step });
  }

  return (
    <section id="journey" className="bg-light-surface section">
      <div className="wrap reveal">
        <div className="flex flex-wrap items-end justify-center md:justify-between gap-6 mb-8">
          <div>
            <p className="eyebrow mb-2">04 // Corporate Evolution</p>
            <h2 className="display">Built Over Years. Moving Forward.</h2>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              className="icon-button"
              aria-label="Previous milestones"
              onClick={() => scroll(-1)}
            >
              <Icon name="arrow_back" />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Next milestones"
              onClick={() => scroll(1)}
            >
              <Icon name="arrow_forward" />
            </button>
          </div>
        </div>

        <div
          ref={track}
          id="timeline-track"
          className="grid grid-cols-1 md:flex md:overflow-x-auto md:snap-x md:snap-mandatory gap-6 pb-4"
        >
          {milestones.map(({ label, title, copy }, index) => {
            const current = label === "2026 • ATLANTA";
            const planned = index > 5;
            return (
              <article
                key={label}
                className={`panel md:w-[300px] md:shrink-0 snap-start p-6 flex flex-col justify-between gap-4 ${current ? "bg-deep-navy text-white border-deep-navy" : planned ? "bg-white" : "bg-light-surface-container-low"}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4 font-mono text-mono-sm">
                    <span className={current ? "text-dark-tertiary" : "text-light-primary"}>
                      0{index + 1}
                    </span>
                    <span
                      className={current ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}
                    >
                      {label}
                    </span>
                  </div>
                  <h3 className="text-title-lg mb-1">{title}</h3>
                  <p
                    className={`text-body-sm ${current ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"}`}
                  >
                    {copy}
                  </p>
                </div>
                <div
                  className={`h-1 w-12 max-md:self-center ${current ? "bg-crimson" : planned ? "bg-light-outline-variant" : "bg-light-primary"}`}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
