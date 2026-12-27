"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowIcon } from "./icons";
import { directions, DisciplineMark, WireGlobe } from "./studio-marks";

export function CreativeHero() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const current = directions[index];

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let intersects = true;
    const sync = () => setVisible(intersects && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      sync();
    });
    observer.observe(section);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  function select(next: number) {
    setIndex(next);
    setPaused(true);
    window.dispatchEvent(
      new CustomEvent("nst-specialty-select", {
        detail: directions[next].slug,
      }),
    );
  }

  return (
    <section
      ref={root}
      className="kinetic-hero"
      aria-label="Non Standard Team disciplines"
      aria-roledescription="carousel"
      data-paused={paused || !visible}
      style={{ "--hero-tint": current.color } as CSSProperties}
    >
      <div className="kinetic-images" aria-hidden="true">
        {directions.map(({ image }, i) => (
          <div
            className={`kinetic-frame frame-${image}`}
            data-current={i === index}
            key={image}
          >
            <Image
              src={`/images/${image}.webp`}
              alt=""
              fill
              unoptimized
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
            />
          </div>
        ))}
      </div>
      <div className="kinetic-layout wrap">
        <div className="kinetic-copy">
          <div className="kinetic-kicker">
            <WireGlobe />
            Independent creative studio
          </div>
          <h1 aria-label={`Non standard ${current.phrase}`}>
            Non standard.
            <span className="kinetic-word-window" aria-hidden="true">
              <span className="kinetic-word" key={current.slug}>
                {current.phrase}
              </span>
            </span>
          </h1>
          <p>
            We build brands, websites and digital products that feel
            unmistakably yours.
          </p>
          <a className="editorial-button kinetic-cta" href="#selected-work">
            Explore work <ArrowIcon direction="down" />
          </a>
        </div>
        <div className="kinetic-base">
          <div
            className="kinetic-directions"
            role="group"
            aria-label="Choose a discipline"
          >
            {directions.map(({ name, slug }, i) => (
              <button
                key={slug}
                onClick={() => select(i)}
                aria-pressed={index === i}
                aria-label={name}
              >
                <DisciplineMark slug={slug} />
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div className="kinetic-controls">
            <span className="scene-count" aria-hidden="true">
              0{index + 1}
              <span className="scene-meter">
                <span
                  key={index}
                  onAnimationEnd={() =>
                    setIndex((i) => (i + 1) % directions.length)
                  }
                />
              </span>
              <span>0{directions.length}</span>
            </span>
            <button
              className="scene-pause"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d={
                    paused
                      ? "M4 2L14 8L4 14Z"
                      : "M4 3h2.5v10H4zM9.5 3H12v10H9.5z"
                  }
                />
              </svg>
            </button>
            <button
              onClick={() => select((index + 1) % directions.length)}
              aria-label="Next scene"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
