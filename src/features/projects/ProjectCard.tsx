import Link from "next/link";
import Image from "next/image";
import type { Project } from "./project.model";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200">
      {project.image && <Image src={project.image} alt={project.imageAlt ?? project.title} width={640} height={400} className="h-auto w-full" />}
      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm leading-6 text-muted">{project.description}</p>
        <p className="text-xs font-medium text-slate-600">{project.technologies.join(" · ")}</p>
        <Link href={`/projects/${project.slug}`} className="inline-block text-sm font-semibold text-brand hover:underline">Ver proyecto: {project.title}</Link>
      </div>
    </article>
  );
}
