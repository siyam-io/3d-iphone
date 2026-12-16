import { useState } from "react";
import { appleImg, bagImg, searchImg } from "../utils";
import { navLinks } from "../constants";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-xl border-b border-white/[0.08]">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between h-14 px-5 sm:px-10 screen-max-width"
      >
        <a
          href="#"
          aria-label="Apple iPhone 15 Pro Home"
          className="inline-flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
        >
          <img src={appleImg} alt="Apple" width={14} height={18} />
          <span className="text-xs font-medium tracking-tight text-white/90 sm:hidden">
            iPhone 15 Pro
          </span>
        </a>

        <div className="hidden sm:flex items-center justify-center gap-8">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-xs font-normal tracking-wide text-gray hover:text-white transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <a
            href="#highlights"
            aria-label="Explore highlights"
            className="opacity-80 hover:opacity-100 transition-opacity"
          >
            <img src={searchImg} alt="" width={16} height={16} />
          </a>
          <a
            href="#design"
            aria-label="Configure iPhone 15 Pro"
            className="opacity-80 hover:opacity-100 transition-opacity"
          >
            <img src={bagImg} alt="" width={16} height={16} />
          </a>
          <button
            type="button"
            className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </>
              ) : (
                <>
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <line x1="4" y1="16" x2="20" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="sm:hidden border-t border-white/[0.08] bg-black/95 backdrop-blur-xl px-6 py-4">
          <ul className="flex flex-col gap-3">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1.5 text-base font-medium text-white/85 hover:text-white transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
