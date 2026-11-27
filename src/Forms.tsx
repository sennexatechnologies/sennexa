import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, ClipboardList, LockKeyhole, Mail, MessageCircle } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { business, emailLink, whatsappLink } from "./business";
import { services } from "./content";
import { readAssumptions, scenarioText } from "./revenue";

const phonePattern = String.raw`\+?[0-9][0-9 \(\)\-.]{5,23}`;
const clean = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .trim()
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "");

function Field({
  name,
  label,
  kind = "text",
  optional = false,
  autoComplete,
  length = 120,
}: {
  name: string;
  label: string;
  kind?: string;
  optional?: boolean;
  autoComplete?: string;
  length?: number;
}) {
  return (
    <label>
      {label}
      {optional && <small> Optional</small>}
      {kind === "textarea" ? (
        <textarea name={name} required={!optional} rows={4} maxLength={length} />
      ) : (
        <input
          name={name}
          type={kind}
          required={!optional}
          autoComplete={autoComplete}
          maxLength={length}
          pattern={kind === "tel" ? phonePattern : undefined}
          title={kind === "tel" ? "Enter a phone number with at least 7 digits." : undefined}
        />
      )}
    </label>
  );
}

export function BriefForm({ kind }: { kind: "project" | "referral" }) {
  const referral = kind === "referral";
  const heading = referral ? "Introduce a potential client." : "Tell us what you’re building.";
  const [params] = useSearchParams();
  const selectedService =
    services.find((service) => service.id === params.get("service"))?.title ?? "";
  const scenario = referral ? null : readAssumptions(params);
  const [draft, setDraft] = useState("");
  const review = useRef<HTMLHeadingElement>(null);
  const liveDraft = useRef(false);
  const subject = referral ? "Growth Partner referral" : "New project brief";
  const whatsapp = whatsappLink(draft);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const value = (key: string) => clean(values.get(key));
    for (const field of Array.from(form.elements)) {
      if (
        !(
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement ||
          field instanceof HTMLSelectElement
        )
      )
        continue;
      if (field.required && !value(field.name)) {
        field.setCustomValidity("Please complete this field.");
        field.reportValidity();
        return;
      }
      if (
        field instanceof HTMLInputElement &&
        field.type === "tel" &&
        value(field.name).replace(/\D/g, "").length < 7
      ) {
        field.setCustomValidity("Please enter at least 7 digits.");
        field.reportValidity();
        return;
      }
      if (field.name === "client-contact") {
        const contact = value(field.name);
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
        const validPhone =
          /^[+\d][\d(). -]+$/.test(contact) && contact.replace(/\D/g, "").length >= 7;
        if (!validEmail && !validPhone) {
          field.setCustomValidity(
            "Enter an email address or a phone number with at least 7 digits.",
          );
          field.reportValidity();
          return;
        }
      }
    }
    const lines = [
      referral ? "SENNEXA GROWTH PARTNER REFERRAL" : "SENNEXA PROJECT BRIEF",
      "",
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone")}`,
    ];
    if (referral) {
      lines.push(
        "",
        `Potential client: ${value("client")}`,
        `Business: ${value("organisation")}`,
        `Client contact: ${value("client-contact")}`,
        `Service required: ${value("service")}`,
      );
    } else {
      lines.push(
        `Business or organisation: ${value("organisation")}`,
        `Service required: ${value("service")}`,
      );
      if (value("budget")) lines.push(`Approximate budget: ${value("budget")}`);
    }
    if (value("notes"))
      lines.push("", referral ? "Introduction notes:" : "Project description:", value("notes"));
    if (scenario) lines.push("", scenarioText(scenario));
    liveDraft.current = true;
    setDraft(lines.join("\n"));
    requestAnimationFrame(() => review.current?.focus());
  }
  return (
    <div className="form-frame" id={referral ? "referral" : "project-brief"}>
      <div className="form-title">
        <ClipboardList size={25} aria-hidden />
        <h2>{heading}</h2>
        <p>
          {referral
            ? "Get the potential client’s permission before sharing their details."
            : "Share a few details. We’ll turn them into a brief you can review before opening your preferred messaging app."}
        </p>
      </div>
      {scenario && (
        <details className="attached">
          <summary>Revenue calculator scenario attached</summary>
          <p>{scenarioText(scenario)}</p>
        </details>
      )}
      <form
        onSubmit={submit}
        onInput={(event) => {
          const field = event.target;
          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement ||
            field instanceof HTMLSelectElement
          )
            field.setCustomValidity("");
          if (liveDraft.current) {
            liveDraft.current = false;
            setDraft("");
          }
        }}
      >
        <div className="form-grid">
          <Field name="name" label="Full name" autoComplete="name" />
          {!referral && (
            <Field
              name="organisation"
              label="Business or organisation"
              autoComplete="organization"
            />
          )}
          <Field name="email" label="Email address" kind="email" autoComplete="email" />
          <Field name="phone" label="Phone number" kind="tel" autoComplete="tel" />
          {referral && (
            <>
              <Field name="client" label="Potential client’s name" />
              <Field name="organisation" label="Potential client’s business" />
              <Field name="client-contact" label="Potential client’s phone or email" />
            </>
          )}
          <label>
            Service required
            <select name="service" defaultValue={selectedService} required>
              <option value="" disabled>
                Select a service
              </option>
              {services.map(({ title }) => (
                <option key={title}>{title}</option>
              ))}
              <option>Not sure yet</option>
            </select>
          </label>
          {!referral && <Field name="budget" label="Approximate budget (KSh)" optional />}
          <div className="form-wide">
            <Field
              name="notes"
              label={referral ? "Additional introduction notes" : "Project description"}
              kind="textarea"
              length={1000}
              optional={referral}
            />
          </div>
        </div>
        <p className="privacy-note">
          <LockKeyhole size={17} aria-hidden />
          <span>
            This site does not save or send the information you enter. You choose whether to share
            your message through your email or WhatsApp app.{" "}
            <Link to="/privacy">Privacy details</Link>.
          </span>
        </p>
        <button type="submit" className="action action-primary">
          Review {referral ? "referral" : "project brief"}
          <ArrowRight size={17} aria-hidden />
        </button>
      </form>
      {draft && (
        <section className="draft" aria-labelledby={`${kind}-review`}>
          <h3 id={`${kind}-review`} ref={review} tabIndex={-1}>
            Review your message
          </h3>
          <pre>{draft}</pre>
          <p>These actions open a draft. Send it from your chosen app to contact Sennexa.</p>
          <div className="action-row">
            <a className="action action-primary" href={emailLink(subject, draft)}>
              <Mail size={17} aria-hidden /> Open email draft
            </a>
            {whatsapp ? (
              <a
                className="action action-secondary"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden /> Open WhatsApp draft
              </a>
            ) : (
              <span className="field-note">WhatsApp is not available. Please use email.</span>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export function ContactDetails() {
  const whatsapp = whatsappLink("Hello Sennexa, I’d like to talk about a project.");
  return (
    <aside className="contact-details">
      <span className="mono accent">DIRECT CONTACT</span>
      <h2>Prefer to reach out directly?</h2>
      <a href={`mailto:${business.email}`}>
        <Mail size={17} aria-hidden />
        {business.email}
      </a>
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={17} aria-hidden />
          Open WhatsApp
        </a>
      )}
      <p>{business.location}</p>
    </aside>
  );
}
