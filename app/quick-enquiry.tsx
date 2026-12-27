"use client";
import { useState, type FormEvent } from "react";
export function QuickEnquiry() {
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const project = String(data.get("project"));
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) return;
    const text = `Name: ${name}\nEmail: ${email}\nInterested in: ${project}\n\n${message}`;
    setDraft({href: `mailto:legadax@outlook.com?subject=${encodeURIComponent(`NST project enquiry — ${project}`)}&body=${encodeURIComponent(text)}`, text});
    setCopied(false);
  }
  return <div className="quick-enquiry">
    <form onSubmit={prepare} onChange={()=>{setDraft(null);setCopied(false);}}>
      <div className="quick-enquiry-fields"><label>Your name<input name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={120}/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254}/></label></div>
      <label>What do you have in mind?<select name="project" defaultValue="Holiday landing page — from $200"><option>Holiday landing page — from $200</option><option>Website development</option><option>Branding & identity</option><option>UI / UX design</option><option>Motion & video</option><option>Copy & technical writing</option><option>A connected project</option></select></label>
      <label>A little about the project<textarea name="message" placeholder="What are you making, and what do you need help with?" required rows={4} maxLength={5000}/></label>
      <div className="enquiry-form-base"><p>We’ll prepare your message.<br />You send it through your email app.</p><button className="editorial-button" type="submit">Prepare enquiry</button></div>
    </form>
    {draft && <div className="enquiry-ready" role="status"><h3>Your next chapter is ready to send.</h3><p>Open your email app to send your enquiry to NST. Your message has not been sent yet.</p><div><a className="editorial-button is-dark" href={draft.href}>Open email draft</a><button type="button" className="editorial-text-link" onClick={async()=>{try {await navigator.clipboard.writeText(draft.text);setCopied(true);}catch{setCopied(false);}}}>{copied ? "Copied" : "Copy enquiry"}</button></div></div>}
  </div>;
}
