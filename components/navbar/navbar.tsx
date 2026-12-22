"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import siteData from "@/util/site-data.json";
import "./navbar.css";

interface NavbarProps {
  onOpenContact?: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <header className={`nav-wrap ${isScrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar wrap" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Ektazept home">
          <img
            src={siteData.brand.logoLight}
            alt="Ektazept logo"
            className="brand-image"
          />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "×" : "☰"}
        </button>

        <div id="navLinks" className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <Link href={siteData.navigation.about.href} onClick={() => setMobileOpen(false)}>
            {siteData.navigation.about.label}
          </Link>

          <div className={`nav-dropdown ${activeDropdown === "services" ? "open" : ""}`}>
            <button
              type="button"
              className="nav-drop-toggle"
              onClick={() => toggleDropdown("services")}
            >
              {siteData.navigation.servicesDropdown.label} <span className="chevron">▾</span>
            </button>
            <div className="dropdown-menu service-menu">
              {siteData.navigation.servicesDropdown.items.map((item, idx) => (
                <Link key={idx} href={`/services/${item.slug}`} onClick={() => setMobileOpen(false)}>
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div className={`nav-dropdown ${activeDropdown === "products" ? "open" : ""}`}>
            <button
              type="button"
              className="nav-drop-toggle"
              onClick={() => toggleDropdown("products")}
            >
              {siteData.navigation.productsDropdown.label} <span className="chevron">▾</span>
            </button>
            <div className="dropdown-menu product-menu">
              {siteData.navigation.productsDropdown.items.map((item, idx) => (
                <Link key={idx} href={`/products/${item.slug}`} onClick={() => setMobileOpen(false)}>
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div className={`nav-dropdown ${activeDropdown === "packages" ? "open" : ""}`}>
            <button
              type="button"
              className="nav-drop-toggle"
              onClick={() => toggleDropdown("packages")}
            >
              {siteData.navigation.packagesDropdown.label} <span className="chevron">▾</span>
            </button>
            <div className="dropdown-menu packages-menu">
              {siteData.navigation.packagesDropdown.items.map((item, idx) => (
                <Link key={idx} href={item.href} onClick={() => setMobileOpen(false)}>
                  {item.title}
                  <span>{item.description}</span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contact"
            className="nav-contact"
            onClick={() => setMobileOpen(false)}
          >
            {siteData.navigation.contactButtonLabel}
          </Link>
        </div>
      </nav>
    </header>
  );
}
