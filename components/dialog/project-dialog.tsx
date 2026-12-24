"use client";

import Image from "next/image";

import { useEffect, useRef } from "react";
import "./project-dialog.css";

import type { Project } from "@/components/home/projects/projects";
import homeData from "@/util/home-data.json";

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!project || !dialogRef.current) return;

    const dialog = dialogRef.current;

    // Open the dialog
    if (!dialog.open) {
      dialog.showModal();
    }

  }, [project]);

  if (!project) return null;

  return (
    <dialog ref={dialogRef} className="site-dialog project-dialog"
      aria-labelledby="project-name" onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="dialog-panel">
        <button
          type="button"
          className="dialog-close"
          onClick={() => dialogRef.current?.close()}
          aria-label={homeData.projectSection.close}
        >
          ×
        </button>

        <div className="project-dialog-art">
          <Image fill sizes="(max-width: 840px) 100vw, 840px" src={project.img} alt={project.imgAlt} />
        </div>

        <div className="project-dialog-copy">
          <p className="dialog-eyebrow">{project.kind}</p>
          <h2 id="project-name">{project.name}</h2>
          <p className="project-dialog-summary">
            {project.details?.summary || project.short}
          </p>

          <div className="project-dialog-more">
            {project.details?.badges && project.details.badges.length > 0 && (
              <div className="project-tags">
                {project.details.badges.map((badge: string, idx: number) => (
                  <span key={idx}>{badge}</span>
                ))}
              </div>
            )}

            {project.details?.links && project.details.links.length > 0 && (
              <div className="project-links">
                {project.details.links.map((link, idx: number) => (
                  <a
                    key={idx}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="project-visit"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
