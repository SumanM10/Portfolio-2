import { ArrowUp, Github, Instagram, Linkedin } from "lucide-react";
import { PROFILE } from "../../data/profile";
import "./Footer.css";

/**
 * Minimalist closing bar with functional social links and back-to-top anchor.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const { github, linkedin, instagram } = PROFILE.socials;

  return (
    <footer className="footer">
      <div className="container footer__container">
        <p className="footer__copy">
          &copy; {currentYear} {PROFILE.name}
        </p>

        <div className="footer__actions">
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <Github size={16} aria-hidden="true" />
            <span>{github.label}</span>
          </a>

          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <Linkedin size={16} aria-hidden="true" />
            <span>{linkedin.label}</span>
          </a>

          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <Instagram size={16} aria-hidden="true" />
            <span>{instagram.label}</span>
          </a>

          <a href="#home" className="footer__top glass-surface--subtle">
            <span>Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
