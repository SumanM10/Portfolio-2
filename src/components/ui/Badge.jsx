import { cn } from "../../utils/cn";
import "./Badge.css";

/**
 * Compact translucent pill for technology tags and status labels.
 */
export function Badge({ children, className, ...props }) {
  return (
    <span className={cn("badge glass-surface--subtle", className)} {...props}>
      {children}
    </span>
  );
}
