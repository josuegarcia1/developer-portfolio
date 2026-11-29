import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/features/projects/projects.data";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="max-w-3xl space-y-8 py-12">
      <Link href="/projects" className="text-sm font-semibold text-brand hover:underline">← Todos los proyectos</Link>
      <div>
        <h1 className="mb-4 text-4xl font-semibold tracking-tight">{project.title}</h1>
        <p className="leading-7 text-muted">{project.description}</p>
      </div>
      {project.image && <Image src={project.image} alt={project.imageAlt ?? project.title} width={1200} height={750} className="h-auto w-full rounded-lg border border-slate-200" />}
      <section><h2 className="mb-2 text-xl font-semibold">Problema y solución</h2><p className="leading-7 text-muted">{project.solution}</p></section>
      <section><h2 className="mb-2 text-xl font-semibold">Funcionalidades</h2><ul className="list-disc space-y-2 pl-5">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
      <section><h2 className="mb-2 text-xl font-semibold">Tecnologías</h2><p className="text-muted">{project.technologies.join(" · ")}</p></section>
      <section><h2 className="mb-2 text-xl font-semibold">Arquitectura</h2><p className="leading-7 text-muted">{project.architecture}</p></section>
      <div className="flex flex-wrap gap-4">
        {project.repositoryUrl && <a href={project.repositoryUrl} className="font-semibold text-brand hover:underline">Código fuente</a>}
        {project.demoUrl && <a href={project.demoUrl} className="font-semibold text-brand hover:underline">Demo funcional</a>}
      </div>
    </article>
  );
}
