"use client";

import siteData from "@/util/site-data.json";
import ServiceGrid from "@/components/listing/service-grid";
import Link from "next/link";
import AppWrapper from "../app";
import { listingLinks } from "@/util/listing-links";
import aboutData from "@/util/about-data.json";
import NetworkBackground from "@/components/network-background/network-background";
import RevealObserver from "@/components/reveal/reveal";
import "./about.css";

export default function AboutPage() {
  return (
    <AppWrapper>
      <RevealObserver />

      {/* Full Page Network Background */}
      <NetworkBackground
        id="about-page-network"
        color={0x1688ff}
        backgroundColor={0xf8fafc}
        points={9}
        maxDistance={21}
        spacing={18}
      />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="wrap">
          <div className="eyebrow">{aboutData.intro.eyebrow}</div>
          <h1>{aboutData.intro.heading}</h1>
          <p className="hero-summary">{aboutData.intro.summary}</p>
          <nav className="about-listings" aria-label={aboutData.exploreLabel}>
            {listingLinks.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="about-section">
        <div className="wrap">
          <h2>{aboutData.who_we_are.heading}</h2>
          <div className="section-content">
            {aboutData.who_we_are.paragraphs.map((para: string, idx: number) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="about-section alt-bg">
        <div className="wrap">
          <h2>{aboutData.what_we_do.heading}</h2>
          <p className="section-intro">{aboutData.what_we_do.intro}</p>
          
          <ServiceGrid heading="h3" />
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="about-section">
        <div className="wrap">
          <h2>{aboutData.who_we_serve.heading}</h2>
          <div className="section-content">
            {aboutData.who_we_serve.paragraphs.map((para: string, idx: number) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="about-section alt-bg">
        <div className="wrap">
          <h2>{aboutData.our_approach.heading}</h2>
          <p className="section-intro">{aboutData.our_approach.intro}</p>
          
          <div className="principles-grid">
            {aboutData.our_approach.principles.map((principle, idx) => (
              <div key={idx} className="principle-card reveal">
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section className="about-section">
        <div className="wrap">
          <h2>{aboutData.why_work_with_us.heading}</h2>
          
          <div className="points-grid-1x4">
            {aboutData.why_work_with_us.points.map((point, idx) => (
              <div key={idx} className="point-card-1x4 reveal">
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-section alt-bg cta-section">
        <div className="wrap">
          <h2>{aboutData.cta.heading}</h2>
          <p>{aboutData.cta.description}</p>
          <Link href={siteData.ui.contactHref} className="button">
            {aboutData.cta.button_label}
          </Link>
        </div>
      </section>
    </AppWrapper>
  );
}
