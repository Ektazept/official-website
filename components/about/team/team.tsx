"use client";

import Image from "next/image";
import aboutData from "@/util/about-data.json";
import "./team.css";

export default function Team() {
  return (
    <section className="team-section">
      <div className="wrap">
        <div className="eyebrow">{aboutData.team.eyebrow}</div>
        <h2>{aboutData.team.heading}</h2>
        <p>{aboutData.team.copy}</p>

        <div className="team-grid">
          {aboutData.team.members.map((member: any, idx: number) => (
            <div key={idx} className="team-member-card">
              {member.image && (
                <div className="member-card-container">
                  <div className="member-image">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={260}
                      height={340}
                      priority={idx < 2}
                    />
                  </div>
                  <div className="member-overlay">
                    <div className="member-info-overlay">
                      <h3>{member.name}</h3>
                      <span className="member-role">{member.role}</span>
                      <p className="member-bio">{member.bio}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
