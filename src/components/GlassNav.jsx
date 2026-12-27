import React, { useEffect, useState } from "react";
import "./GlassNav.css";

/* Flat top nav on plain black: text links only, no panel,
   no Resume button, no dots. Active link underlined. */
const LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function GlassNav() {
  const [active, setActive] = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    LINKS.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="flat-nav">
      <button
        className="flat-nav-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        id="primary-navigation"
        className={`flat-nav-links${menuOpen ? " is-open" : ""}`}
        aria-label="Primary"
      >
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={active === link.href ? "active" : undefined}
            aria-current={active === link.href ? "location" : undefined}
            onClick={() => {
              setActive(link.href);
              setMenuOpen(false);
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
