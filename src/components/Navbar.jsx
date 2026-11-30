import { useEffect, useRef, useState } from "react";

export default function Navbar({ savedCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand">
          StudySpace
        </a>

        <button
          ref={menuBtnRef}
          type="button"
          className="mobile-menu-btn"
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? "Tutup Menu" : "Menu"}
        </button>

        <nav
          id="main-nav"
          aria-label="Navigasi utama"
          className={`main-nav ${isMenuOpen ? "open" : ""}`}
        >
          <a href="#cari">Cari Tempat</a>
          <span className="fav-badge" aria-live="polite">
            Favorit: <strong>{savedCount}</strong>
          </span>
        </nav>
      </div>
    </header>
  );
}
