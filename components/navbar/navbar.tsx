"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import siteData from "@/util/site-data.json";
import "./navbar.css";

const menus = [
  { name: "services", menuClass: "service-menu", ...siteData.navigation.servicesDropdown },
  { name: "products", menuClass: "product-menu", ...siteData.navigation.productsDropdown },
  { name: "packages", menuClass: "packages-menu", ...siteData.navigation.packagesDropdown },
];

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

  const closeMenus = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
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
          onClick={() => mobileOpen ? closeMenus() : setMobileOpen(true)}
        >
          {mobileOpen ? "×" : "☰"}
        </button>

        <div id="navLinks" className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <Link href={siteData.navigation.about.href} onClick={closeMenus}>
            {siteData.navigation.about.label}
          </Link>

          {menus.map(({ name, label, mainHref, menuClass, items }) => {
            const open = activeDropdown === name;
            return (
              <div
                key={name}
                className={`nav-dropdown ${open ? "open" : ""}`}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse" && !mobileOpen) setActiveDropdown(null);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setActiveDropdown(null);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setActiveDropdown((current) => current === name ? null : current);
                  }
                }}
              >
                <div className="nav-drop-toggle-wrapper">
                  <Link
                    href={mainHref}
                    className="nav-drop-label"
                    onClick={closeMenus}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse" && !mobileOpen) setActiveDropdown(name);
                    }}
                  >
                    {label}
                  </Link>
                  <button
                    type="button"
                    className="nav-drop-chevron"
                    onClick={() => setActiveDropdown(open ? null : name)}
                    aria-label={`Toggle ${name} menu`}
                    aria-expanded={open}
                    aria-controls={menuClass}
                  >
                    <span className="chevron">▾</span>
                  </button>
                </div>
                <div id={menuClass} className={`dropdown-menu ${menuClass}`}>
                  {items.map((item) => {
                    const href = "href" in item ? item.href : `${mainHref}/${item.slug}`;
                    return (
                      <Link key={href} href={href} onClick={closeMenus}>
                        {item.title}
                        {"description" in item && <span>{item.description}</span>}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <Link
            href="/contact"
            className="nav-contact"
            onClick={closeMenus}
          >
            {siteData.navigation.contactButtonLabel}
          </Link>
        </div>
      </nav>
    </header>
  );
}
