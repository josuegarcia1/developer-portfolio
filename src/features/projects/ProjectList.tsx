import type { Project } from "./project.model";
import { ProjectCard } from "./ProjectCard";
import Link from "next/link";
export function ProjectList({projects}:{projects:Project[]}){if(!projects.length)return <div className="rounded-2xl border border-[#ded8ce] bg-[#fffaf3] px-6 py-12 text-center"><p className="editorial text-2xl font-bold">Portafolio de proyectos en preparación</p><p className="mx-auto my-4 max-w-lg text-sm text-muted">Las aplicaciones finalizadas estarán disponibles aquí, junto con su código fuente y demostración.</p><Link href="/#proyectos" className="btn btn-primary">Ver hoja de ruta</Link></div>;return <div className="project-grid">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div>}
