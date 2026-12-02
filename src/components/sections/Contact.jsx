import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { CONTACT_CONTENT } from "../../data/contact";
import { PROFILE } from "../../data/profile";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SocialLinks } from "../ui/SocialLinks";
import "./Contact.css";

/**
 * Centered minimalist Contact section featuring direct email and social links.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const emailAddress =
    typeof PROFILE.email === "string" ? PROFILE.email.trim() : "";
  const hasEmail = emailAddress.length > 0;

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

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-heading"
    >
      <div className="container contact__container">
        <SectionHeader
          eyebrow={CONTACT_CONTENT.eyebrow}
          title={CONTACT_CONTENT.title}
          subtitle={CONTACT_CONTENT.subtitle}
          align="center"
          headingId="contact-heading"
        />

        <Reveal className="contact__reveal">
          <GlassCard variant="elevated" padding="lg" className="contact__card">
            <div className="contact__channel">
              <span className="contact__channel-label">Direct Email</span>
              {hasEmail ? (
                <div className="contact__email-row glass-surface--subtle">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="contact__channel-link"
                  >
                    <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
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
                      <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              ) : (
                <p className="contact__pending">
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    Email address not added yet — share yours to display a
                    direct link here.
                  </span>
                </p>
              )}
            </div>

            <div className="contact__channel">
              <span className="contact__channel-label">Social Profiles</span>
              <p className="contact__social-note">
                Reach out on GitHub, LinkedIn, Instagram, or via email.
              </p>
              <div className="contact__social-bar">
                <SocialLinks />
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
