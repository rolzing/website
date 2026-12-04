import React, { useEffect, useLayoutEffect, useState, useRef } from "react";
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

const SocialIcons = () => (
  <div className="apple-social-icons" role="group" aria-label="Social profiles">
    <a
      className="apple-social-icon"
      aria-label="LinkedIn (opens in a new tab)"
      data-tooltip="LinkedIn"
      href="https://www.linkedin.com/in/riclopezh/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.45 20.45h-3.55v-5.56c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.66H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43v6.31ZM5.36 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.58V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
        />
      </svg>
    </a>
    <a
      className="apple-social-icon"
      aria-label="Send email to ric.lohern@gmail.com"
      data-tooltip="Email"
      href="mailto:ric.lohern@gmail.com"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    </a>
    <a
      className="apple-social-icon"
      aria-label="Instagram (opens in a new tab)"
      data-tooltip="Instagram"
      href="https://www.instagram.com/riclopezh/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      </svg>
    </a>
    <span
      className="apple-social-icon"
      role="img"
      aria-label="X"
      data-tooltip="X"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.47L5.5 22H2.36l7.25-8.29L1.8 2h6.4l4.43 6.94L18.9 2Zm-1.1 18h1.73L7.27 3.88H5.4L17.8 20Z"
        />
      </svg>
    </span>
  </div>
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
  const linksRef = useRef({});
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");
  const [activeIndicator, setActiveIndicator] = useState({ left: 0, width: 0 });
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

  useLayoutEffect(() => {
    const syncActiveIndicator = () => {
      const activeLink = linksRef.current[activeSection];
      if (!activeLink) return;

      setActiveIndicator({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
      });
    };

    syncActiveIndicator();
    window.addEventListener("resize", syncActiveIndicator);
    return () => window.removeEventListener("resize", syncActiveIndicator);
  }, [activeSection, sections]);

  return (
    <div
      ref={navbarRef}
      className={`apple-navbar${isScrolled ? " is-scrolled" : ""}`}
    >
      <div className="apple-navbar__inner">
        <a
          href={`#${sections[0]?.id || "resume"}`}
          className="apple-navbar__brand"
          aria-label={`${brandName} — scroll to top`}
        >
          <span className="apple-navbar__brand-dot" aria-hidden="true" />
          <span className="apple-navbar__brand-text">{brandName}</span>
        </a>

        <nav
          className="apple-navbar__segments"
          aria-label="Primary sections"
        >
          <span
            className="apple-navbar__active-indicator"
            aria-hidden="true"
            style={{
              width: `${activeIndicator.width}px`,
              transform: `translateX(${activeIndicator.left}px)`,
            }}
          />
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                ref={(element) => {
                  linksRef.current[section.id] = element;
                }}
                href={`#${section.id}`}
                className={`apple-navbar__link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        <div className="apple-navbar__actions">
          <SocialIcons />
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
