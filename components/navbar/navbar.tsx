"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import siteData from "@/util/site-data.json";
import "./navbar.css";

const menus = [
  { id: "services", ...siteData.navigation.servicesDropdown,
    items: siteData.navigation.servicesDropdown.items.map(item => ({ ...item, href: `/services/${item.slug}` })) },
  { id: "products", ...siteData.navigation.productsDropdown,
    items: siteData.navigation.productsDropdown.items.map(item => ({ ...item, href: `/products/${item.slug}` })) },
  { id: "packages", ...siteData.navigation.packagesDropdown },
];

export default function Navbar() {
  const hovered = useRef<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  function closeMenus() {
    setActiveDropdown(null);
    hovered.current = null;
    setMobileOpen(false);
  }

  useEffect(() => {
    const update = () => {
      setIsScrolled(window.scrollY > 8);
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) closeMenus();
    };
    const breakpoint = window.matchMedia("(max-width: 960px)");
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("pointerdown", outside);
    breakpoint.addEventListener("change", closeMenus);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("pointerdown", outside);
      breakpoint.removeEventListener("change", closeMenus);
    };
  }, []);

  return (
    <header ref={header} className={`nav-wrap ${isScrolled ? "is-scrolled" : ""}`}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        if (activeDropdown) {
          document.getElementById(`toggle-${activeDropdown}`)?.focus();
          setActiveDropdown(null);
        } else if (mobileOpen) {
          header.current?.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
          closeMenus();
        }
      }}>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <nav className="navbar wrap" aria-label={siteData.ui.main}>
        <Link href="/" onClick={closeMenus} className="brand" aria-label={siteData.ui.home}>
          <Image width={325} height={62}
            src={siteData.brand.logoLight}
            loading="eager"
            alt={siteData.ui.logo}
            className="brand-image"
          />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-controls="navLinks" aria-expanded={mobileOpen}
          aria-label={mobileOpen ? siteData.ui.closeMenu : siteData.ui.openMenu}
          onClick={() => mobileOpen ? closeMenus() : setMobileOpen(true)}
        >
          {mobileOpen ? "×" : "☰"}
        </button>

        <div id="navLinks" className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <Link href={siteData.navigation.about.href} onClick={closeMenus}>
            {siteData.navigation.about.label}
          </Link>

          {menus.map(({ id, label, items, mainHref }) => {
            const open = activeDropdown === id;
            return (
              <div key={id} className={`nav-dropdown ${open ? "open" : ""}`}
                onPointerEnter={event => {
                  if (event.pointerType === "mouse" && !mobileOpen && window.matchMedia("(min-width: 961px)").matches) {
                    hovered.current = id;
                    setActiveDropdown(id);
                  }
                }}
                onPointerLeave={event => {
                  if (event.pointerType === "mouse" && !mobileOpen && !event.currentTarget.matches(":has(:focus-visible)")) {
                    setActiveDropdown(null);
                  }
                }}
                onBlur={event => {
                  if (!mobileOpen && !event.currentTarget.contains(event.relatedTarget)) {
                    setActiveDropdown(current => current === id ? null : current);
                  }
                }}>
                <div className="nav-drop-toggle">
                  <Link className="nav-drop-label" href={mainHref} onClick={closeMenus}>{label}</Link>
                  <button type="button" className="nav-drop-chevron"
                    aria-label={siteData.ui.toggle.replace("{name}", id)}
                    id={`toggle-${id}`}
                    aria-expanded={open} aria-controls={`menu-${id}`}
                    onClick={event => {
                      const fromHover = event.detail > 0 && hovered.current === id;
                      hovered.current = null;
                      setActiveDropdown(open && !fromHover ? null : id);
                    }}>
                    <span className="chevron" aria-hidden="true">▾</span>
                  </button>
                </div>
                <div id={`menu-${id}`} className={`dropdown-menu ${id}-menu`} hidden={!open}>
                  {items.map(item => (
                    <Link key={item.href} href={item.href} onClick={closeMenus}>
                      {item.title}
                      {"description" in item && <span>{item.description}</span>}
                    </Link>
                  ))}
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
