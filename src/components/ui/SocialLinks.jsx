import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "../../data/profile";
import { cn } from "../../utils/cn";
import "./SocialLinks.css";

const DEFAULT_PLATFORMS = ["github", "linkedin", "instagram", "email"];

/**
 * Reusable row of circular frosted-glass social icon buttons with hover tooltips.
 */
export function SocialLinks({
  platforms = DEFAULT_PLATFORMS,
  size = "md",
  className,
}) {
  const emailAddress =
    typeof PROFILE.email === "string" ? PROFILE.email.trim() : "";
  const { github, linkedin, instagram } = PROFILE.socials;

  const catalog = {
    github: {
      id: "github",
      label: github.label,
      tooltip: github.label,
      href: github.href,
      external: true,
      Icon: Github,
    },
    linkedin: {
      id: "linkedin",
      label: linkedin.label,
      tooltip: linkedin.label,
      href: linkedin.href,
      external: true,
      Icon: Linkedin,
    },
    instagram: {
      id: "instagram",
      label: instagram.label,
      tooltip: instagram.label,
      href: instagram.href,
      external: true,
      Icon: Instagram,
    },
    email: {
      id: "email",
      label: "Email",
      tooltip: emailAddress ? `Email (${emailAddress})` : "Send Email",
      href: emailAddress ? `mailto:${emailAddress}` : "mailto:",
      external: false,
      Icon: Mail,
    },
  };

  const items = platforms.map((key) => catalog[key]).filter(Boolean);
  if (items.length === 0) return null;

  return (
    <ul
      className={cn("social-links", `social-links--${size}`, className)}
      aria-label="Social links"
    >
      {items.map(({ id, label, tooltip, href, external, Icon }) => (
        <li key={id} className="social-links__item">
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={cn("social-icon-btn", `social-icon-btn--${id}`)}
            aria-label={label}
            data-tooltip={tooltip}
          >
            <Icon
              size={size === "sm" ? 16 : 18}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
