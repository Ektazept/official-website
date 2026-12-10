"use client";

import aboutData from "@/util/about-data.json";
import "./story.css";

export default function Story() {
  return (
    <section className="story-section">
      <div className="wrap">
        <div className="eyebrow">{aboutData.story.eyebrow}</div>
        <h2>{aboutData.story.heading}</h2>
        <p className="story-para">{aboutData.story.paragraph1}</p>
        <p className="story-para">{aboutData.story.paragraph2}</p>

        <div className="values-grid">
          {aboutData.story.values.map((value: any, idx: number) => (
            <div key={idx} className="value-card">
              <h4>{value.title}</h4>
              <p>{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
