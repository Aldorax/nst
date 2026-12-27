import { BrandLogo } from "./brand";
import { TransitionLink } from "./transitions";
import { ContactButton } from "./ui";
import { ReplayIntro } from "./intro";
export function SiteFooter() {
  return (
    <footer className="editorial-footer">
      <div className="editorial-footer-top">
        <div>
          <TransitionLink href="/" className="wordmark" aria-label="NST home">
            <BrandLogo />
          </TransitionLink>
          <p>
            NON STANDARD TEAM.
            <br />
            DESIGNED WITH INTENT. BUILT WITH CARE.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          {["work", "services", "studio", "process", "pricing", "contact"].map(
            (item) => (
              <TransitionLink href={`/${item}`} key={item}>
                {item}
              </TransitionLink>
            ),
          )}
        </nav>
        <TransitionLink className="editorial-button is-outline" href="/contact">
          Start a conversation
        </TransitionLink>
      </div>
      <div className="editorial-footer-details">
        <a href="mailto:legadax@outlook.com">legadax@outlook.com</a>
        <span>ONLINE STUDIO / WORLDWIDE</span>
        <a href="#main">Back to top</a>
      </div>
      <div className="editorial-footer-word" aria-hidden="true">
        NON STANDARD.
      </div>
      <div className="editorial-footer-base">
        <span>© 2026 NST — Non Standard Team</span>
        <ReplayIntro />
      </div>
    </footer>
  );
}
export function PageHero({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  const split = title.lastIndexOf(" ") + 1;
  return (
    <header className="page-hero wrap">
      <span className="eyebrow">{label}</span>
      <h1>
        {title.slice(0, split)}
        <em>{title.slice(split)}</em>
      </h1>
      <p>{text}</p>
    </header>
  );
}
export function ClosingNote({
  title = "Your next chapter starts here.",
}: {
  title?: string;
}) {
  return (
    <section className="page-closing wrap">
      <h2>{title}</h2>
      <ContactButton className="pill-button">Tell us about it</ContactButton>
    </section>
  );
}
