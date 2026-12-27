import { Suspense } from "react";
import { PageHero } from "../shared";
import { ContactEnquiry, QuickEnquiry } from "../quick-enquiry";
import { pageMetadata } from "../meta";

export const metadata = pageMetadata(
  "Contact",
  "Start a project with NST. Holiday landing pages with contact form and map from $200, plus branding, development, UI/UX, motion, and writing.",
  "/contact",
);

function PaperFlight() {
  return (
    <svg
      className="paper-flight"
      viewBox="0 0 480 216"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        pathLength="1"
        className="flight-path"
        d="M1 167C83 231 237 205 218 111C205 44 110 89 156 144C212 211 303 127 366 76"
      />
      <g strokeLinejoin="round">
        <path
          d="M338 43 472 8 408 130 389 84Z"
          fill="var(--lime)"
          stroke="#1e2714"
        />
        <path
          d="M389 84 455 23 376 71 380 109 393 95"
          fill="#8781ff"
          stroke="#1e2714"
        />
        <path d="M380 109 389 84 393 95Z" fill="#1e2714" stroke="#1e2714" />
      </g>
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main id="main" className="inner-page editorial-contact-page">
      <PageHero
        label="Contact NST"
        title="Let’s work together."
        text="Tell us what you’re making, who it’s for and when you’d like to launch."
      />
      <section className="editorial-contact wrap">
        <div>
          <span className="editorial-label">Email the team</span>
          <a
            href="mailto:legadax@outlook.com"
            className="editorial-contact-email"
          >
            legadax@outlook.com
          </a>
          <span className="contact-location">
            Online studio / Working worldwide
          </span>
          <PaperFlight />
        </div>
        <Suspense fallback={<QuickEnquiry />}>
          <ContactEnquiry />
        </Suspense>
      </section>
    </main>
  );
}
