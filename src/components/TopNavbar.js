import React, { useEffect, useState, useCallback, useRef } from "react";
import "../scss/TopNavbar.scss";

const DEFAULT_SECTIONS = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "certifications", label: "Certifications" },
];

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4.5" />
    <line x1="12" y1="2" x2="12" y2="4.5" />
    <line x1="12" y1="19.5" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="6.7" y2="6.7" />
    <line x1="17.3" y1="17.3" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="4.5" y2="12" />
    <line x1="19.5" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="6.7" y2="17.3" />
    <line x1="17.3" y1="6.7" x2="19.07" y2="4.93" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
);

/**
 * Sticky Apple-style translucent navigation bar with scroll-spy and theme switch.
 */
const TopNavbar = ({
  brandName = "Richard LH",
  sections = DEFAULT_SECTIONS,
  theme = "dark",
  onToggleTheme,
}) => {
  const navbarRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");
  const isDark = theme === "dark";

  useEffect(() => {
    let rafId = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(scrollY > 12);

      if (sections.length === 0) return;

      const navHeight = navbarRef.current ? navbarRef.current.offsetHeight : 60;
      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const probeOffset = navHeight + 48;
      let currentId = sections[0].id;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeOffset) {
          currentId = section.id;
        }
      }

      setActiveSection(currentId);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [sections]);

  const scrollToTarget = useCallback((event, targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    const navHeight = navbarRef.current ? navbarRef.current.offsetHeight : 60;
    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - navHeight
    );

    window.scrollTo({ top: targetTop, behavior: "smooth" });
    setActiveSection(targetId);
  }, []);

  return (
    <div
      ref={navbarRef}
      className={`apple-navbar${isScrolled ? " is-scrolled" : ""}`}
    >
      <div className="apple-navbar__inner">
        <a
          href={`#${sections[0]?.id || "resume"}`}
          className="apple-navbar__brand"
          onClick={(e) => scrollToTarget(e, sections[0]?.id || "resume")}
          aria-label={`${brandName} — scroll to top`}
        >
          <span className="apple-navbar__brand-dot" aria-hidden="true" />
          <span className="apple-navbar__brand-text">{brandName}</span>
        </a>

        <nav className="apple-navbar__segments" aria-label="Primary sections">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`apple-navbar__link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => scrollToTarget(e, section.id)}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        <div className="apple-navbar__actions">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light mode" : "Dark mode"}
            className={`apple-theme-switch${isDark ? " is-dark" : ""}`}
            onClick={onToggleTheme}
          >
            <span className="apple-theme-switch__thumb">
              {isDark ? <MoonIcon /> : <SunIcon />}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;
