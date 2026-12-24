"use client";

import homeData from "@/util/home-data.json";
import "./purpose.css";

export default function Purpose() {
  const titleParts = homeData.purpose.title.split("\n");
  const line1 = titleParts[0] || homeData.purpose.title;
  const line2 = titleParts[1] || "";

  return (
    <section id="purpose" className="purpose-section">
      <div className="wrap purpose-layout">
        <div className="purpose-intro reveal">
          <div className="eyebrow">{homeData.purpose.eyebrow}</div>
          <h2>
            {line1}
            <br />
            <span>{line2}</span>
          </h2>
          <p>{homeData.purpose.description}</p>
        </div>

        <div className="purpose-cards">
          <article className="purpose-card vision-card reveal">
            <span className="purpose-index">{homeData.purpose.vision.label}</span>
            <h3>{homeData.purpose.vision.heading}</h3>
            <p>{homeData.purpose.vision.copy}</p>
          </article>

          <article className="purpose-card mission-card reveal">
            <span className="purpose-index">{homeData.purpose.mission.label}</span>
            <h3>{homeData.purpose.mission.heading}</h3>
            <p>{homeData.purpose.mission.copy}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
