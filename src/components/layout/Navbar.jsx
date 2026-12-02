import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../data/profile";
import { cn } from "../../utils/cn";
import "./Navbar.css";

/**
 * Floating Apple-inspired glassmorphism navigation bar with responsive drawer.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const onPointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    const onFocusIn = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 900) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <div ref={navRef} className="container navbar-container">
        <nav
          className={cn("navbar", scrolled && "navbar--scrolled")}
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            className="navbar__brand"
            onClick={() => handleLinkClick("home")}
          >
            <img
              src={`${import.meta.env.BASE_URL}profile.jpeg`}
              alt=""
              className="navbar__logo"
              decoding="async"
            />
            <span className="navbar__name">SM</span>
          </a>

          <ul className="navbar__links">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={cn(
                      "navbar__link",
                      isActive && "navbar__link--active"
                    )}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            ref={toggleBtnRef}
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </nav>

        {mobileOpen && (
          <div id="mobile-nav-menu" className="navbar__mobile glass-surface--elevated">
            <ul className="navbar__mobile-list">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={cn(
                        "navbar__mobile-link",
                        isActive && "navbar__mobile-link--active"
                      )}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => handleLinkClick(item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
