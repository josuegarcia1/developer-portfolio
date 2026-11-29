import type { Project } from "./project.model";
import { ProjectCard } from "./ProjectCard";

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-panel px-6 py-10 text-center">
        <p className="mb-2 font-semibold">Portafolio de proyectos en preparación</p>
        <p className="mx-auto max-w-md text-sm leading-6 text-slate-600">Las aplicaciones finalizadas estarán disponibles aquí, junto con su código fuente y demostración.</p>
      </div>
    );
  }

  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>;
}
