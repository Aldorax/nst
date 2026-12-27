"use client";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";

const holiday = "Holiday landing page — from $200";
export function ContactEnquiry() {
  const params = useSearchParams();
  const requestedStage = params.get("stage");
  const stage =
    requestedStage === "Startup" || requestedStage === "Funded company"
      ? requestedStage
      : "";
  const offer = params.get("offer") === "holiday";
  return (
    <QuickEnquiry key={offer ? "holiday" : stage} stage={stage} offer={offer} />
  );
}
export function QuickEnquiry({
  stage = "",
  offer = false,
}: {
  stage?: string;
  offer?: boolean;
}) {
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(
    null,
  );
  const [copied, setCopied] = useState(false);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const project = String(data.get("project"));
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) return;
    const text = `Name: ${name}\nEmail: ${email}\n${stage ? "Company stage: " + stage + "\n" : ""}Interested in: ${project}\n\n${message}`;
    setDraft({
      href: `mailto:legadax@outlook.com?subject=${encodeURIComponent(`NST project enquiry — ${project}`)}&body=${encodeURIComponent(text)}`,
      text,
    });
    setCopied(false);
  }
  return (
    <div className="quick-enquiry">
      <form
        onSubmit={prepare}
        onChange={() => {
          setDraft(null);
          setCopied(false);
        }}
      >
        <div className="quick-enquiry-fields">
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              placeholder="Alex Morgan"
              required
              maxLength={120}
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              required
              maxLength={254}
            />
          </label>
        </div>
        <label>
          What do you have in mind?
          <select name="project" defaultValue={offer ? holiday : ""} required>
            <option disabled value="">
              Choose a service
            </option>
            <option>{holiday}</option>
            <option>Website development</option>
            <option>Branding & identity</option>
            <option>UI / UX design</option>
            <option>Motion & video</option>
            <option>Copy & technical writing</option>
            <option>Several services</option>
            <option>Help me decide</option>
          </select>
        </label>
        {stage && <span className="small-code">Company stage · {stage}</span>}
        <label>
          A little about the project
          <textarea
            name="message"
            placeholder="What are you making, and what do you need help with?"
            required
            rows={4}
            maxLength={5000}
          />
        </label>
        <div className="enquiry-form-base">
          <p>
            We’ll prepare your message.
            <br />
            You send it through your email app.
          </p>
          <button className="editorial-button" type="submit">
            Prepare enquiry
          </button>
        </div>
      </form>
      {draft && (
        <div className="enquiry-ready" role="status">
          <svg
            width="42"
            height="42"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="22" />
            <path pathLength="1" d="m14 24 7 7 14-16" />
          </svg>
          <h3>Your draft is ready.</h3>
          <p>Review it in your email app and press send to reach the team.</p>
          <div>
            <a className="editorial-button is-dark" href={draft.href}>
              Open email draft
            </a>
            <button
              type="button"
              className="editorial-text-link"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft.text);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              {copied ? "Copied" : "Copy enquiry"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
