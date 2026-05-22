import React from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  // { to: "/about", label: "About" },
  { to: "/reading", label: "Reading" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">
        <span className="nav-brand-main">RITVANTA</span>
        <span className="nav-brand-sub">N A K S H A T R A</span>
      </Link>

      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className={pathname === l.to ? "active" : ""}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/reading" className="nav-cta">
            Get Reading
          </Link>
        </li>
      </ul>
    </nav>
  );
}
