import type { Metadata } from "next";
import { ProjectList } from "@/features/projects/ProjectList";
import { projects } from "@/features/projects/projects.data";
export const metadata:Metadata={title:"Proyectos"};
export default function ProjectsPage(){return <section className="section py-14"><p className="mb-3 text-xs font-bold uppercase tracking-widest text-brand">Mi trabajo</p><h1 className="section-title mb-4 text-5xl">Proyectos</h1><p className="mb-8 max-w-2xl text-muted">Aplicaciones prácticas finalizadas, con código fuente y documentación técnica.</p><ProjectList projects={projects}/></section>}
