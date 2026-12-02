import { cn } from "../../utils/cn";
import "./GlassCard.css";

/**
 * Reusable layered glass surface container aligned with the design tokens.
 */
export function GlassCard({
  as: Component = "div",
  variant = "default",
  interactive = false,
  padding = "md",
  className,
  children,
  ...props
}) {
  const variantClass =
    variant === "elevated"
      ? "glass-surface--elevated"
      : variant === "subtle"
        ? "glass-surface--subtle"
        : "glass-surface";

  return (
    <Component
      className={cn(
        variantClass,
        interactive && "glass-surface--interactive",
        `glass-card--pad-${padding}`,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
