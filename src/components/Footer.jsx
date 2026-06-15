import { navLinks } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; 2026 Akshay Kagwade. All rights reserved.</p>
        <div className="footer-links">
          {navLinks.slice(1, 5).map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
