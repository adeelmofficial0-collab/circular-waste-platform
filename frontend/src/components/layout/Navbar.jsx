import { useState } from "react";
import { Link } from "react-router-dom";
import NavLinks from "./NavLinks";
import AuthButtons from "./AuthButtons";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-bold text-brand-700">
          ♻️ Circular Waste Platform
        </Link>

        {/* Desktop */}
        <NavLinks className="hidden items-center gap-1 md:flex" />
        <AuthButtons className="hidden items-center gap-2 md:flex" />

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="rounded-lg p-2 text-brand-700 hover:bg-brand-50 md:hidden"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-brand-100 px-4 pb-4 md:hidden">
          <NavLinks className="flex flex-col gap-1 py-3" onLinkClick={closeMenu} />
          <AuthButtons className="flex flex-col gap-2" onLinkClick={closeMenu} />
        </div>
      )}
    </header>
  );
}

export default Navbar;