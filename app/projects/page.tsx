import type { Metadata } from "next";
import { ProjectList } from "@/features/projects/ProjectList";
import { projects } from "@/features/projects/projects.data";

export const metadata: Metadata = { title: "Proyectos" };

export default function ProjectsPage() {
  return (
    <section className="py-14">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">Portafolio</p>
      <h1 className="mb-3 text-4xl font-semibold tracking-tight">Proyectos</h1>
      <p className="mb-8 max-w-2xl leading-7 text-muted">Aplicaciones prácticas finalizadas, con código fuente y documentación técnica.</p>
      <ProjectList projects={projects} />
    </section>
  );
}
