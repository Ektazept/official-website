"use client";

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { listingLinks } from "@/util/listing-links";
import siteData from "@/util/site-data.json";
import NetworkBackground from "@/components/network-background/network-background";
import "./footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <NetworkBackground
        id="footer-network"
        color={0x00e1ff}
        backgroundColor={0x0b0f19}
        points={8}
        maxDistance={20}
        spacing={19}
      />
      <div className="wrap">
        <nav className="footer-service-strip" aria-label={siteData.footerLabels.services}>
          {siteData.footer.servicesStrip.map((item, idx) => (
            <Fragment key={item.href}>
              <Link href={item.href}>{item.label}</Link>
              {idx < siteData.footer.servicesStrip.length - 1 && <i aria-hidden="true" />}
            </Fragment>
          ))}
        </nav>

        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label={siteData.ui.home}>
              <Image
                src={siteData.brand.logoDark}
                alt={siteData.ui.logo}
                className="brand-image"
                width={190}
                height={37}
              />
            </Link>
            <p>{siteData.brand.tagline}</p>
          </div>

          <nav className="footer-links" aria-label={siteData.footerLabels.nav}>
            <div className="footer-col">
              <h4>{siteData.footerLabels.explore}</h4>
              {listingLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
              <Link href={siteData.navigation.about.href}>{siteData.footerLabels.about}</Link>
            </div>

            <div className="footer-col">
              <h4>{siteData.footerLabels.contact}</h4>
              {siteData.footer.contactLinks.map((link, idx) =>
                link.external ? (
                  <a key={idx} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ) : (
                  <Link key={idx} href={link.href}>
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </nav>

          <div className="footer-motion" aria-label={siteData.footerLabels.motion}>
            <svg viewBox="80 0 120 100" role="presentation">
              <path
                className="motion-path path-one"
                d="M8 48 C37 88 34 27 70 27 S105 88 137 88 159 43 183 43"
              />
              <path
                className="motion-path path-two"
                d="M8 101 C42 101 46 54 76 54 S112 102 143 102 163 70 183 70"
              />
              <circle className="motion-node node-one" cx="70" cy="27" r="4" />
              <circle className="motion-node node-two" cx="137" cy="88" r="4" />
              <circle className="motion-node node-three" cx="76" cy="54" r="3" />
            </svg>
            <span>
              {siteData.footerLabels.motion}<span className="motion-period">.</span>
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © <span id="year">{year}</span> {siteData.footer.copyrightText}
          </span>
          <div className="socials">
            <Link href={siteData.footer.privacyHref}>{siteData.footerLabels.privacy}</Link>
            <a href="#top">{siteData.footerLabels.top} <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
