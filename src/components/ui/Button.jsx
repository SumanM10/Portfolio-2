import { cn } from "../../utils/cn";
import "./Button.css";

/**
 * Reusable action button / anchor supporting primary, glass, and ghost styles.
 */
export function Button({
  children,
  variant = "glass",
  size = "md",
  type = "button",
  href,
  external = false,
  className,
  iconLeft,
  iconRight,
  ...props
}) {
  const classes = cn("btn", `btn--${variant}`, `btn--${size}`, className);

  const content = (
    <>
      {iconLeft && (
        <span className="btn__icon" aria-hidden="true">
          {iconLeft}
        </span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span className="btn__icon" aria-hidden="true">
          {iconRight}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
