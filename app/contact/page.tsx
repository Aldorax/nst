import { PageHero } from "../shared";
import { QuickEnquiry } from "../quick-enquiry";
import { pageMetadata } from "../meta";
export const metadata = pageMetadata("Contact", "Start a project with NST. Holiday landing pages with contact form and map from $200, plus branding, development, UI/UX, motion, and writing.", "/contact");
export default function ContactPage() {
 return <main id="main" className="inner-page editorial-contact-page"><PageHero label="LET’S MAKE SOMETHING WORTH SEEING" title="Good things start with a conversation." text="Tell us what you have in mind. A holiday landing page or something bigger—we’ll work out the right scope together."/><section className="editorial-contact wrap"><div><span className="editorial-label">A DIRECT LINE TO THE TEAM</span><a href="mailto:legadax@outlook.com" className="editorial-contact-email">legadax@outlook.com</a><p>Four independent minds.<br/>One connected creative team.</p><span className="contact-location">ONLINE STUDIO / WORKING WORLDWIDE</span></div><QuickEnquiry/></section></main>;
}
