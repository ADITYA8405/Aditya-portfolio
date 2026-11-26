"use client";
import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div role="tablist" aria-label="Project categories" className="mb-8 inline-flex rounded-xl border border-line p-1">
        <button role="tab" id="tab-apps" aria-selected="true" aria-controls="project-panel"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg">
          Apps
        </button>
      </div>
      <div id="project-panel" role="tabpanel" aria-labelledby="tab-apps" className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
      </div>
    </Section>
  );
}
