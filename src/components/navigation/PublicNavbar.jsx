import { useState, useEffect, useCallback } from "react";
import gitmLogo from "../../assets/gitm_logo.webp";

export default function PublicNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  const navButtonStyle = `
    inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium
    bg-navy-light text-navy transition-all duration-200
    hover:bg-navy-lighter focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-lighter
  `;

  const navButtonPrimaryStyle = `
    inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium
    bg-navy-lighter text-white transition-all duration-200
    hover:bg-navy-light hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-lighter
  `;

  return (
    <header className="w-full bg-navy sticky top-0 z-50 border-b border-navy-lighter">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
        {/* College Logo and Name */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0 min-w-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white flex-shrink-0">
            <img
              src={gitmLogo}
              alt="GITM Logo"
              className="h-9 w-9 object-contain"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-[11px] sm:text-sm md:text-base font-semibold tracking-tight text-navy truncate">
              Guest House Management System
            </h1>

            <p className="text-[9px] sm:text-[10px] md:text-xs font-medium text-navy-muted truncate">
              GHARDA INSTITUTE OF TECHNOLOGY &amp; MANAGEMENT, LAVEL
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            className={navButtonStyle}
            onClick={closeMobileMenu}
          >
            <svg
              className="h-4 w-4 flex-shrink-0 text-navy-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            Administration Portal
          </button>

          <button
            type="button"
            className={navButtonPrimaryStyle}
            onClick={closeMobileMenu}
          >
            <svg
              className="h-4 w-4 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
            System Administration
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-navy-muted hover:text-navy hover:bg-navy-light transition-colors"
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-250 ease-in-out ${
          isMobileMenuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className={`border-t border-navy-lighter bg-navy px-6 pb-4 pt-3 ${
          isMobileMenuOpen ? "animate-slide-down" : "animate-slide-up"
        }`}>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              className={navButtonStyle.replace("inline-flex", "flex").replace("hover:bg-navy-lighter", "hover:bg-navy-lighter w-full justify-start")}
              onClick={closeMobileMenu}
            >
              <svg
                className="h-4 w-4 flex-shrink-0 text-navy-muted"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              Administration Portal
            </button>

            <button
              type="button"
              className={navButtonPrimaryStyle.replace("inline-flex", "flex").replace("hover:bg-navy-lighter hover:text-navy", "hover:bg-navy-lighter hover:text-navy w-full justify-start")}
              onClick={closeMobileMenu}
            >
              <svg
                className="h-4 w-4 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
              System Administration
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}