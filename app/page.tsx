"use client";

import { useState } from "react";
import AppWrapper from "./app";
import Hero from "@/components/home/hero/hero";
import Projects from "@/components/home/projects/projects";
import Purpose from "@/components/home/purpose/purpose";
import Approach from "@/components/home/approach/approach";
import ProjectDialog from "@/components/dialog/project-dialog";
import RevealObserver from "@/components/reveal/reveal";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <AppWrapper onSetContactOpen={setContactOpen}>
      <RevealObserver />
      <Hero />
      <Projects onSelectProject={(project) => setSelectedProject(project)} />
      <Purpose />
      <Approach onOpenContact={() => setContactOpen(true)} />
      {selectedProject && (
        <ProjectDialog
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </AppWrapper>
  );
}
