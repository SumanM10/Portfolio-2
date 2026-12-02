import { cn } from "../../utils/cn";
import "./SectionHeader.css";

/**
 * Reusable section heading with consistent eyebrow, title, and optional lead copy.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  headingId,
}) {
  return (
    <header
      className={cn(
        "section-header",
        align === "center" && "section-header--center",
        className
      )}
    >
      {eyebrow && <p className="text-eyebrow section-header__eyebrow">{eyebrow}</p>}
      <h2 id={headingId} className="text-h1 section-header__title">
        {title}
      </h2>
      {subtitle && <p className="text-lead section-header__subtitle">{subtitle}</p>}
    </header>
  );
}
