import Image from "next/image";
import { projects, services } from "./content";
import { TransitionLink } from "./transitions";
import { Sculpture } from "./sculpture";
import { StudioIllustration } from "./studio-illustration";
import { QuickEnquiry } from "./quick-enquiry";

export function HolidayOffer({ home = false }: { home?: boolean }) {
  return (
    <section className="holiday-offer" id="holiday" aria-labelledby="holiday-title">
      <div className="holiday-heading"><span className="editorial-label">THE HOLIDAY SALE</span><span>A SMALL START. A STRONG FIRST IMPRESSION.</span></div>
      <div className="holiday-grid">
        <div><h2 id="holiday-title">One page.<br />Big possibilities.</h2><p>A focused landing page for your business, launch, or next good idea.</p><TransitionLink className="editorial-button is-dark" href={home ? "#contact" : "/contact?offer=holiday"}>Ask about the holiday offer</TransitionLink></div>
        <div className="holiday-price"><span>STARTING AT</span><strong>$200<small>USD</small></strong><p>Single landing page</p><ul><li>Responsive desktop & mobile design</li><li>Contact form</li><li>Map integration</li></ul><span className="holiday-terms">Final scope and quote agreed before we begin.</span></div>
      </div>
    </section>
  );
}

export function EditorialHome() {
  const selected = ["vaultx", "pay4me", "kandela", "web3-wallet"].map(slug => projects.find(p => p.slug === slug)!);
  return <>
    <section className="editorial-hero wrap" aria-labelledby="nst-masthead">
      <h1 id="nst-masthead" aria-label="NST — Non Standard Team. Creative design and development."><svg viewBox="0 0 1200 300" aria-hidden="true"><text x="0" y="267" textLength="1200" lengthAdjust="spacingAndGlyphs">NST</text></svg></h1>
      <div className="hero-editorial-grid">
        <div className="hero-editorial-note"><p>INDEPENDENT MINDS.<br />NON STANDARD IDEAS.<br />DESIGN, CODE, MOTION & WORDS.</p><StudioIllustration/><a className="editorial-scroll" href="#selected-work" aria-label="Discover our work">↓</a></div>
        <TransitionLink href="/work/web3-wallet" className="hero-editorial-image"><span className="image-overline">PRODUCT / A DIFFERENT PERSPECTIVE</span><div><Image src="/work/wallet-dark.webp" alt="A sculptural orange wallet interface and mobile product design" fill sizes="(max-width: 700px) 100vw, 34vw" preload /></div><span className="image-caption">Web3 Wallet <span>Interface study</span></span></TransitionLink>
        <TransitionLink href="/work/vaultx" className="hero-editorial-image second-image"><span className="image-overline">DIGITAL / DETAIL IN EVERY DECISION</span><div><Image src="/work/vaultx.webp" alt="VaultX wallet design on architectural concrete displays" fill sizes="(max-width: 700px) 100vw, 34vw" preload /></div><span className="image-caption">VaultX <span>Product design</span></span></TransitionLink>
      </div>
    </section>
    <div className="editorial-marquee" aria-label="Holiday sale: landing pages from 200 dollars"><div aria-hidden="true">{Array.from({length:6},(_,i)=><span key={i}>HOLIDAY SALE — LANDING PAGES FROM $200 <i> / </i> LET’S MAKE SOMETHING WORTH SEEING <i> / </i></span>)}</div></div>
    <section className="editorial-intro wrap" id="about"><span className="editorial-label">FOUR MINDS. ONE NON STANDARD TEAM.</span><h2>We make brands feel <em>different.</em> Through thoughtful design, purposeful words, and digital experiences that work as beautifully as they look. <span>From the first impression to the finest detail.</span></h2><TransitionLink href="/studio" className="editorial-text-link">Meet the team</TransitionLink></section>
    <section className="editorial-selected wrap" id="selected-work"><div className="editorial-section-heading"><h2>SELECTED WORK</h2><div><span>PRODUCT DESIGN</span><span>WEBSITES</span><span>VISUAL THINKING</span></div></div><div className="editorial-project-grid">{selected.map(p=><article key={p.slug}><TransitionLink className="editorial-project-art" href={`/work/${p.slug}`} aria-label={`Explore ${p.title}`}><Image src={p.images[0].src} alt={p.images[0].caption} fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 25vw"/></TransitionLink><div className="editorial-project-caption"><h3>{p.title}</h3><span>{p.label}</span></div></article>)}</div><TransitionLink href="/work" className="editorial-text-link all-projects">Explore all {projects.length} projects</TransitionLink></section>
    <section className="editorial-lab"><div className="lab-heading"><span className="editorial-label">DESIGN WITHOUT DEFAULTS</span><span>HUMAN THINKING. CREATIVE TECHNOLOGY.</span></div><div className="lab-grid"><div><h2>A little curious.<br />A lot of <em>possibility.</em></h2><p>We’re designers, developers, and storytellers. A small, connected team bringing a fresh point of view to every brief.</p><TransitionLink href="/services" className="editorial-button is-outline">Discover what we do</TransitionLink></div><Sculpture/></div><div className="lab-facts"><div><strong>04</strong><span>Independent minds</span></div><div><strong>05</strong><span>Connected disciplines</span></div><div><strong>01</strong><span>Team from brief to launch</span></div></div></section>
    <section className="editorial-services wrap" id="services"><div className="editorial-section-heading"><h2>DIFFERENT SKILLS.<br />SHARED AMBITION.</h2><p>One discipline or the whole picture.<br />We shape the team around your brief.</p></div><div className="editorial-service-list">{services.map(s=><TransitionLink href={`/services/${s.slug}`} key={s.slug}><h3>{s.name}</h3><p>{s.short}</p><span>Explore</span></TransitionLink>)}</div></section>
    <HolidayOffer home/>
    <section className="editorial-approach wrap"><div className="editorial-section-heading"><h2>GOOD WORK.<br />NO GUESSWORK.</h2><p>Clear scope. Close collaboration.<br />Care in the things people notice—and the things they don’t.</p></div><div className="approach-grid"><article className="approach-statement"><span>THE WAY WE WORK</span><h3>Small team.<br />A direct line to<br />the people<br /><em>making it.</em></h3><TransitionLink href="/process" className="editorial-text-link">Our process</TransitionLink></article><article><span>THINK IT THROUGH</span><h3>A reason behind<br />every decision.</h3><p>We start with your audience, ambition, and what the work needs to do.</p></article><article className="approach-dark"><span>MAKE IT MATTER</span><h3>Distinctive on<br />the surface.<br /><em>Considered<br />underneath.</em></h3><p>Design, content, and engineering working together.</p></article></div></section>
    <section className="editorial-contact wrap" id="contact"><div><span className="editorial-label">YOUR NEXT GOOD IDEA STARTS HERE</span><h2>LET’S MAKE<br /><em>IT HAPPEN.</em></h2><p>Tell us a little about your project. We’ll find the right place to start.</p><a href="mailto:legadax@outlook.com" className="editorial-contact-email">legadax@outlook.com</a><span className="contact-location">ONLINE STUDIO / WORKING WORLDWIDE</span></div><QuickEnquiry/></section>
  </>;
}
