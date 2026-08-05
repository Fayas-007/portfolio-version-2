import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type HeaderProps = {
  activeSection: string;
  isAboutPage: boolean;
};

const homeLinks = [
  { href: "/", label: "INDEX", id: "hero" },
  { href: "/#projects", label: "PROJECTS", id: "projects" },
  { href: "/#about-stack", label: "STACK", id: "about-stack" },
  { href: "/#about-story", label: "ABOUT", id: "about-story" },
  { href: "/#systems", label: "PROCESS", id: "systems" }
];

const aboutLinks = [
  { href: "/", label: "INDEX", id: "hero" },
  { href: "/about", label: "ABOUT", id: "about-intro" },
  { href: "/about#about-education", label: "EDUCATION", id: "about-education" },
  { href: "/about#about-stack", label: "STACK", id: "about-stack" }
];

export function Header({ activeSection, isAboutPage }: HeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const links = isAboutPage ? aboutLinks : homeLinks;
  const visibleHeader = isVisible || isMenuOpen;

  useEffect(() => {
    const updateHeaderVisibility = () => {
      const currentScrollY = window.scrollY;
      const isScrollingUp = currentScrollY < lastScrollY.current;

      setIsVisible(currentScrollY < 24 || isScrollingUp);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", updateHeaderVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateHeaderVisibility);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target;

      if (target instanceof Node && !headerRef.current?.contains(target)) {
        setIsMenuOpen(false);
      }
    };

    const closeOnDesktop = () => {
      if (window.matchMedia("(min-width: 901px)").matches) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    window.addEventListener("orientationchange", closeOnDesktop);

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
      window.removeEventListener("orientationchange", closeOnDesktop);
    };
  }, [isMenuOpen]);

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: visibleHeader ? 1 : 0, y: visibleHeader ? 0 : -88 }}
      transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
      data-menu-open={isMenuOpen}
      ref={headerRef}
    >
      <div className="site-header-inner">
        <a className="brand" href="/" data-cursor="OPEN">
          <span>FAYAS</span>
          <i aria-hidden="true">TM</i>
        </a>
        <nav className="desktop-navigation" aria-label="Primary navigation">
          {links.map((link) => {
            return (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                data-active={activeSection === link.id}
                data-cursor="OPEN"
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="header-actions">
          <a
            className="availability"
            href="#contact"
            aria-label="Contact"
            data-cursor="OPEN"
            onClick={() => setIsMenuOpen(false)}
          >
            <span />
            Contact
          </a>
        </div>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          data-open={isMenuOpen}
          data-cursor="MENU"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div
        className="mobile-navigation-panel"
        id="mobile-navigation"
        data-open={isMenuOpen}
        aria-hidden={!isMenuOpen}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) {
            setIsMenuOpen(false);
          }
        }}
      >
        <div className="mobile-navigation-shell">
          <nav className="mobile-navigation" aria-label="Mobile navigation">
            {links.map((link) => (
              <a
                key={`mobile-${link.label}-${link.href}`}
                href={link.href}
                data-active={activeSection === link.id}
                data-cursor="OPEN"
                onClick={() => setIsMenuOpen(false)}
              >
                <strong>{link.label}</strong>
              </a>
            ))}
          </nav>

          <div className="mobile-menu-footer" aria-label="Contact links">
            <a href="mailto:fayasshibly007@gmail.com" data-cursor="OPEN" onClick={() => setIsMenuOpen(false)}>
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/mohamed-fayas-23bba7334/"
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              onClick={() => setIsMenuOpen(false)}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Fayas-007"
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              onClick={() => setIsMenuOpen(false)}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
