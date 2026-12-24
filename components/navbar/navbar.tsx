"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import siteData from "@/util/site-data.json";
import "./navbar.css";

const menus = [
  { name: "services", menuClass: "service-menu", ...siteData.navigation.servicesDropdown },
  { name: "products", menuClass: "product-menu", ...siteData.navigation.productsDropdown },
  { name: "packages", menuClass: "packages-menu", ...siteData.navigation.packagesDropdown },
];

export default function Navbar() {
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
      <nav className="navbar wrap" aria-label={siteData.ui.main}>
        <Link href="/" className="brand" aria-label={siteData.ui.home}>
          <Image
            width={325}
            height={106}
            unoptimized
            src={siteData.brand.logoLight}
            alt={siteData.ui.logo}
            className="brand-image"
          />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? siteData.ui.closeMenu : siteData.ui.openMenu}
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
                    aria-label={siteData.ui.toggle.replace("{name}", name)}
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
            href={siteData.ui.contactHref}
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
