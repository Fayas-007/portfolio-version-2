import { FormEvent, useRef, useState } from "react";
import { useGSAPContext } from "../hooks/useGSAPContext";

const contactEmail = "fayasshibly007@gmail.com";
const web3FormsAccessKey = "fc9e30ca-5a32-48be-9254-007f90d209bd";
const web3FormsEndpoint = "https://api.web3forms.com/submit";

type SubmitState = "idle" | "sending" | "success" | "error";

const submitStatusCopy: Record<Exclude<SubmitState, "idle">, { title: string; message: string }> = {
  sending: {
    title: "Sending",
    message: "Preparing your note and sending it now."
  },
  success: {
    title: "Delivered",
    message: "Your message reached my inbox. I will reply soon."
  },
  error: {
    title: "Not sent",
    message: "The form could not send. Use the direct email fallback."
  }
};

const contactLinks = [
  {
    label: "Email",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
    mark: "@"
  },
  {
    label: "LinkedIn",
    value: "Mohamed Fayas",
    href: "https://www.linkedin.com/in/mohamed-fayas-23bba7334/",
    mark: "in"
  },
  {
    label: "GitHub",
    value: "Fayas-007",
    href: "https://github.com/Fayas-007",
    mark: "GH"
  }
];

type ContactProps = {
  sectionNumber?: string;
};

export function Contact({ sectionNumber = "04" }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const activeStatus = submitState === "idle" ? null : submitStatusCopy[submitState];
  const submitLabel =
    submitState === "sending" ? "Sending..." : submitState === "success" ? "Send Another" : submitState === "error" ? "Try Again" : "Send Message";

  useGSAPContext(sectionRef, ({ gsap, reducedMotion }) => {
    const revealTargets =
      ".contact-kicker, .contact-title, .contact-copy, .contact-profile, .contact-field, .contact-submit, .contact-status, .contact-social";

    if (reducedMotion) {
      gsap.set(revealTargets, { clearProps: "all", opacity: 1 });
      return;
    }

    gsap.fromTo(
      revealTargets,
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.055,
        duration: 0.78,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      }
    );
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (formData.get("botcheck")) {
      return;
    }

    formData.set("access_key", web3FormsAccessKey);
    formData.set("subject", `Portfolio enquiry from ${name || "website visitor"}`);
    formData.set("from_name", "Mohamed Fayas Portfolio");
    formData.set("replyto", email);

    setSubmitState("sending");
    setStatusMessage(submitStatusCopy.sending.message);

    try {
      const response = await fetch(web3FormsEndpoint, {
        method: "POST",
        body: formData
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Message could not be sent.");
      }

      setSubmitState("success");
      setStatusMessage(submitStatusCopy.success.message);
      form.reset();
    } catch {
      setSubmitState("error");
      setStatusMessage(submitStatusCopy.error.message);
    }
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <span className="section-scroll-anchor" data-scroll-anchor data-scroll-duration="2.15" aria-hidden="true" />
      <div className="contact-shell">
        <div className="contact-intro">
          <p className="contact-kicker">
            <span>{sectionNumber}</span> / CONTACT
          </p>
          <h2 className="contact-title">LET&apos;S TALK</h2>
          <p className="contact-copy">
            Hiring for a junior full-stack developer, React developer or
            dashboard-focused builder? Let&apos;s connect.
          </p>

          <div className="contact-profile">
            <span className="contact-avatar" aria-hidden="true">MF</span>
            <div>
              <strong>Mohamed Fayas</strong>
              <span>Full-stack developer / Power BI analyst</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input className="contact-botcheck" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />

          <label className="contact-field">
            <span>Your Name*</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>

          <label className="contact-field">
            <span>Your Email*</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>

          <label className="contact-field contact-field-message">
            <span>Your Message*</span>
            <textarea name="message" rows={4} required />
          </label>

          <div className="contact-actions">
            <button className="contact-submit" type="submit" data-cursor="OPEN" disabled={submitState === "sending"}>
              <span aria-hidden="true" />
              {submitLabel}
            </button>

            {activeStatus && statusMessage ? (
              <div
                className="contact-status"
                data-status={submitState}
                role={submitState === "error" ? "alert" : "status"}
                aria-live={submitState === "error" ? "assertive" : "polite"}
              >
                <span className="contact-status-icon" aria-hidden="true" />
                <span className="contact-status-copy">
                  <strong>{activeStatus.title}</strong>
                  <span>{statusMessage}</span>
                  {submitState === "error" ? (
                    <a href={`mailto:${contactEmail}`} data-cursor="OPEN">
                      Open email
                    </a>
                  ) : null}
                </span>
              </div>
            ) : null}
          </div>
        </form>
      </div>

      <div className="contact-socials" aria-label="Contact links">
        {contactLinks.map((link) => (
          <a
            className="contact-social"
            href={link.href}
            key={link.label}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            data-cursor="OPEN"
          >
            <span className="contact-social-mark" aria-hidden="true">{link.mark}</span>
            <strong>{link.value}</strong>
            <span>{link.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
