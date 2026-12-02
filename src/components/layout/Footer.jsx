import { ArrowUp } from "lucide-react";
import { PROFILE } from "../../data/profile";
import "./Footer.css";

/**
 * Minimalist closing bar without duplicate social icon clusters.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__container">
        <p className="footer__copy">
          &copy; {currentYear} {PROFILE.name}
        </p>

        <a href="#home" className="footer__top glass-surface--subtle">
          <span>Back to top</span>
          <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
