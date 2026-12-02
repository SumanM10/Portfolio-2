import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { CONTACT_CONTENT, CONTACT_FORM } from "../../data/contact";
import { PROFILE } from "../../data/profile";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import "./Contact.css";

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
};

/**
 * Contact section pairing open-canvas direct channels with one elevated glass form panel.
 */
export function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const emailAddress =
    typeof PROFILE.email === "string" ? PROFILE.email.trim() : "";
  const hasEmail = emailAddress.length > 0;
  const hasEndpoint =
    typeof CONTACT_FORM.endpoint === "string" &&
    CONTACT_FORM.endpoint.trim().length > 0;

  const { github, linkedin } = PROFILE.socials;

  const handleCopyEmail = async () => {
    if (!hasEmail || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    if (!hasEndpoint) {
      setStatus({
        type: "info",
        message:
          "No backend or form service is connected yet. Configure CONTACT_FORM.endpoint in src/data/contact.js to enable live submissions.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(CONTACT_FORM.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setFormData(INITIAL_FORM);
      setStatus({
        type: "success",
        message: "Your message has been sent.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Unable to send message right now. Please reach out directly via email or social links.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <SectionHeader
          eyebrow={CONTACT_CONTENT.eyebrow}
          title={CONTACT_CONTENT.title}
          subtitle={CONTACT_CONTENT.subtitle}
          headingId="contact-heading"
        />

        <div className="contact__layout">
          {/* Left: Clean Hairline-Divided Direct Channels on Canvas */}
          <div className="contact__channels">
            <div className="contact__channel">
              <span className="contact__channel-label">Email</span>
              {hasEmail ? (
                <div className="contact__email-row">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="contact__channel-link"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span className="contact__email-text">{emailAddress}</span>
                  </a>

                  <button
                    type="button"
                    className="contact__copy-btn"
                    onClick={handleCopyEmail}
                    aria-label={
                      copied ? "Email address copied" : "Copy email address"
                    }
                  >
                    {copied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              ) : (
                <p className="contact__pending">
                  <Mail size={16} aria-hidden="true" />
                  <span>
                    Email address not added yet — provide yours to link it here.
                  </span>
                </p>
              )}
            </div>

            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel contact__channel--link"
            >
              <span className="contact__channel-label">{github.label}</span>
              <span className="contact__channel-value">
                <span className="contact__channel-left">
                  <Github size={16} aria-hidden="true" />
                  <span>Code & repositories</span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="contact__arrow"
                  aria-hidden="true"
                />
              </span>
            </a>

            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel contact__channel--link"
            >
              <span className="contact__channel-label">{linkedin.label}</span>
              <span className="contact__channel-value">
                <span className="contact__channel-left">
                  <Linkedin size={16} aria-hidden="true" />
                  <span>Profile & updates</span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="contact__arrow"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>

          {/* Right: Single Elevated Glass Form Panel */}
          <Reveal>
            <GlassCard
              variant="elevated"
              padding="lg"
              className="contact__form-card"
            >
              <div className="contact__form-header">
                <h3 className="contact__form-title">
                  {CONTACT_CONTENT.formTitle}
                </h3>
                {!hasEndpoint && (
                  <p className="contact__form-note">
                    {CONTACT_CONTENT.formNote}
                  </p>
                )}
              </div>

              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__field">
                  <label htmlFor="contact-name" className="contact__label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="contact__input"
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="contact__input"
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message" className="contact__label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    className="contact__input contact__textarea"
                  />
                </div>

                <div className="contact__form-footer">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitting}
                    iconRight={<Send size={15} />}
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </Button>
                </div>

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`contact__status contact__status--${status.type}`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={16} aria-hidden="true" />
                    ) : (
                      <AlertCircle size={16} aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
