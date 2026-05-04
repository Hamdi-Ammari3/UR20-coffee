"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { IoIosMenu,IoMdClose } from "react-icons/io";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link href="/" className="logo">
          <span className="logo-main">UR20</span>
          <span className="logo-sub">Coffee Shop</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="nav-desktop">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Button */}
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          {open ? <IoMdClose size={24} /> : <IoIosMenu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav className="nav-mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="nav-link"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}