"use client";

import siteData from "@/util/site-data.json";
import Link from "next/link";
import homeData from "@/util/home-data.json";
import "./approach.css";

export default function Approach() {
  return (
    <section id="approach" className="approach-section">
      <div className="wrap">
        <div className="section-heading approach-heading reveal">
          <div className="eyebrow">{homeData.approach.eyebrow}</div>
          <h2>{homeData.approach.title}</h2>
          <p>{homeData.approach.description}</p>
        </div>

        <div className="path-grid">
          {homeData.approach.steps.map((step, idx) => (
            <article key={idx} className="path-step reveal">
              <span className="path-top"><b>{step.num}</b></span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>

        <div className="cta-card reveal">
          <div className="cta-copy">
            <span className="cta-kicker">{homeData.approach.cta.kicker}</span>
            <h2>{homeData.approach.cta.heading}</h2>
            <p>{homeData.approach.cta.copy}</p>
          </div>
          <Link 
            href={siteData.ui.contactHref}
            className="cta-button"
          >
            {homeData.approach.cta.button} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
