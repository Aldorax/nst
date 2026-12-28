import Image from "next/image";
import { projects } from "./content";
import { TransitionLink } from "./transitions";
import { Sculpture } from "./sculpture";
import { CreativeHero } from "./creative-hero";
import { SpecialtyExplorer } from "./specialty-explorer";
import { QuickEnquiry } from "./quick-enquiry";
import { ArrowIcon } from "./icons";
import { PortfolioScene } from "./portfolio";
import { StudioIllustration } from "./studio-illustration";

export function HolidayOffer() {
  return (
    <section
      className="holiday-offer"
      id="holiday"
      aria-labelledby="holiday-title"
    >
      <div className="holiday-grid wrap">
        <div>
          <span className="editorial-label">Holiday sale</span>
          <h2 id="holiday-title">
            One page.
            <br />
            All the essentials.
          </h2>
          <TransitionLink
            className="editorial-button is-dark"
            href="/contact?offer=holiday"
          >
            Get the offer <ArrowIcon />
          </TransitionLink>
        </div>
        <StudioIllustration />
        <div className="holiday-price">
          <span>Starting at</span>
          <strong>
            $200<small>USD</small>
          </strong>
          <ul>
            <li>Single responsive landing page</li>
            <li>Contact form</li>
            <li>Map integration</li>
          </ul>
          <span className="holiday-terms">
            We agree on scope and price before we start.
          </span>
        </div>
      </div>
    </section>
  );
}

function StudioStory() {
  return (
    <section className="studio-story wrap" id="about">
      <div className="story-index">
        <span className="editorial-label">About the studio</span>
        <TransitionLink href="/studio" className="editorial-text-link">
          Meet the team <ArrowIcon />
        </TransitionLink>
      </div>
      <h2>
        Non Standard Team is a four-person studio for design, development,
        motion and writing.{" "}
        <span>
          You work directly with the people shaping your brand and building your
          product.
        </span>
      </h2>
    </section>
  );
}

function SelectedWork() {
  const selected = ["web3-wallet", "kandela", "pay4me", "auvra"].map((slug) =>
    projects.find((p) => p.slug === slug)!,
  );
  return (
    <section className="editorial-selected wrap" id="selected-work">
      <div className="editorial-section-heading">
        <h2>Selected work</h2>
        <TransitionLink href="/work" className="editorial-text-link">
          All {projects.length} projects <ArrowIcon />
        </TransitionLink>
      </div>
      <div className="editorial-project-grid">
        {selected.map((p) => (
          <TransitionLink
            key={p.slug}
            className="editorial-project"
            href={`/work/${p.slug}`}
            aria-label={`Explore ${p.title}`}
          >
            <div className={`editorial-project-art art-${p.slug}`}>
              <PortfolioScene project={p.slug} />
            </div>
            <div className="editorial-project-caption">
              <h3>{p.title}</h3>
              <span>{p.label}</span>
              <ArrowIcon />
            </div>
          </TransitionLink>
        ))}
      </div>
    </section>
  );
}

function MotionLab() {
  return (
    <section className="editorial-lab">
      <div className="lab-grid wrap">
        <div>
          <span className="editorial-label">Studio experiments</span>
          <h2>
            Play with
            <br />
            form.
          </h2>
          <p>
            Turn liquid chrome into a field of characters. Move your pointer
            across the sculpture or try another shape.
          </p>
          <TransitionLink
            href="/services/motion"
            className="editorial-text-link"
          >
            Motion &amp; video <ArrowIcon />
          </TransitionLink>
        </div>
        <Sculpture />
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="editorial-approach wrap">
      <div className="approach-copy">
        <span className="editorial-label">Our process</span>
        <h2>Inside the studio</h2>
        <p>
          We start with a conversation about your audience. Then we sketch,
          write and build working prototypes so you can try out the ideas before
          we commit to a direction.
        </p>
        <TransitionLink href="/process" className="editorial-text-link">
          How we work <ArrowIcon />
        </TransitionLink>
      </div>
      <div className="proof-image">
        <Image
          src="/images/proofs.webp"
          alt="A table of photographic prints and typography studies"
          fill
          sizes="(max-width:650px) 90vw, 50vw"
        />
        <svg
          className="proof-pencil"
          viewBox="0 0 420 320"
          fill="none"
          aria-hidden="true"
        >
          <path
            pathLength="1"
            d="M286 51C135 27 13 122 26 199S174 295 285 244S447 94 333 57C242 27 141 85 98 130"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
}

export function EditorialHome() {
  return (
    <>
      <CreativeHero />
      <StudioStory />
      <SelectedWork />
      <MotionLab />
      <SpecialtyExplorer />
      <HolidayOffer />
      <Approach />
      <section className="editorial-contact wrap" id="contact">
        <div>
          <span className="editorial-label">Get in touch</span>
          <h2>
            Let’s make
            <br />
            something.
          </h2>
          <a
            href="mailto:legadax@outlook.com"
            className="editorial-contact-email"
          >
            legadax@outlook.com
          </a>
          <span className="contact-location">
            Online studio / Working worldwide
          </span>
        </div>
        <QuickEnquiry />
      </section>
    </>
  );
}
