import { useReveal } from "../../hooks/useReveal";
import { cn } from "../../utils/cn";
import "./Reveal.css";

/**
 * Lightweight wrapper for natural, once-per-scroll entrance transitions.
 */
export function Reveal({ children, delay = 0, className }) {
  const { ref, isVisible } = useReveal();

  return (
    <div
      ref={ref}
      className={cn("reveal", isVisible && "reveal--visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
