import Image from "next/image";
import { ArrowIcon } from "./icons";
import { TransitionLink } from "./transitions";

export function CreativeHero() {
  return (
    <>
      <section className="studio-landscape" aria-labelledby="studio-title">
        <div className="landscape-art" aria-hidden="true">
          <Image src="/images/meadow.webp" fill unoptimized preload alt="" />
        </div>
        <div className="landscape-heading">
          <h1 id="studio-title" aria-label="NST — Non Standard Team">
            NST<sup aria-hidden="true">™</sup>
          </h1>
          <div className="landscape-intro">
            <TransitionLink href="/contact" className="availability">
              <span aria-hidden="true" />
              Available for projects
            </TransitionLink>
            <p>
              We’re an independent creative studio building brands, websites and
              digital products.
            </p>
          </div>
        </div>
        <div className="landscape-links">
          <a className="discover" href="#about">
            <span>
              <ArrowIcon direction="down" />
            </span>
            Scroll to explore
          </a>
          <TransitionLink
            className="spotlight"
            href="/work/vaultx"
            aria-label="View featured project VaultX"
          >
            <div className="spotlight-cover">
              <Image
                src="/work/vaultx.webp"
                alt="VaultX mobile wallet"
                fill
                sizes="(max-width: 650px) 120px, 230px"
                loading="eager"
              />
            </div>
            <div className="spotlight-caption">
              <div>
                <span>Featured work</span>
                <strong>VaultX</strong>
              </div>
              <ArrowIcon />
            </div>
          </TransitionLink>
        </div>
      </section>
      <a className="offer-ribbon" href="#holiday">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M4 12V21H20V12M2 8H22V12H2ZM12 8V21M12 8C12-1 3 2 6 6Q7 8 12 8C12-1 21 2 18 6Q17 8 12 8Z" />
        </svg>
        <strong>Holiday sale</strong>
        <span>
          Landing page<span> with a contact form &amp; map</span> from{" "}
          <b>$200</b>
        </span>
        <ArrowIcon direction="down" />
      </a>
    </>
  );
}
