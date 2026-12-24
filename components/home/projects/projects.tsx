"use client";

import Image from "next/image";
import homeData from "@/util/home-data.json";
import "./projects.css";

export type Project = (typeof homeData.projects)[number];

interface ProjectsProps {
  onSelectProject?: (project: Project) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const projectList = Array.isArray(homeData.projects) ? homeData.projects : [];

  return (
    <section id="work" className="projects-section">
      <div className="wrap">
        <div className="section-heading reveal">
          <div className="eyebrow">{homeData.projectSection.eyebrow}</div>
          <h2>{homeData.projectSection.title}</h2>
          <p>
            {homeData.projectSection.description}
          </p>
        </div>

        <div className="project-grid">
          {projectList.map((project) => (
            <article key={project.id} className="project-card reveal">
              <button
                type="button"
                className="project-trigger"
                onClick={() => onSelectProject && onSelectProject(project)}
                aria-haspopup="dialog"
              >
                <span className={`project-art ${project.artClass || ""}`}>
                  <Image fill sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" src={project.img} alt={project.imgAlt} />
                  <span className="project-kind">{project.kind}</span>
                </span>
                <span className="project-summary">
                  <span className="project-title-row">
                    <span className="project-name">{project.name}</span>
                    <span className="project-expand-icon" aria-hidden="true"></span>
                  </span>
                  <span className="project-short">{project.short}</span>
                  <span className="project-prompt">{project.prompt} <span aria-hidden="true">↗</span></span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
