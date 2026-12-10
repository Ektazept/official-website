"use client";

import aboutData from "@/util/about-data.json";
import NetworkBackground from "@/components/network-background/network-background";
import "./hero.css";

export default function AboutHero() {
  const titleParts = aboutData.hero.title.split("\n");

  return (
    <section className="about-hero">
      <NetworkBackground
        id="about-hero-network"
        color={0x1688ff}
        backgroundColor={0xf8fafc}
        points={9}
        maxDistance={21}
        spacing={18}
      />
      
      <div className="wrap">
        <div className="eyebrow">{aboutData.hero.eyebrow}</div>
        <h1>
          {titleParts[0]}
          <br />
          {titleParts[1]}
        </h1>
        <p className="hero-description">{aboutData.hero.copy}</p>

        <div className="stats-grid">
          {aboutData.hero.stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
