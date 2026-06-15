import { useState } from "react";
import { navLinks } from "../data.js";
import { MenuIcon } from "./Icons.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Akshay Kagwade home" onClick={() => setOpen(false)}>
          <span className="brand-mark">AK</span>
          <span>Akshay_Kagwade</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label="Open navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <MenuIcon />
        </button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
