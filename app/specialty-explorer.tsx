"use client";

import {
  useEffect,
  useState,
  type KeyboardEvent,
  type CSSProperties,
} from "react";
import { services } from "./content";
import { TransitionLink } from "./transitions";
import { ArrowIcon } from "./icons";
import { directions, DisciplineImage, DisciplineMark } from "./studio-marks";

const disciplines = directions.map(({ slug }) =>
  services.find((item) => item.slug === slug)!,
);

export function SpecialtyExplorer() {
  const [active, setActive] = useState(0);
  const service = disciplines[active];

  useEffect(() => {
    const choose = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail;
      const index = disciplines.findIndex((item) => item.slug === slug);
      if (index !== -1) setActive(index);
    };
    window.addEventListener("nst-specialty-select", choose);
    return () => window.removeEventListener("nst-specialty-select", choose);
  }, []);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (index + 1) % disciplines.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index - 1 + disciplines.length) % disciplines.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = disciplines.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`specialty-tab-${next}`)?.focus();
  }

  return (
    <section
      className="specialty-explorer wrap"
      id="specialties"
      aria-labelledby="specialties-title"
      style={{ "--specialty-color": service.color } as CSSProperties}
    >
      <div className="editorial-section-heading">
        <h2 id="specialties-title">
          What we <em>do.</em>
        </h2>
        <TransitionLink className="editorial-text-link" href="/services">
          All services <ArrowIcon />
        </TransitionLink>
      </div>
      <div className="specialty-layout">
        <div className="specialty-content">
          <div
            className="specialty-tabs"
            role="tablist"
            aria-label="Our disciplines"
            aria-orientation="vertical"
          >
            {disciplines.map((item, i) => (
              <button
                key={item.slug}
                role="tab"
                id={`specialty-tab-${i}`}
                aria-selected={active === i}
                aria-controls="specialty-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(event) => navigate(event, i)}
              >
                <DisciplineMark slug={item.slug} />
                {item.name}
                <ArrowIcon direction="right" />
              </button>
            ))}
          </div>
          <div
            id="specialty-panel"
            role="tabpanel"
            aria-labelledby={`specialty-tab-${active}`}
            className="specialty-panel"
          >
            <div key={service.slug} className="specialty-panel-copy">
              <p>{service.intro}</p>
              <TransitionLink
                href={`/services/${service.slug}`}
                className="editorial-text-link"
              >
                Explore {service.name.toLowerCase()} <ArrowIcon />
              </TransitionLink>
            </div>
          </div>
        </div>
        <div className="specialty-visual" aria-hidden="true">
          <div key={service.slug} className="specialty-visual-inner">
            <DisciplineImage slug={service.slug} />
          </div>
        </div>
      </div>
    </section>
  );
}
