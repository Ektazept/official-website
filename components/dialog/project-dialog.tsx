"use client";

import Image from "next/image";
import type { Project } from "@/components/home/projects/projects";
import homeData from "@/util/home-data.json";
import { useEffect, useRef } from "react";
import "./project-dialog.css";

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

    // Handle Escape key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dialog.classList.add("is-closing");
        setTimeout(() => {
          onClose();
        }, 180);
      }
    };

    dialog.addEventListener("keydown", handleKeyDown);
    return () => dialog.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.classList.add("is-closing");
      setTimeout(() => {
        onClose();
      }, 180);
    }
  };

  return (
    <dialog ref={dialogRef} className="site-dialog project-dialog">
      <div className="dialog-panel">
        <button 
          type="button" 
          className="dialog-close" 
          onClick={handleClose} 
          aria-label={homeData.projectSection.close}
        >
          ×
        </button>

        <div className="project-dialog-art">
          <Image fill sizes="100vw" src={project.img} alt={project.imgAlt} />
        </div>

        <div className="project-dialog-copy">
          <p className="dialog-eyebrow">{project.kind}</p>
          <h2>{project.name}</h2>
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
